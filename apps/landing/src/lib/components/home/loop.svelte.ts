// Every looping demo on the home page runs through here: it plays only while it is on
// screen, obeys the pause button in the hero, and rests on its finished state when the
// visitor prefers reduced motion (or has no JavaScript).
export const motion = $state({ paused: false });

export class Loop {
	step = $state(0);
	#times: number[];
	#timer: ReturnType<typeof setTimeout> | undefined;
	#stopped = false;
	#held = false;
	#inView = false;

	constructor(times: number[], rest = times.length - 1) {
		this.#times = times;
		this.step = rest;
	}

	#run = () => {
		clearTimeout(this.#timer);
		if (this.#stopped || this.#held || !this.#inView) return;
		this.#timer = setTimeout(() => {
			if (!motion.paused) this.step = (this.step + 1) % this.#times.length;
			this.#run();
		}, motion.paused ? 300 : this.#times[this.step]);
	};

	/** Hand control to the visitor and keep the step they chose. */
	stop(step: number) {
		this.#stopped = true;
		clearTimeout(this.#timer);
		this.step = step;
	}

	/** Pause autoplay while the visitor is interacting, optionally opening a step. */
	hold(step?: number) {
		this.#held = true;
		clearTimeout(this.#timer);
		if (step !== undefined) this.step = step;
	}

	/** Resume autoplay after a hold, starting a full interval from the current step. */
	release() {
		if (!this.#held) return;
		this.#held = false;
		this.#run();
	}

	/** Jump to a step and restart its interval without ending autoplay. */
	select(step: number) {
		this.step = step;
		if (!this.#stopped && !this.#held) this.#run();
	}

	watch = (node: HTMLElement) => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (!this.#stopped) this.step = 0;
		const seen = new IntersectionObserver(([entry]) => {
			this.#inView = entry.isIntersecting;
			if (this.#inView) this.#run();
			else clearTimeout(this.#timer);
		}, { threshold: 0.3 });
		seen.observe(node);
		return {
			destroy: () => {
				seen.disconnect();
				this.#inView = false;
				clearTimeout(this.#timer);
			}
		};
	};
}

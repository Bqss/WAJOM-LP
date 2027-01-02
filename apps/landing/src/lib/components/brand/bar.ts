// One bar of the logo as an SVG path: round left shoulder, sharp right corner,
// leaning 14.3° from vertical. `right` is the x of the top right corner.
const SLOPE = 0.2554;

export function bar(right: number, top: number, bottom: number, width: number): string {
	const r = width * 0.6;
	const left = right - width;
	const lean = SLOPE * (bottom - top);
	const t = 0.777 * r;
	return `M${right} ${top}H${left + t}A${r} ${r} 0 0 0 ${left - t * 0.2472} ${top + t * 0.969}L${left - lean} ${bottom}H${right - lean}Z`;
}

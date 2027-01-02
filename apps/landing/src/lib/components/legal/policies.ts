import type { Snippet } from 'svelte';
import type { Pair } from '../course/copy';
import type { MarkKind } from './marks';

export type PolicyKind = 'privacy' | 'terms' | 'refund' | 'shipping' | 'service';

export const POLICIES: { kind: PolicyKind; href: string; name: Pair }[] = [
	{ kind: 'privacy', href: '/privacy-policy', name: ['Privasi', 'Privacy'] },
	{ kind: 'terms', href: '/term-of-service', name: ['Terma', 'Terms'] },
	{ kind: 'refund', href: '/refund-policy', name: ['Bayaran balik', 'Refunds'] },
	{ kind: 'shipping', href: '/shipping-policy', name: ['Penghantaran', 'Shipping'] },
	{ kind: 'service', href: '/detail-of-service', name: ['Perkhidmatan', 'Services'] }
];

/** One plain-language statement. `to` is the id of the section it summarises. */
export type Fact = { text: Pair; to: string; mark: MarkKind; n?: number };

export type Section = {
	/** Anchor for direct links. Keep it stable once published. */
	id: string;
	title: string;
	body: Snippet;
	level?: 2 | 3;
	/** The body brings its own heading, for example the business details card. */
	bare?: boolean;
};

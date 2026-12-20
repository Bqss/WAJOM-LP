import { redirect } from '@sveltejs/kit';

// The refund and cancellation terms moved to /refund-policy; keep old links working.
export function load() {
	redirect(301, '/refund-policy');
}

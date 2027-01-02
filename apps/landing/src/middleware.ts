import { promisify } from 'node:util';
import { brotliCompress as brotli, constants, gzip as gzipCb } from 'node:zlib';
import { defineMiddleware } from 'astro:middleware';

const brotliAsync = promisify(brotli);
const gzipAsync = promisify(gzipCb);

const COMPRESSIBLE = /^(?:text\/(?:html|plain|css|xml|javascript)|application\/(?:json|xml|rss\+xml|javascript)|image\/svg\+xml)(?:;|$)/i;

/**
 * Compress SSR HTML and text responses. Static assets in public/ and _astro/ are
 * served by the adapter before middleware, so this only touches routes.
 */
export const onRequest = defineMiddleware(async (context, next) => {
	const response = await next();
	if (context.request.method === 'HEAD') return response;
	if (response.status < 200 || response.status >= 300 || response.status === 204 || response.status === 304) return response;
	if (response.headers.has('content-encoding')) return response;
	const type = response.headers.get('content-type') || '';
	if (!COMPRESSIBLE.test(type)) return response;
	const accept = context.request.headers.get('accept-encoding') || '';
	const useBrotli = /\bbr\b/.test(accept);
	const useGzip = !useBrotli && /\bgzip\b/.test(accept);
	if (!useBrotli && !useGzip) return response;

	let body: Buffer;
	try {
		body = Buffer.from(await response.arrayBuffer());
	} catch {
		return response;
	}
	if (body.length < 512) {
		// The original stream has been consumed, so hand back a fresh response.
		return new Response(new Uint8Array(body), {
			status: response.status,
			statusText: response.statusText,
			headers: response.headers
		});
	}
	try {
		const encoded = useBrotli
			? await brotliAsync(body, {
					params: {
						[constants.BROTLI_PARAM_QUALITY]: 4,
						[constants.BROTLI_PARAM_SIZE_HINT]: body.length
					}
				})
			: await gzipAsync(body, { level: 6 });
		const headers = new Headers(response.headers);
		headers.delete('content-length');
		headers.set('content-encoding', useBrotli ? 'br' : 'gzip');
		const vary = headers.get('vary');
		headers.set('vary', vary && !/accept-encoding/i.test(vary) ? `${vary}, Accept-Encoding` : vary || 'Accept-Encoding');
		return new Response(encoded, {
			status: response.status,
			statusText: response.statusText,
			headers
		});
	} catch {
		return new Response(new Uint8Array(body), {
			status: response.status,
			statusText: response.statusText,
			headers: response.headers
		});
	}
});

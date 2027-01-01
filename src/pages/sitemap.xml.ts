import { getCaseStudies } from '../lib/cms';

export const prerender = true;

export async function GET({ site }: { site: URL }) {
	const staticPaths = ['/', '/photography/', '/about/', '/work/'];
	const caseStudies = await getCaseStudies();
	const paths = [
		...staticPaths,
		...caseStudies.flatMap((item) => item.slug?.current ? [`/work/${item.slug.current}/`] : []),
	];
	const urls = paths.map((path) => {
		const loc = new URL(path, site).href;
		return `  <url><loc>${loc}</loc></url>`;
	});
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
}

// @ts-check
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import { loadEnv } from 'vite';
import { fileURLToPath } from 'node:url';

const mode = process.env.NODE_ENV === 'production' ? 'production' : 'development';
const env = loadEnv(mode, process.cwd(), '');
const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || env.PUBLIC_SANITY_PROJECT_ID || 'f6fvrwi7';
const dataset = process.env.PUBLIC_SANITY_DATASET || env.PUBLIC_SANITY_DATASET || 'production';
const sanityConfigured = Boolean(projectId);

// https://astro.build/config
export default defineConfig({
	site: 'https://harshparashar.com',
	output: 'static',
	integrations: sanityConfigured
		? [sanity({ projectId, dataset, apiVersion: '2026-03-01', useCdn: false })]
		: [],
	// Let local fallback content build before a Sanity project has been supplied.
	vite: sanityConfigured
		? undefined
		: {
				resolve: {
					alias: {
						'sanity:client': fileURLToPath(new URL('./src/lib/sanity-client-fallback.ts', import.meta.url)),
					},
				},
			},
});

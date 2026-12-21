// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { callouts } from './src/plugins/callouts.mjs';

// https://astro.build/config
export default defineConfig({
	// TODO: change to your real domain once it's attached in Azure.
	// Used for the sitemap, RSS feed and social preview links.
	site: 'https://lemon-sky-09b3d9300.8.azurestaticapps.net',
	integrations: [sitemap()],
	markdown: {
		processor: satteri({
			features: { directive: true },
			mdastPlugins: [callouts],
		}),
		shikiConfig: {
			theme: 'github-dark',
		},
	},
});

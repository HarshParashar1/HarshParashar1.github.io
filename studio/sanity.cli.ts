import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
	api: {
		projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'f6fvrwi7',
		dataset: process.env.SANITY_STUDIO_DATASET || 'production',
	},
	deployment: {
		appId: 'ra0px2epyur0i12p0yc0x2ny',
	},
});

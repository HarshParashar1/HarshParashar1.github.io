import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
	api: {
		projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'f6fvrwi7',
		dataset: process.env.SANITY_STUDIO_DATASET || 'production',
	},
});

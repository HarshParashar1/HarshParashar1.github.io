import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

export default defineConfig({
	name: 'default',
	title: 'Harsh Parashar — Content Studio',
	projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'f6fvrwi7',
	dataset: process.env.SANITY_STUDIO_DATASET || 'production',
	plugins: [
		structureTool({
			structure: (S) => S.list().title('Website content').items([
				S.listItem().title('Profile').id('profile').child(S.document().schemaType('profile').documentId('profile')),
				S.listItem().title('Site settings').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
				S.divider(),
				...S.documentTypeListItems().filter((item) => !['profile', 'siteSettings'].includes(item.getId())),
			]),
		}),
	],
	schema: { types: schemaTypes },
});

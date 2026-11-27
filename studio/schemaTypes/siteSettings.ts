import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
	name: 'siteSettings',
	title: 'Site settings',
	type: 'document',
	fields: [
		defineField({ name: 'contactEmail', title: 'Contact email', type: 'string', validation: (rule) => rule.email() }),
		defineField({ name: 'socialLinks', title: 'Social links', type: 'array', of: [{ type: 'socialLink' }] }),
		defineField({ name: 'footerDescription', title: 'Footer description', type: 'string', validation: (rule) => rule.max(180) }),
		defineField({ name: 'availabilityMessage', title: 'Availability message', type: 'string', validation: (rule) => rule.max(100) }),
	],
	preview: { prepare: () => ({ title: 'Site settings', subtitle: 'Website-wide contact and footer content' }) },
});

import { defineField, defineType } from 'sanity';

export const profile = defineType({
	name: 'profile',
	title: 'Profile',
	type: 'document',
	fields: [
		defineField({ name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required() }),
		defineField({ name: 'shortIntroduction', title: 'Short introduction', type: 'text', rows: 3, validation: (rule) => rule.required().max(320) }),
		defineField({ name: 'fullBiography', title: 'Full biography', description: 'Separate paragraphs with a blank line.', type: 'text', rows: 10 }),
		defineField({ name: 'currentTitle', title: 'Current professional title', type: 'string' }),
		defineField({ name: 'location', title: 'Location', type: 'string' }),
		defineField({ name: 'email', title: 'Email', type: 'string', validation: (rule) => rule.email() }),
		defineField({
			name: 'profilePhotograph',
			title: 'Profile photograph',
			type: 'image',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alternative text', type: 'string' })],
		}),
		defineField({ name: 'socialLinks', title: 'Social links', type: 'array', of: [{ type: 'socialLink' }] }),
	],
	preview: { select: { title: 'name', subtitle: 'currentTitle', media: 'profilePhotograph' } },
});

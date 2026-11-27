import { defineField, defineType } from 'sanity';

export const socialLink = defineType({
	name: 'socialLink',
	title: 'Social link',
	type: 'object',
	fields: [
		defineField({
			name: 'label',
			title: 'Label',
			type: 'string',
			validation: (rule) => rule.required().max(40),
		}),
		defineField({
			name: 'url',
			title: 'URL',
			type: 'url',
			validation: (rule) => rule.required().uri({ scheme: ['https'] }),
		}),
	],
	preview: {
		select: { title: 'label', subtitle: 'url' },
	},
});

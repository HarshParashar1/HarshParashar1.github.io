import { defineArrayMember, defineField, defineType } from 'sanity';

export const caseStudy = defineType({
	name: 'caseStudy',
	title: 'Case study',
	type: 'document',
	fields: [
		defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required().max(120) }),
		defineField({
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: { source: 'title', maxLength: 96 },
			validation: (rule) => rule.required(),
		}),
		defineField({ name: 'shortDescription', title: 'Short description', type: 'text', rows: 3, validation: (rule) => rule.required().max(500) }),
		defineField({
			name: 'detailedContent',
			title: 'Detailed content',
			type: 'array',
			of: [defineArrayMember({ type: 'block' }), defineArrayMember({ type: 'image', options: { hotspot: true } })],
		}),
		defineField({
			name: 'coverImage',
			title: 'Cover image',
			type: 'image',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alternative text', type: 'string' })],
		}),
		defineField({ name: 'projectDate', title: 'Project date', type: 'date' }),
		defineField({ name: 'displayOrder', title: 'Display order', type: 'number', initialValue: 0, validation: (rule) => rule.required().integer().min(0) }),
		defineField({ name: 'published', title: 'Published', type: 'boolean', initialValue: false, validation: (rule) => rule.required() }),
	],
	preview: { select: { title: 'title', subtitle: 'shortDescription', media: 'coverImage' } },
});

import { defineField, defineType } from 'sanity';

export const photographyCollection = defineType({
	name: 'photographyCollection',
	title: 'Photography collection',
	type: 'document',
	fields: [
		defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required().max(100) }),
		defineField({
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: { source: 'title', maxLength: 96 },
			validation: (rule) => rule.required(),
		}),
		defineField({ name: 'description', title: 'Description', type: 'text', rows: 4, validation: (rule) => rule.required().max(500) }),
		defineField({
			name: 'coverPhotograph',
			title: 'Cover photograph',
			type: 'image',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alternative text', type: 'string', description: 'Describe the photograph for people who cannot see it.' })],
		}),
		defineField({
			name: 'lightroomSharedAlbumUrl',
			title: 'Lightroom shared album URL',
			type: 'url',
			validation: (rule) => rule.uri({ scheme: ['https'] }),
		}),
		defineField({
			name: 'lightroomEmbedUrl',
			title: 'Lightroom embed URL',
			type: 'url',
			validation: (rule) => rule.uri({ scheme: ['https'] }),
		}),
		defineField({ name: 'displayOrder', title: 'Display order', type: 'number', initialValue: 0, validation: (rule) => rule.required().integer().min(0) }),
		defineField({ name: 'featured', title: 'Featured', type: 'boolean', initialValue: false }),
	],
	preview: { select: { title: 'title', subtitle: 'description', media: 'coverPhotograph' } },
});

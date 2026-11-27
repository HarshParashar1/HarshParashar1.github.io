import { defineField, defineType } from 'sanity';

export const workExperience = defineType({
	name: 'workExperience',
	title: 'Work experience',
	type: 'document',
	fields: [
		defineField({ name: 'company', title: 'Company', type: 'string', validation: (rule) => rule.required() }),
		defineField({ name: 'role', title: 'Role', type: 'string', validation: (rule) => rule.required() }),
		defineField({ name: 'startDate', title: 'Start date', type: 'date', validation: (rule) => rule.required() }),
		defineField({
			name: 'endDate',
			title: 'End date',
			type: 'date',
			validation: (rule) => rule.custom((endDate, context) => {
				const startDate = (context.document as { startDate?: string } | undefined)?.startDate;
				return !endDate || !startDate || String(endDate) >= startDate || 'End date must be on or after the start date.';
			}),
		}),
		defineField({ name: 'description', title: 'Description', type: 'text', rows: 5 }),
		defineField({ name: 'displayOrder', title: 'Display order', type: 'number', initialValue: 0, validation: (rule) => rule.required().integer().min(0) }),
		defineField({ name: 'isCurrent', title: 'Current position', type: 'boolean', initialValue: false }),
	],
	preview: { select: { title: 'role', subtitle: 'company' } },
});

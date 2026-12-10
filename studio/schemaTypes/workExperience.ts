import { defineField, defineType } from 'sanity';

const monthValidation = (rule: { required: () => { regex: (pattern: RegExp, options?: { name?: string }) => unknown } }) =>
	rule.required().regex(/^\d{4}-(0[1-9]|1[0-2])$/, { name: 'YYYY-MM month' });

export const workExperience = defineType({
	name: 'workExperience',
	title: 'Work experience',
	type: 'document',
	fields: [
		defineField({ name: 'company', title: 'Company', type: 'string', validation: (rule) => rule.required() }),
		defineField({ name: 'role', title: 'Role', type: 'string', validation: (rule) => rule.required() }),
		defineField({
			name: 'startDate',
			title: 'Start month',
			type: 'string',
			description: 'Use YYYY-MM. Month precision is intentional; do not invent a day.',
			validation: monthValidation,
		}),
		defineField({
			name: 'endDate',
			title: 'End month',
			type: 'string',
			description: 'Use YYYY-MM. Leave empty for a current position.',
			validation: (rule) => rule.regex(/^\d{4}-(0[1-9]|1[0-2])$/, { name: 'YYYY-MM month' }).custom((endDate, context) => {
				const startDate = (context.document as { startDate?: string } | undefined)?.startDate;
				return !endDate || !startDate || endDate >= startDate || 'End month must be on or after the start month.';
			}),
		}),
		defineField({ name: 'description', title: 'Description', type: 'text', rows: 5 }),
		defineField({ name: 'displayOrder', title: 'Display order', type: 'number', initialValue: 0, validation: (rule) => rule.required().integer().min(0) }),
		defineField({ name: 'isCurrent', title: 'Current position', type: 'boolean', initialValue: false }),
	],
	preview: { select: { title: 'role', subtitle: 'company' } },
});

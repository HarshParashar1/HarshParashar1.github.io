export interface ProductCaseStudy {
	title: string;
	context: string;
	contribution: string;
	status: string;
	href?: string;
}

export interface ProfessionalMilestone {
	title: string;
	detail: string;
	date: string;
}

export const currentRole = {
	title: 'Product Manager',
};

// Verified against the owner's LinkedIn profile on 2026-12-04.
// Month-level dates are intentional; exact start/end days are not published on the source profile.
export const localWorkExperience = [
	{
		company: 'Knowmax',
		role: 'Product Manager',
		startDate: '2026-07',
		description: 'Leading product management for an AI-powered knowledge management platform. Working across product strategy and roadmap ownership, AI capabilities, third-party integrations, and enterprise client migrations, in close partnership with engineering and customer-facing teams.',
		displayOrder: 0,
		isCurrent: true,
	},
	{
		company: 'Knowmax',
		role: 'Product Designer',
		startDate: '2024-07',
		endDate: '2026-07',
		description: 'Designed user experiences for the Knowmax platform, including user flows, high-fidelity screens, and design-system components in close partnership with product and engineering.',
		displayOrder: 1,
		isCurrent: false,
	},
	{
		company: 'Hanyang University',
		role: 'Research Intern',
		startDate: '2023-05',
		endDate: '2023-07',
		description: 'Research internship in South Korea.',
		displayOrder: 2,
		isCurrent: false,
	},
	{
		company: 'Demeter Commerce Private Limited',
		role: 'Design Intern',
		startDate: '2023-03',
		endDate: '2023-05',
		description: 'Design internship.',
		displayOrder: 3,
		isCurrent: false,
	},
	{
		company: 'Montage — The Photography Club, IIT Guwahati',
		role: 'Head of Design',
		startDate: '2022-05',
		endDate: '2023-04',
		description: 'Led design for Montage, the photography club at IIT Guwahati.',
		displayOrder: 4,
		isCurrent: false,
	},
];

// Add only case studies that are public and safe to share.
export const selectedProjects: ProductCaseStudy[] = [];

// Add milestones when there are specific details and dates to publish.
export const professionalMilestones: ProfessionalMilestone[] = [];


export const education = [
	{
		institution: 'Indian Institute of Technology, Guwahati',
		qualification: 'Bachelor of Design',
		period: '2020 — 2024',
	},
];

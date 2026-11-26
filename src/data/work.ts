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
	title: 'Associate Product Manager',
};

// Add only case studies that are public and safe to share.
export const selectedProjects: ProductCaseStudy[] = [];

// Add milestones when there are specific details and dates to publish.
export const professionalMilestones: ProfessionalMilestone[] = [];

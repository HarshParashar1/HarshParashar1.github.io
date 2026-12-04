import { sanityClient } from 'sanity:client';
import { aboutProfile } from '../data/about';
import { lightroomAlbum } from '../data/lightroom';
import { contactEmail, socialLinks } from '../data/site';
import { localWorkExperience } from '../data/work';

const PROFILE_QUERY = `*[_type == "profile" && _id == "profile" && !(_id in path("drafts.**"))][0]{
  name, shortIntroduction, fullBiography, currentTitle, location, email,
  "profilePhotographUrl": profilePhotograph.asset->url,
  socialLinks[]{label, url}
}`;

const SITE_SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings" && !(_id in path("drafts.**"))][0]{
  contactEmail, footerDescription, availabilityMessage, socialLinks[]{label, url}
}`;

const PHOTOGRAPHY_COLLECTIONS_QUERY = `*[_type == "photographyCollection" && !(_id in path("drafts.**"))]
  | order(displayOrder asc){
    title, description, slug, lightroomSharedAlbumUrl, lightroomEmbedUrl,
    displayOrder, featured, "coverPhotographUrl": coverPhotograph.asset->url, "coverPhotographAlt": coverPhotograph.alt
  }`;

const WORK_EXPERIENCE_QUERY = `*[_type == "workExperience" && !(_id in path("drafts.**"))]
  | order(displayOrder asc){company, role, startDate, endDate, description, displayOrder, isCurrent}`;

const CASE_STUDIES_QUERY = `*[_type == "caseStudy" && published == true && !(_id in path("drafts.**"))]
  | order(displayOrder asc){
    title, slug, shortDescription, projectDate, displayOrder,
    "coverImageUrl": coverImage.asset->url, "coverImageAlt": coverImage.alt,
    detailedContent[]{..., _type == "image" => { ..., "assetUrl": asset->url }}
  }`;

export interface CmsSocialLink {
	label: string;
	url: string;
}

export interface CmsProfile {
	hasSanityDocument: boolean;
	hasSanityShortIntroduction: boolean;
	name: string;
	shortIntroduction: string;
	fullBiography: string[];
	currentTitle: string;
	location?: string;
	email: string;
	profilePhotographUrl?: string;
	socialLinks: CmsSocialLink[];
}

export interface CmsSiteSettings {
	contactEmail: string;
	socialLinks: CmsSocialLink[];
	footerDescription: string;
	availabilityMessage: string;
}

export interface CmsPhotographyCollection {
	title: string;
	description: string;
	slug?: { current: string };
	coverPhotographUrl?: string;
	coverPhotographAlt?: string;
	lightroomSharedAlbumUrl?: string;
	lightroomEmbedUrl?: string;
	displayOrder: number;
	featured: boolean;
}

export interface CmsWorkExperience {
	company: string;
	role: string;
	startDate: string;
	endDate?: string;
	description?: string;
	displayOrder: number;
	isCurrent: boolean;
}

export interface CmsCaseStudy {
	title: string;
	slug: { current: string };
	shortDescription: string;
	detailedContent?: unknown[];
	coverImageUrl?: string;
	coverImageAlt?: string;
	projectDate?: string;
	displayOrder: number;
}

async function fetchPublished<T>(query: string): Promise<T | null> {
	if (!import.meta.env.PUBLIC_SANITY_PROJECT_ID) return null;
	try {
		return await sanityClient.fetch<T | null>(query, {}, { perspective: 'published' });
	} catch (error) {
		const detail = error instanceof Error ? error.message : 'Unknown Sanity request error';
		console.warn(`[Sanity] Using local content because a published-content query failed: ${detail}`);
		return null;
	}
}

const parseBiography = (biography: string | undefined): string[] =>
	biography?.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean) ?? [];

const normalizeLinks = (links: Array<{ label?: string; url?: string }> | undefined): CmsSocialLink[] =>
	(links ?? []).filter((link): link is { label: string; url: string } => Boolean(link.label && link.url))
		.map(({ label, url }) => ({ label, url }));

export async function getProfile(): Promise<CmsProfile> {
	const profile = await fetchPublished<Omit<Partial<CmsProfile>, 'fullBiography'> & { fullBiography?: string; socialLinks?: Array<{ label?: string; url?: string }> }>(PROFILE_QUERY);
	return {
		hasSanityDocument: Boolean(profile),
		hasSanityShortIntroduction: Boolean(profile?.shortIntroduction),
		name: profile?.name || aboutProfile.name,
		shortIntroduction: profile?.shortIntroduction || aboutProfile.intro,
		fullBiography: parseBiography(profile?.fullBiography).length ? parseBiography(profile?.fullBiography) : aboutProfile.story,
		currentTitle: profile?.currentTitle || aboutProfile.role,
		location: profile?.location,
		email: profile?.email || contactEmail,
		profilePhotographUrl: profile?.profilePhotographUrl,
		socialLinks: normalizeLinks(profile?.socialLinks).length
			? normalizeLinks(profile?.socialLinks)
			: socialLinks.map(({ label, href }) => ({ label, url: href })),
	};
}

export async function getSiteSettings(profile?: CmsProfile): Promise<CmsSiteSettings> {
	const settings = await fetchPublished<Partial<CmsSiteSettings>>(SITE_SETTINGS_QUERY);
	return {
		contactEmail: settings?.contactEmail || profile?.email || contactEmail,
		socialLinks: normalizeLinks(settings?.socialLinks).length
			? normalizeLinks(settings?.socialLinks)
			: profile?.socialLinks ?? socialLinks.map(({ label, href }) => ({ label, url: href })),
		footerDescription: settings?.footerDescription || 'A good thing starts with a conversation.',
		availabilityMessage: settings?.availabilityMessage || 'Open to good conversations',
	};
}

export async function getPhotographyCollections(): Promise<CmsPhotographyCollection[]> {
	const publishedCollections = await fetchPublished<CmsPhotographyCollection[]>(PHOTOGRAPHY_COLLECTIONS_QUERY);
	if (publishedCollections?.length) return publishedCollections;

	// Temporary single-album presentation until the owner organizes named collections in Sanity.
	return [{
		title: 'Main Lightroom album',
		description: 'The current shared photography archive. More considered collections will be added later.',
		slug: { current: 'main-lightroom-album' },
		coverPhotographUrl: '/images/optimized/photo-timber.webp',
		coverPhotographAlt: 'A person stands beside a wooden building with a tiled roof.',
		lightroomSharedAlbumUrl: lightroomAlbum.albumUrl,
		lightroomEmbedUrl: lightroomAlbum.embedUrl,
		displayOrder: 0,
		featured: true,
	}];
}

export function getLightroomAlbum(collections: CmsPhotographyCollection[] = []) {
	const configuredAlbum = collections.find((collection) => collection.lightroomSharedAlbumUrl && collection.lightroomEmbedUrl);
	if (!configuredAlbum?.lightroomSharedAlbumUrl || !configuredAlbum.lightroomEmbedUrl) return lightroomAlbum;
	return {
		title: configuredAlbum.title,
		albumUrl: configuredAlbum.lightroomSharedAlbumUrl,
		embedUrl: configuredAlbum.lightroomEmbedUrl,
	};
}

export async function getWorkExperience(): Promise<CmsWorkExperience[]> {
	const publishedExperience = await fetchPublished<CmsWorkExperience[]>(WORK_EXPERIENCE_QUERY);
	return publishedExperience?.length ? publishedExperience : localWorkExperience;
}

export async function getCaseStudies(): Promise<CmsCaseStudy[]> {
	return await fetchPublished<CmsCaseStudy[]>(CASE_STUDIES_QUERY) ?? [];
}

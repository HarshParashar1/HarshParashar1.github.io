/** Build-time stand-in used until a Sanity project ID is configured. */
export const sanityClient = {
	async fetch<T>(): Promise<T> {
		throw new Error('Sanity is not configured. Set PUBLIC_SANITY_PROJECT_ID to enable content fetching.');
	},
};

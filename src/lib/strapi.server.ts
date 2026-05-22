// Server-side Strapi API (returns local static data)
import type { LandingPageData } from './types';
import { landingPageData } from './data/landingPage';

/**
 * Fetch landing page content
 */
export async function fetchLandingPage(): Promise<LandingPageData | null> {
	return landingPageData;
}


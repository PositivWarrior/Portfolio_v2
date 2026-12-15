import type { MetadataRoute } from 'next';
import { CONTENT_LAST_UPDATED, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

// Single-page portfolio: only the canonical homepage belongs in the sitemap.
// Hash URLs (#about, #projects) are ignored by search engines.
export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: `${SITE_URL}/`,
			lastModified: CONTENT_LAST_UPDATED,
			changeFrequency: 'monthly',
			priority: 1,
		},
	];
}

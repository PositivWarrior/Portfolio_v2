import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

// Allow every crawler, including AI search bots
// (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Google-Extended).
export default function robots(): MetadataRoute.Robots {
	return {
		rules: [{ userAgent: '*', allow: '/' }],
		sitemap: `${SITE_URL}/sitemap.xml`,
	};
}

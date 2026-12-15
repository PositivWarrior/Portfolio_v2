// Single source of truth for site-wide SEO values.
// Update CONTENT_LAST_UPDATED whenever visible page content changes
// (it feeds sitemap <lastmod> and JSON-LD dateModified).

export const SITE_URL = 'https://kacpermargol.eu';
export const SITE_NAME = 'Kacper Margol Portfolio';
export const PERSON_NAME = 'Kacper Margol';
export const JOB_TITLE = 'Full-Stack Developer';
export const CONTENT_LAST_UPDATED = '2026-12-15';

export const SITE_TITLE = 'Kacper Margol | Full-Stack Developer (React & Next.js)';
export const SITE_DESCRIPTION =
	'Kacper Margol is a full-stack developer building websites and web apps with React, Next.js, TypeScript and Node.js. See projects, skills and contact details.';

// One-sentence definition used as the first paragraph on the home page,
// in llms.txt and in structured data.
export const PERSON_SUMMARY =
	'Kacper Margol is a full-stack developer who builds websites and web applications with React, Next.js, TypeScript and Node.js for businesses and individual clients.';

export const OG_IMAGE = {
	url: '/og-image.jpg',
	width: 1200,
	height: 630,
	alt: 'Kacper Margol, full-stack developer',
};

// Separate offer site for business clients (websites, automation, AI voice agents).
export const OFFER_URL = 'https://oferta.kacpermargol.eu/en/';

export const CV_PATH = '/Kacper_Margol_Fullstack_CV_EN.pdf';

export const SOCIAL_LINKS = {
	github: 'https://github.com/PositivWarrior',
	linkedin: 'https://www.linkedin.com/in/kacper-margol-545493195/',
} as const;

export const absoluteUrl = (path: string) =>
	new URL(path, SITE_URL).toString();

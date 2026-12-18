// Single source of truth for site-wide SEO values.
// Update CONTENT_LAST_UPDATED whenever visible page content changes
// (it feeds sitemap <lastmod> and JSON-LD dateModified).

export const SITE_URL = 'https://kacpermargol.eu';
export const SITE_NAME = 'Kacper Margol Portfolio';
export const PERSON_NAME = 'Kacper Margol';
export const JOB_TITLE = 'AI Automation & Full-Stack Developer';
export const CONTENT_LAST_UPDATED = '2026-12-18';

export const SITE_TITLE =
	'Kacper Margol | AI Automation & Full-Stack Developer';
export const SITE_DESCRIPTION =
	'Kacper Margol builds AI automations, voice agents and web apps: n8n workflows with language models, agents connected to CRMs, and React, Next.js and Node.js.';

// One-sentence definition used as the first paragraph on the home page,
// in llms.txt and in structured data.
export const PERSON_SUMMARY =
	'Kacper Margol is an AI automation and full-stack developer who builds n8n workflows with language models, AI voice agents connected to CRMs, and web applications in React, Next.js and Node.js.';

export const OG_IMAGE = {
	url: '/og-image.jpg',
	width: 1200,
	height: 630,
	alt: 'Kacper Margol, AI automation and full-stack developer',
};

// Separate offer site for business clients (websites, automation, AI voice agents).
export const OFFER_URL = 'https://oferta.kacpermargol.eu/en/';

// Recruitment agent that answers questions about Kacper (access code required).
export const AGENT_URL = 'https://agent.kacpermargol.eu';

export const CV_PATH = '/Kacper_Margol_Fullstack_CV_EN.pdf';

export const SOCIAL_LINKS = {
	github: 'https://github.com/PositivWarrior',
	linkedin: 'https://www.linkedin.com/in/kacper-margol-545493195/',
} as const;

export const absoluteUrl = (path: string) =>
	new URL(path, SITE_URL).toString();

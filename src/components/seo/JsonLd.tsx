import { faqItems } from '@/data/faq';
import { projects } from '@/data/projects';
import {
	CONTENT_LAST_UPDATED,
	JOB_TITLE,
	OG_IMAGE,
	PERSON_NAME,
	PERSON_SUMMARY,
	SITE_DESCRIPTION,
	SITE_NAME,
	SITE_TITLE,
	SITE_URL,
	SOCIAL_LINKS,
	absoluteUrl,
} from '@/lib/site';

const HOME_URL = `${SITE_URL}/`;
const PERSON_ID = `${HOME_URL}#person`;
const WEBSITE_ID = `${HOME_URL}#website`;
const PAGE_ID = `${HOME_URL}#webpage`;

// Skills shown in the About section plus core stack from the projects.
const KNOWS_ABOUT = [
	'AI Automation',
	'n8n',
	'Large Language Models',
	'Retrieval-Augmented Generation',
	'AI Voice Agents',
	'React',
	'Next.js',
	'TypeScript',
	'JavaScript',
	'Node.js',
	'Express',
	'Tailwind CSS',
	'WordPress',
	'PostgreSQL',
	'Web Development',
	'SEO',
];

export const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Person',
			'@id': PERSON_ID,
			name: PERSON_NAME,
			url: HOME_URL,
			image: absoluteUrl('/profile-hero.webp'),
			jobTitle: JOB_TITLE,
			description: PERSON_SUMMARY,
			sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
			knowsAbout: KNOWS_ABOUT,
			knowsLanguage: ['pl', 'en', 'no'],
		},
		{
			'@type': 'WebSite',
			'@id': WEBSITE_ID,
			name: SITE_NAME,
			url: HOME_URL,
			description: SITE_DESCRIPTION,
			inLanguage: 'en',
			publisher: { '@id': PERSON_ID },
		},
		{
			'@type': 'ProfilePage',
			'@id': PAGE_ID,
			name: SITE_TITLE,
			url: HOME_URL,
			description: SITE_DESCRIPTION,
			inLanguage: 'en',
			isPartOf: { '@id': WEBSITE_ID },
			mainEntity: { '@id': PERSON_ID },
			primaryImageOfPage: {
				'@type': 'ImageObject',
				url: absoluteUrl(OG_IMAGE.url),
				width: OG_IMAGE.width,
				height: OG_IMAGE.height,
			},
			// Google requires a time and timezone here, not just a date.
			dateModified: new Date(CONTENT_LAST_UPDATED).toISOString(),
			hasPart: {
				'@type': 'ItemList',
				name: 'Featured Projects',
				itemListElement: projects.map((project, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					item: {
						'@type': 'CreativeWork',
						name: project.title,
						description: project.description,
						url: project.live,
						image: absoluteUrl(project.image),
						creator: { '@id': PERSON_ID },
						keywords: project.tags.join(', '),
						...(project.github
							? { sameAs: project.github }
							: {}),
					},
				})),
			},
		},
		{
			'@type': 'FAQPage',
			'@id': `${HOME_URL}#faq`,
			url: HOME_URL,
			isPartOf: { '@id': WEBSITE_ID },
			mainEntity: faqItems.map((item) => ({
				'@type': 'Question',
				name: item.question,
				acceptedAnswer: {
					'@type': 'Answer',
					text: item.answer,
				},
			})),
		},
	],
};

// Escape "<" so the JSON can never close the surrounding <script> tag.
const serialize = (data: unknown) =>
	JSON.stringify(data).replace(/</g, '\\u003c');

export default function JsonLd() {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: serialize(structuredData) }}
		/>
	);
}

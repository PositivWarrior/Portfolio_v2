import { faqItems } from '@/data/faq';
import { projects } from '@/data/projects';
import {
	CONTENT_LAST_UPDATED,
	CV_PATH,
	OFFER_URL,
	PERSON_NAME,
	PERSON_SUMMARY,
	SITE_URL,
	SOCIAL_LINKS,
	absoluteUrl,
} from '@/lib/site';

export const dynamic = 'force-static';

// llms.txt (https://llmstxt.org): a plain Markdown summary of the site for LLMs.
function buildLlmsTxt(): string {
	const home = `${SITE_URL}/`;

	const projectLines = projects.map((project) => {
		const description = /[.!?]$/.test(project.description)
			? project.description
			: `${project.description}.`;
		const source = project.github ? ` Source code: ${project.github}` : '';
		return `- [${project.title}](${project.live}): ${description} Stack: ${project.tags.join(', ')}.${source}`;
	});

	const faqLines = faqItems.map(
		(item) => `### ${item.question}\n\n${item.answer}`,
	);

	return [
		`# ${PERSON_NAME}`,
		'',
		`> ${PERSON_SUMMARY}`,
		'',
		`This is the personal portfolio of ${PERSON_NAME} at ${home}. It is a single page with an introduction, skills, featured projects, client testimonials, an FAQ and a contact form. Last updated: ${CONTENT_LAST_UPDATED}.`,
		'',
		'## Main pages',
		'',
		`- [Home](${home}): Introduction and summary of ${PERSON_NAME}'s work`,
		`- [About and skills](${home}#about): Skills including React, Next.js, TypeScript, Node.js, Tailwind, Git, Laravel, Docker and databases`,
		`- [Featured projects](${home}#projects): Websites and web applications with live links and source code`,
		`- [FAQ](${home}#faq): Short answers about who ${PERSON_NAME} is, his technologies and how to contact him`,
		`- [Contact](${home}#contact): Contact form`,
		`- [CV (PDF)](${absoluteUrl(CV_PATH)}): Full-stack developer CV in English`,
		`- [Services for businesses](${OFFER_URL}): Separate offer site with websites, automation and AI voice agents for small businesses (Polish and English)`,
		'',
		'## Projects',
		'',
		...projectLines,
		'',
		'## Profiles',
		'',
		`- [GitHub](${SOCIAL_LINKS.github}): Source code of his projects`,
		`- [LinkedIn](${SOCIAL_LINKS.linkedin}): Professional profile`,
		'',
		'## FAQ',
		'',
		faqLines.join('\n\n'),
		'',
	].join('\n');
}

export function GET() {
	return new Response(buildLlmsTxt(), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
}

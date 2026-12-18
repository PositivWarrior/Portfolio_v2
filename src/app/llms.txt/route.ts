import { caseStudies } from '@/data/caseStudies';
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

	const caseStudyLines = caseStudies.map(
		(study) =>
			`- ${study.title} (${study.client}): ${study.problem} ${study.solution} ${study.result} Key figure: ${study.metric} ${study.metricLabel}. Stack: ${study.tags.join(', ')}.`,
	);

	const faqLines = faqItems.map(
		(item) => `### ${item.question}\n\n${item.answer}`,
	);

	return [
		`# ${PERSON_NAME}`,
		'',
		`> ${PERSON_SUMMARY}`,
		'',
		`This is the personal portfolio of ${PERSON_NAME} at ${home}. It is a single page with an introduction, skills, anonymised client work, featured projects, client testimonials, an FAQ and a contact form. Last updated: ${CONTENT_LAST_UPDATED}.`,
		'',
		'## Main pages',
		'',
		`- [Home](${home}): Introduction and summary of ${PERSON_NAME}'s work`,
		`- [About and skills](${home}#about): Skills including n8n, language models and RAG, AI voice agents, React, Next.js, TypeScript, Node.js, WordPress and databases`,
		`- [Client work](${home}#client-work): AI automations, voice agents and fixes delivered for businesses, described by industry with measured results`,
		`- [Featured projects](${home}#projects): A recruitment agent, websites and web applications with live links and source code`,
		`- [FAQ](${home}#faq): Short answers about who ${PERSON_NAME} is, his technologies and how to contact him`,
		`- [Contact](${home}#contact): Contact form`,
		`- [CV (PDF)](${absoluteUrl(CV_PATH)}): CV in English`,
		`- [Services for businesses](${OFFER_URL}): Separate offer site with websites, automation and AI voice agents for small businesses (Polish and English)`,
		'',
		'## Client work',
		'',
		'Delivered for clients of an AI automation agency. Client names are confidential.',
		'',
		...caseStudyLines,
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

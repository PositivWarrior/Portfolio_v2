// Client work delivered at an AI automation agency.
// Clients are described by industry only: names stay confidential.
// Every number here was checked against project notes; do not add figures that are not measured.

export interface CaseStudy {
	id: string;
	/** Industry label, never a company name. */
	client: string;
	title: string;
	/** Headline figure shown large on the card. */
	metric: string;
	metricLabel: string;
	problem: string;
	solution: string;
	result: string;
	tags: string[];
}

export const caseStudies: CaseStudy[] = [
	{
		id: 'lead-calling-agent',
		client: 'Automotive company',
		title: 'Voice agent that calls new leads back',
		metric: '15 / 16',
		metricLabel: 'simulated test calls passed before go-live',
		problem:
			'Enquiries from the website form waited for a call back, and some customers had moved on by the time anyone rang.',
		solution:
			'An AI voice agent calls each new lead, asks a few qualifying questions and writes the outcome to the CRM. Rules that must never fail, such as the number of call attempts, live in the automation, not in the prompt.',
		result:
			'Every enquiry gets a call. A set of 16 simulated conversations, including an impatient caller and attempts to get a price the agent must not give, is rerun after every prompt change.',
		tags: ['ElevenLabs', 'Bitrix24', 'Zapier', 'Webhooks', 'Prompt tests'],
	},
	{
		id: 'silent-script-failure',
		client: 'Energy-sector company',
		title: 'A broken calculator and forms nobody had noticed',
		metric: '6+ months',
		metricLabel: 'a silent failure had gone unnoticed',
		problem:
			'Script bundling in the caching plugin pulled in two third-party widgets. Their errors stopped every script after them, so the product calculator returned 0% and the contact forms lost their spam-check token on every page.',
		solution:
			'I reproduced the failure in an isolated browser, showed that excluding one widget was not enough, excluded both from bundling and purged the cache.',
		result:
			'The calculator works again and the forms pass the spam check. Around ten genuine enquiries turned up among the entries that had been filed as spam.',
		tags: ['WordPress', 'LiteSpeed Cache', 'reCAPTCHA', 'Contact Form 7'],
	},
	{
		id: 'model-migration',
		client: 'AI automation agency',
		title: 'Moving production workflows to current AI models',
		metric: '25 / 26',
		metricLabel: 'production workflows moved to current models',
		problem:
			'Production n8n workflows depended on language models that were being retired, and each workflow used them in its own way.',
		solution:
			'I inventoried every workflow, mapped each outgoing model to a current one, checked prices with the providers and switched the workflows one by one.',
		result:
			'25 of 26 workflows run on current models, with the mapping and the pitfalls written down for the team.',
		tags: ['n8n', 'OpenAI API', 'Anthropic API', 'Documentation'],
	},
	{
		id: 'youtube-blog-engine',
		client: 'Company with a YouTube channel',
		title: 'Blog articles generated from YouTube videos',
		metric: '25+',
		metricLabel: 'production n8n workflows maintained, this one included',
		problem:
			'Useful videos did nothing for search because the website had no text about them.',
		solution:
			'A new video starts an n8n workflow: transcription, storage in a vector database, an article draft, human approval and publication on the blog.',
		result:
			'Articles appear regularly without writing from scratch. An alert reports any video that still has no article, and videos removed from YouTube are skipped.',
		tags: ['n8n', 'Qdrant', 'RAG', 'WordPress', 'Alerts'],
	},
];

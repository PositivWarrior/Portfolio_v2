// Visible FAQ content, also emitted as FAQPage structured data.
// Answers are based only on facts shown on this site (client work, projects, skills, CV).

export interface FaqItem {
	question: string;
	answer: string;
}

export const faqItems: FaqItem[] = [
	{
		question: 'Who is Kacper Margol?',
		answer: 'Kacper Margol is an AI automation and full-stack developer. He builds n8n workflows with language models, AI voice agents connected to CRMs, and web applications in React, Next.js and Node.js. His portfolio shows anonymised client work with measured results, a live recruitment agent and company websites built for clients in Poland and Norway.',
	},
	{
		question: 'Does Kacper Margol build AI automations and voice agents?',
		answer: 'Yes. In agency work he has maintained more than 25 production n8n workflows with language models and built voice agents that call new leads and save the outcome in a CRM. He tests agents on simulated conversations before launch and reruns the tests after every prompt change. Client names stay confidential.',
	},
	{
		question: 'What technologies does Kacper Margol work with?',
		answer: 'For automation Kacper works with n8n and Zapier, the OpenAI and Anthropic APIs, retrieval with the Qdrant vector database and ElevenLabs voice agents. For applications he uses React, Next.js, TypeScript and Node.js with PostgreSQL, and WordPress with custom PHP themes and plugins. Kakefiesta and Pann-Malg are built with TanStack Start and run on Cloudflare.',
	},
	{
		question: 'What kind of projects has Kacper Margol built?',
		answer: 'He builds AI automations, voice agents, business websites and web applications. Examples include a voice agent that calls new leads, a workflow that turns YouTube videos into blog articles, a recruitment agent with a REST API and MCP, company sites for Kakefiesta, Pann-Malg and Ameri Design, and the Invoiceo invoicing app. Every project is described on this page.',
	},
	{
		question: 'Does Kacper Margol work on SEO?',
		answer: 'Yes. Several of his projects include technical SEO work. Komfort Premium is a statically generated Next.js site built for performance and search visibility, Kakefiesta and Pann-Malg include SEO automation, and Ameri Design includes local SEO and a blog. Komfort Premium and Kakefiesta are also multilingual websites.',
	},
	{
		question: 'Which languages does Kacper Margol speak?',
		answer: 'According to his CV, Kacper Margol speaks Polish as his native language, English fluently and Norwegian at an intermediate B1–B2 level. He has delivered websites for clients in both Poland and Norway, for example Pann-Malg, a Polish paint roller manufacturer, and Kakefiesta, a cake studio with a Norwegian website.',
	},
	{
		question: 'How can I contact Kacper Margol?',
		answer: 'The easiest way is the contact form in the Get In Touch section of this page: enter your name, email address and message, and it is sent directly to Kacper. You can also reach him on LinkedIn or look through his code on GitHub. Both profiles are linked on this page, and his CV is available to download.',
	},
];

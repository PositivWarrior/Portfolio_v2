// Visible FAQ content, also emitted as FAQPage structured data.
// Answers are based only on facts shown on this site (projects, skills, CV).

export interface FaqItem {
	question: string;
	answer: string;
}

export const faqItems: FaqItem[] = [
	{
		question: 'Who is Kacper Margol?',
		answer: 'Kacper Margol is a full-stack developer who builds websites and web applications with React, Next.js, TypeScript and Node.js. His portfolio includes company websites for a custom furniture and stone studio, a cake studio, a paint roller manufacturer and a transport company, as well as web apps such as an invoicing tool and an AI resume builder.',
	},
	{
		question: 'What technologies does Kacper Margol work with?',
		answer: 'Kacper works mainly with React, Next.js, TypeScript and Node.js, styled with Tailwind CSS. His projects also use Express, PostgreSQL with Prisma or Drizzle, MongoDB, Firebase, Docker and Git, as well as Laravel and WordPress with a custom PHP theme and plugin. Kakefiesta and Pann-Malg are built with TanStack Start and run on Cloudflare.',
	},
	{
		question: 'What kind of projects has Kacper Margol built?',
		answer: 'He builds business websites and full-stack web applications. Examples include company sites for Kakefiesta, Pann-Malg and Komfort Premium, a WordPress site for Ameri Design, the Invoiceo invoicing app with PDF generation, the CV Mentor AI resume builder and FotoDS, a photographer portfolio with an admin panel. Every project is listed with links on this page.',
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

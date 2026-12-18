export interface Project {
	title: string;
	description: string;
	image: string;
	live: string;
	github?: string;
	tags: string[];
	/** Short proof points; a project that has them gets the wide featured card. */
	highlights?: string[];
	/** Shown next to the live link when the demo is not open to everyone. */
	liveNote?: string;
}

export const projects: Project[] = [
	{
		title: 'Recruitment Agent',
		description:
			'An AI agent that answers recruiters’ questions about Kacper’s experience using approved CV materials only. It cites the section behind every answer and says plainly when something is not covered. One guarded pipeline serves the web chat, a REST API, MCP and A2A.',
		image: '/projects/recruitment-agent.webp',
		github: 'https://github.com/PositivWarrior/mkm-recruitment-agent',
		live: 'https://agent.kacpermargol.eu',
		liveNote: 'Access code on request',
		highlights: [
			'44 control questions run against the real model: facts, “I don’t know”, privacy, prompt injection and off-topic',
			'60 automated tests for access tokens, rate limits, the cost budget and the output guard',
			'Worst-case cost is reserved before every model call, so parallel requests cannot overshoot the budget',
		],
		tags: [
			'Next.js 16',
			'TypeScript',
			'Anthropic API',
			'MCP',
			'A2A',
			'Supabase Postgres',
			'Vitest',
			'Vercel',
		],
	},
	{
		title: 'Ameri Design',
		description:
			'Company website for a custom furniture and natural stone studio (granite, marble, quartz) with 30 years of experience in the USA. Custom WordPress block theme and plugin, local SEO, blog, and a contact form with file attachments.',
		image: '/projects/ameri-design.webp',
		live: 'https://ameridesign.eu',
		tags: [
			'WordPress',
			'Custom Block Theme',
			'PHP',
			'Custom Plugin',
			'Contact Form 7',
			'SMTP',
			'Local SEO',
			'Hostinger',
		],
	},
	{
		title: 'Komfort Premium',
		description:
			'A completely rewritten, modern, and multilingual (PL/EN) business showcase website built with Next.js 16 for extreme performance and maximum SEO optimization.',
		image: '/projects/komfort-premium.webp',
		github: 'https://github.com/PositivWarrior/komfort_premium_v2',
		live: 'https://komfortpremium.eu',
		tags: [
			'Next.js 16',
			'React 19',
			'Vanilla CSS',
			'Static Export (SSG)',
			'i18n',
			'Google Maps API',
		],
	},
	{
		title: 'Invoiceo',
		description:
			'Professional invoice management application with real-time analytics, automated email delivery, and comprehensive PDF generation.',
		image: '/projects/invoiceo.webp',
		github: 'https://github.com/Kacper-Margol/Invoiceo',
		live: 'https://invoiceo-xi.vercel.app/',
		tags: [
			'Next.js 15',
			'React 19',
			'TypeScript',
			'PostgreSQL',
			'Prisma',
			'NextAuth.js',
			'Tailwind CSS',
			'shadcn/ui',
			'Radix UI',
			'Zod',
			'jsPDF',
			'Mailtrap',
			'Recharts',
		],
	},
	{
		title: 'Kakefiesta',
		description:
			'Elegant multilingual website for a custom cake studio with a Sanity-powered gallery, reviews, pricing content, and practical SEO automation.',
		image: '/projects/kakefiesta.webp',
		github: 'https://github.com/PositivWarrior/kakefiesta',
		live: 'https://www.kakefiesta.no',
		tags: [
			'React 19',
			'TypeScript',
			'TanStack Start',
			'TanStack Router',
			'TanStack Query',
			'Vite',
			'Tailwind CSS 4',
			'Sanity CMS',
			'Radix UI',
			'i18n',
			'SEO Automation',
			'Cloudflare',
		],
	},
	{
		title: 'Pann-Malg',
		description:
			'Modern company website for a Polish paint roller manufacturer with SSR, product pages, gallery, SEO automation, and an email inquiry form.',
		image: '/projects/pann-malg.webp',
		github: 'https://github.com/PositivWarrior/pann-malg-v2',
		live: 'https://pann-malg.eu',
		tags: [
			'React 19',
			'TypeScript',
			'TanStack Start',
			'TanStack Router',
			'Vite 7',
			'Tailwind CSS 4',
			'Radix UI',
			'shadcn/ui',
			'Cloudflare Workers',
			'Resend',
			'Zod',
			'React Hook Form',
			'SEO',
			'Security Headers',
		],
	},
	{
		title: 'CV Mentor',
		description:
			'AI resume builder: it turns short notes into CV sections, offers ATS-friendly templates and exports the result to PDF.',
		image: '/projects/cv-mentor.webp',
		github: 'https://github.com/PositivWarrior/cv_mentor',
		live: 'https://cv-mentor.vercel.app/',
		tags: [
			'Next.js',
			'React',
			'Tailwind CSS',
			'Shadcn UI',
			'PostgreSQL',
			'Prisma',
			'Clerk',
			'OpenAI',
			'Stripe',
			'Zustand',
			'React Hook Form',
			'Zod',
		],
	},
	{
		title: 'FotoDS',
		description:
			'Photographer’s portfolio with an admin panel, so the owner manages the gallery without touching code.',
		image: '/projects/fotods.webp',
		github: 'https://github.com/PositivWarrior/dsphoto',
		live: 'https://fotods.no/',
		tags: [
			'React',
			'TypeScript',
			'Vite',
			'Tailwind CSS',
			'Framer Motion',
			'TanStack Query',
			'Zod',
			'Node.js',
			'Express',
			'PostgreSQL',
			'Drizzle ORM',
			'Passport.js',
		],
	},
	{
		title: 'GawlakTrans',
		description:
			'Professional transport company website (Poland-Scandinavia).',
		image: '/projects/gawlaktrans.webp',
		github: 'https://github.com/PositivWarrior/gawlaktrans',
		live: 'https://gawlaktrans.eu',
		tags: [
			'React',
			'Vite',
			'TypeScript',
			'shadcn/ui',
			'Tailwind CSS',
			'React Router DOM',
			'Firebase',
		],
	},
	{
		title: 'LukMeg',
		description:
			'A simple page for a moving/renovation company with smooth animations and email integration.',
		image: '/projects/lukmeg.webp',
		github: 'https://github.com/PositivWarrior/mlvri',
		live: 'https://mlvri.vercel.app/',
		tags: [
			'React.js',
			'Tailwind CSS',
			'Framer Motion',
			'EmailJS',
			'Heroicons',
			'Firebase',
		],
	},
	{
		title: 'MKDoc',
		description:
			'Generate professional PDF price estimations and email them to clients.',
		image: '/projects/mkdoc.webp',
		github: 'https://github.com/PositivWarrior/MKDoc',
		live: 'https://mk-doc.vercel.app/',
		tags: [
			'React',
			'Vite',
			'Tailwind CSS',
			'Firebase Storage',
			'@react-pdf/renderer',
			'EmailJS',
		],
	},
	{
		title: 'Marblogger',
		description:
			'MERN stack blog app with authentication, user management, and CRUD operations for blog posts.',
		image: '/projects/marblogger.webp',
		github: 'https://github.com/PositivWarrior/mern-blog',
		live: 'https://marblogger.onrender.com/',
		tags: [
			'React',
			'Redux',
			'Node.js',
			'Express',
			'MongoDB',
			'JWT',
			'Firebase',
			'Mongoose',
			'bcrypt.js',
		],
	},
];

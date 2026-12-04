'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
	{
		title: 'Ameri Design',
		description:
			'Company website for a custom furniture and natural stone studio (granite, marble, quartz) with 30 years of experience in the USA. Custom WordPress block theme and plugin, local SEO, blog, and a contact form with file attachments.',
		image: '/ameridesign.png',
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
		image: '/komfort-premium.png',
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
		image: '/invoiceo-hero.png',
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
		image: '/kakefiesta.png',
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
		image: '/pann-malg.png',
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
			'AI-powered resume builder to create professional resumes quickly and easily.',
		image: '/CVMentor_screen.png',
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
		description: 'Personolized photographer portfolio with admin panel',
		image: '/FotoDS_v2.png',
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
		image: '/Gtrans.png',
		github: 'https://github.com/PositivWarrior/gawlaktrans',
		live: 'gawlaktrans.eu',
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
		image: '/MLVri.png',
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
		image: '/VerdivurderingLukMeg.png',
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
		image: '/marblogger.png',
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

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.2,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: {
		opacity: 1,
		y: 0,
	},
};

export default function Projects() {
	return (
		<section id="projects" className="relative py-20 overflow-hidden">
			{/* Background gradient */}
			<div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-primary/10">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]" />
			</div>

			<div className="container relative mx-auto px-4">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="text-4xl font-bold text-gradient text-center mb-12"
				>
					Featured Projects
				</motion.h2>

				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true }}
					className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
				>
					{projects.map((project) => (
						<motion.div
							key={project.title}
							variants={itemVariants}
							className="group relative backdrop-blur-sm rounded-xl overflow-hidden
                gradient-border glass-effect hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
						>
							{/* Project Image */}
							<div className="relative h-48">
								<Image
									src={project.image}
									alt={project.title}
									fill
									sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
									className="object-cover transition-transform duration-300 group-hover:scale-105"
								/>
							</div>

							{/* Project Info */}
							<div className="p-6 space-y-4">
								<h3 className="text-xl font-semibold text-gradient">
									{project.title}
								</h3>
								<p className="text-foreground/80">
									{project.description}
								</p>

								{/* Tags */}
								<div className="flex flex-wrap gap-2">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="px-3 py-1 text-xs bg-primary/10 text-primary/90 rounded-full
                        border border-primary/20 whitespace-nowrap"
										>
											{tag}
										</span>
									))}
								</div>

								{/* Links */}
								<div className="flex gap-4 pt-4">
									{project.github && (
										<a
											href={project.github}
											target="_blank"
											rel="noopener noreferrer"
											className="text-primary/80 hover:text-primary transition-colors"
										>
											<FaGithub className="w-6 h-6" />
										</a>
									)}
									<a
										href={project.live}
										target="_blank"
										rel="noopener noreferrer"
										className="text-primary/80 hover:text-primary transition-colors"
									>
										<FaExternalLinkAlt className="w-5 h-5" />
									</a>
								</div>
							</div>
						</motion.div>
					))}
				</motion.div>
			</div>
		</section>
	);
}

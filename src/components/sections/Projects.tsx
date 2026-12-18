'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projects, type Project } from '@/data/projects';

// A card is read in a few seconds: show the core stack, count the rest.
export const MAX_VISIBLE_TAGS = 6;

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

const TAG_CLASS =
	'px-3 py-1 text-xs bg-primary/10 text-primary/90 rounded-full border border-primary/20 whitespace-nowrap';

function ProjectTags({ project }: { project: Project }) {
	const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS);
	const hiddenTags = project.tags.slice(MAX_VISIBLE_TAGS);

	return (
		<ul
			aria-label={`${project.title} technologies`}
			className="flex flex-wrap gap-2"
		>
			{visibleTags.map((tag) => (
				<li key={tag} className={TAG_CLASS}>
					{tag}
				</li>
			))}
			{hiddenTags.length > 0 && (
				<li
					className={`${TAG_CLASS} text-foreground/60`}
					title={hiddenTags.join(', ')}
				>
					+{hiddenTags.length} more
				</li>
			)}
		</ul>
	);
}

function ProjectLinks({ project }: { project: Project }) {
	return (
		<div className="flex items-center gap-4 pt-4">
			{project.github && (
				<a
					href={project.github}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`${project.title} source code on GitHub`}
					className="text-primary/80 hover:text-primary transition-colors"
				>
					<FaGithub className="w-6 h-6" />
				</a>
			)}
			<a
				href={project.live}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={`${project.title} live website`}
				className="text-primary/80 hover:text-primary transition-colors"
			>
				<FaExternalLinkAlt className="w-5 h-5" />
			</a>
			{project.liveNote && (
				<span className="text-sm text-foreground/60">
					{project.liveNote}
				</span>
			)}
		</div>
	);
}

function FeaturedProjectCard({ project }: { project: Project }) {
	return (
		<motion.article
			variants={itemVariants}
			className="group relative md:col-span-2 lg:col-span-3 grid lg:grid-cols-2 backdrop-blur-sm rounded-xl overflow-hidden
        gradient-border glass-effect hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
		>
			<div className="relative h-56 lg:h-full lg:min-h-[22rem]">
				<Image
					src={project.image}
					alt={`${project.title} project screenshot`}
					fill
					sizes="(max-width: 1024px) 100vw, 50vw"
					className="object-cover object-left-top"
				/>
			</div>

			<div className="p-6 md:p-8 space-y-4">
				<p className="text-sm uppercase tracking-wider text-foreground/60">
					Featured · AI agent
				</p>
				<h3 className="text-2xl font-semibold text-gradient">
					{project.title}
				</h3>
				<p className="text-foreground/80">{project.description}</p>

				<ul className="space-y-2 text-foreground/80 list-disc pl-5 marker:text-primary">
					{project.highlights?.map((highlight) => (
						<li key={highlight}>{highlight}</li>
					))}
				</ul>

				<ProjectTags project={project} />
				<ProjectLinks project={project} />
			</div>
		</motion.article>
	);
}

function ProjectCard({ project }: { project: Project }) {
	return (
		<motion.article
			variants={itemVariants}
			className="group relative backdrop-blur-sm rounded-xl overflow-hidden
        gradient-border glass-effect hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
		>
			<div className="relative h-48">
				<Image
					src={project.image}
					alt={`${project.title} project screenshot`}
					fill
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					className="object-cover transition-transform duration-300 group-hover:scale-105"
				/>
			</div>

			<div className="p-6 space-y-4">
				<h3 className="text-xl font-semibold text-gradient">
					{project.title}
				</h3>
				<p className="text-foreground/80">{project.description}</p>

				<ProjectTags project={project} />
				<ProjectLinks project={project} />
			</div>
		</motion.article>
	);
}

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
					{projects.map((project) =>
						project.highlights?.length ? (
							<FeaturedProjectCard
								key={project.title}
								project={project}
							/>
						) : (
							<ProjectCard key={project.title} project={project} />
						),
					)}
				</motion.div>
			</div>
		</section>
	);
}

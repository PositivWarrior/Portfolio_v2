'use client';

import { motion } from 'framer-motion';
import { caseStudies } from '@/data/caseStudies';

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.15,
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

const STEPS = [
	{ key: 'problem', label: 'Problem' },
	{ key: 'solution', label: 'What I did' },
	{ key: 'result', label: 'Result' },
] as const;

export default function CaseStudies() {
	return (
		<section id="client-work" className="relative py-20 bg-black">
			<div className="container mx-auto px-4">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="text-4xl font-bold text-gradient text-center mb-4"
				>
					Client Work
				</motion.h2>
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ delay: 0.1 }}
					className="text-lg text-foreground/70 text-center max-w-2xl mx-auto mb-12"
				>
					AI automations and fixes delivered for businesses. Client
					names stay confidential, the numbers are measured.
				</motion.p>

				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true }}
					className="grid md:grid-cols-2 gap-8"
				>
					{caseStudies.map((study) => (
						<motion.article
							key={study.id}
							variants={itemVariants}
							className="flex flex-col rounded-xl p-6 md:p-8 gradient-border glass-effect"
						>
							<p className="text-sm uppercase tracking-wider text-foreground/60">
								{study.client}
							</p>
							<h3 className="mt-2 text-2xl font-semibold text-gradient">
								{study.title}
							</h3>

							<div className="mt-6 flex items-baseline gap-4 border-y border-primary/20 py-4">
								<span className="text-4xl md:text-5xl font-bold text-primary whitespace-nowrap">
									{study.metric}
								</span>
								<span className="text-foreground/80">
									{study.metricLabel}
								</span>
							</div>

							<dl className="mt-6 space-y-4 flex-1">
								{STEPS.map((step) => (
									<div key={step.key}>
										<dt className="text-sm font-semibold uppercase tracking-wider text-primary/90">
											{step.label}
										</dt>
										<dd className="mt-1 text-foreground/80">
											{study[step.key]}
										</dd>
									</div>
								))}
							</dl>

							<ul
								aria-label={`${study.title} technologies`}
								className="mt-6 flex flex-wrap gap-2"
							>
								{study.tags.map((tag) => (
									<li
										key={tag}
										className="px-3 py-1 text-xs bg-primary/10 text-primary/90 rounded-full border border-primary/20 whitespace-nowrap"
									>
										{tag}
									</li>
								))}
							</ul>
						</motion.article>
					))}
				</motion.div>
			</div>
		</section>
	);
}

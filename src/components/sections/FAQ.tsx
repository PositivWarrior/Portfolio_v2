'use client';

import { motion } from 'framer-motion';
import { faqItems } from '@/data/faq';

export default function FAQ() {
	return (
		<section id="faq" className="py-20 bg-black">
			<div className="container mx-auto px-4">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="text-4xl font-bold text-gradient text-center mb-12"
				>
					Frequently Asked Questions
				</motion.h2>

				<div className="max-w-4xl mx-auto space-y-6">
					{faqItems.map((item) => (
						<motion.div
							key={item.question}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							className="p-6 rounded-xl bg-black/30 backdrop-blur-sm border border-primary/10 hover:border-primary/20 transition-colors"
						>
							<h3 className="text-xl font-semibold text-primary mb-3">
								{item.question}
							</h3>
							<p className="text-foreground/80">{item.answer}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}

import React from 'react';
import { render, screen } from '@testing-library/react';
import FAQ from '@/components/sections/FAQ';
import { faqItems } from '@/data/faq';

describe('FAQ section', () => {
	it('renders the FAQ heading and every question with its answer', () => {
		render(<FAQ />);

		expect(
			screen.getByRole('heading', { name: 'Frequently Asked Questions' }),
		).toBeInTheDocument();

		faqItems.forEach((item) => {
			expect(
				screen.getByRole('heading', { name: item.question }),
			).toBeInTheDocument();
			expect(screen.getByText(item.answer)).toBeInTheDocument();
		});
	});

	it('keeps answers short and self-contained (40-60 words)', () => {
		faqItems.forEach((item) => {
			const words = item.answer.trim().split(/\s+/).length;
			expect(words).toBeGreaterThanOrEqual(40);
			expect(words).toBeLessThanOrEqual(60);
		});
	});
});

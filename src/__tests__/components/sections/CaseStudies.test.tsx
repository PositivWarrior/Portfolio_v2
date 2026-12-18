import React from 'react';
import { render, screen, within } from '@testing-library/react';
import CaseStudies from '@/components/sections/CaseStudies';
import { caseStudies } from '@/data/caseStudies';

describe('CaseStudies section', () => {
	it('renders the heading and the confidentiality note', () => {
		render(<CaseStudies />);

		expect(
			screen.getByRole('heading', { name: 'Client Work' }),
		).toBeInTheDocument();
		expect(
			screen.getByText(/client names stay confidential/i),
		).toBeInTheDocument();
	});

	it('renders every case study with its metric, problem, solution and result', () => {
		render(<CaseStudies />);

		caseStudies.forEach((study) => {
			const card = screen
				.getByRole('heading', { name: study.title })
				.closest('article') as HTMLElement;

			expect(card).not.toBeNull();
			expect(within(card).getByText(study.metric)).toBeInTheDocument();
			expect(within(card).getByText(study.metricLabel)).toBeInTheDocument();
			expect(within(card).getByText(study.problem)).toBeInTheDocument();
			expect(within(card).getByText(study.solution)).toBeInTheDocument();
			expect(within(card).getByText(study.result)).toBeInTheDocument();
		});
	});

	it('is the anchor target of the navigation link', () => {
		const { container } = render(<CaseStudies />);
		expect(container.querySelector('section#client-work')).not.toBeNull();
	});
});

describe('case study data', () => {
	it('has unique ids and a headline metric for each study', () => {
		const ids = caseStudies.map((study) => study.id);
		expect(new Set(ids).size).toBe(ids.length);

		caseStudies.forEach((study) => {
			expect(study.metric.trim()).not.toBe('');
			expect(study.metricLabel.trim()).not.toBe('');
			expect(study.tags.length).toBeGreaterThan(0);
		});
	});

	it('describes the client by industry only', () => {
		caseStudies.forEach((study) => {
			// An industry label is a few lowercase-ish words, never a URL or a brand domain.
			expect(study.client).not.toMatch(/https?:|www\.|\.(pl|eu|com|no)\b/i);
		});
	});
});

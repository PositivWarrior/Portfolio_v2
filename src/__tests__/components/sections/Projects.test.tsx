import React from 'react';
import { render, screen, within } from '@testing-library/react';
import Projects, { MAX_VISIBLE_TAGS } from '@/components/sections/Projects';
import { projects } from '@/data/projects';

// Mock next/image
jest.mock('next/image', () => ({
	__esModule: true,
	default: ({ fill, priority, ...props }: any) => <img {...props} />,
}));

describe('Projects Component', () => {
	it('renders the section heading', () => {
		render(<Projects />);
		expect(screen.getByText('Featured Projects')).toBeInTheDocument();
	});

	it('renders every project with its description', () => {
		render(<Projects />);

		projects.forEach((project) => {
			expect(
				screen.getByRole('heading', { name: project.title }),
			).toBeInTheDocument();
			expect(screen.getByText(project.description)).toBeInTheDocument();
		});
	});

	it('leads with the recruitment agent and its proof points', () => {
		render(<Projects />);

		expect(projects[0].title).toBe('Recruitment Agent');
		expect(projects[0].highlights?.length).toBeGreaterThan(0);

		const card = screen
			.getByRole('heading', { name: 'Recruitment Agent' })
			.closest('article') as HTMLElement;

		projects[0].highlights?.forEach((highlight) => {
			expect(within(card).getByText(highlight)).toBeInTheDocument();
		});
		expect(
			within(card).getByRole('link', {
				name: 'Recruitment Agent live website',
			}),
		).toHaveAttribute('href', 'https://agent.kacpermargol.eu');
	});

	it('shows at most a few tags per card and counts the rest', () => {
		render(<Projects />);

		projects.forEach((project) => {
			const card = screen
				.getByRole('heading', { name: project.title })
				.closest('article') as HTMLElement;
			const tagList = within(card).getByRole('list', {
				name: `${project.title} technologies`,
			});
			const hidden = project.tags.length - MAX_VISIBLE_TAGS;

			expect(within(tagList).getAllByRole('listitem')).toHaveLength(
				Math.min(project.tags.length, MAX_VISIBLE_TAGS) +
					(hidden > 0 ? 1 : 0),
			);
			if (hidden > 0) {
				expect(
					within(tagList).getByText(`+${hidden} more`),
				).toBeInTheDocument();
			}
		});
	});

	it('renders a live link for every project and a GitHub link where there is one', () => {
		render(<Projects />);

		projects.forEach((project) => {
			expect(
				screen.getByRole('link', {
					name: `${project.title} live website`,
				}),
			).toHaveAttribute('href', project.live);

			if (project.github) {
				expect(
					screen.getByRole('link', {
						name: `${project.title} source code on GitHub`,
					}),
				).toHaveAttribute('href', project.github);
			}
		});
	});
});

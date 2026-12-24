import React from 'react';
import { render } from '@testing-library/react';
import JsonLd, { structuredData } from '@/components/seo/JsonLd';
import { faqItems } from '@/data/faq';
import { projects } from '@/data/projects';
import { SITE_URL } from '@/lib/site';

type GraphNode = { '@type': string; [key: string]: unknown };

const findNode = (type: string) =>
	(structuredData['@graph'] as GraphNode[]).find(
		(node) => node['@type'] === type,
	);

describe('JSON-LD structured data', () => {
	it('renders a single valid JSON-LD script', () => {
		const { container } = render(<JsonLd />);
		const scripts = container.querySelectorAll(
			'script[type="application/ld+json"]',
		);

		expect(scripts).toHaveLength(1);
		expect(() => JSON.parse(scripts[0].innerHTML)).not.toThrow();
	});

	it('describes the person, website and profile page', () => {
		expect(findNode('Person')).toMatchObject({
			name: 'Kacper Margol',
			url: `${SITE_URL}/`,
		});
		expect(findNode('WebSite')).toBeDefined();
		expect(findNode('ProfilePage')).toMatchObject({
			mainEntity: { '@id': `${SITE_URL}/#person` },
		});
	});

	it('gives the profile page a full ISO 8601 date with a timezone', () => {
		// Search Console rejects a bare date (YYYY-MM-DD) on ProfilePage.
		expect(findNode('ProfilePage')?.dateModified).toMatch(
			/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/,
		);
	});

	it('presents the person as an AI automation and full-stack developer', () => {
		const person = findNode('Person') as unknown as {
			jobTitle: string;
			knowsAbout: string[];
		};

		expect(person.jobTitle).toBe('AI Automation & Full-Stack Developer');
		expect(person.knowsAbout).toEqual(
			expect.arrayContaining(['AI Automation', 'n8n', 'AI Voice Agents']),
		);
	});

	it('links only to profiles that are linked on the site', () => {
		expect(findNode('Person')?.sameAs).toEqual([
			'https://github.com/PositivWarrior',
			'https://www.linkedin.com/in/kacper-margol-545493195/',
		]);
	});

	it('mirrors the visible FAQ and project list', () => {
		const faq = findNode('FAQPage') as unknown as { mainEntity: unknown[] };
		expect(faq.mainEntity).toHaveLength(faqItems.length);

		const page = findNode('ProfilePage') as unknown as {
			hasPart: { itemListElement: unknown[] };
		};
		expect(page.hasPart.itemListElement).toHaveLength(projects.length);
	});
});

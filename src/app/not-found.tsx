import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
	title: 'Page not found',
	robots: { index: false, follow: true },
};

export default function NotFound() {
	return (
		<main className="min-h-screen bg-black flex flex-col items-center justify-center gap-6 px-4 text-center">
			<h1 className="text-4xl font-bold text-gradient">Page not found</h1>
			<p className="text-foreground/80">
				The page you are looking for does not exist.
			</p>
			<Link
				href="/"
				className="px-8 py-3 text-lg font-semibold gradient-border glass-effect"
			>
				Back to Kacper Margol&apos;s portfolio
			</Link>
		</main>
	);
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { OFFER_URL } from '@/lib/site';

const navItems = [
	{ href: '#about', label: 'About' },
	{ href: '#client-work', label: 'Client Work' },
	{ href: '#projects', label: 'Projects' },
	{ href: '#testimonials', label: 'Testimonials' },
	{ href: '#faq', label: 'FAQ' },
	{ href: '#contact', label: 'Contact' },
	{ href: OFFER_URL, label: 'Services' },
];

export default function Navigation() {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50);
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<motion.header
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				isScrolled ? 'glass-effect py-4' : 'py-6'
			}`}
			initial={{ y: -100 }}
			animate={{ y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<nav className="container mx-auto px-4">
				<div className="flex items-center justify-between">
					{/* Logo */}
					<Link
						href="#"
						className="text-2xl font-bold text-gradient hover:opacity-80 transition-opacity"
					>
						Portfolio
					</Link>

					{/* Desktop Navigation */}
					<ul className="hidden md:flex items-center space-x-8">
						{navItems.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									className="text-foreground/70 hover:text-foreground transition-colors relative group"
								>
									{item.label}
									<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
								</Link>
							</li>
						))}
					</ul>

					{/* Mobile Menu Button */}
					<button
						onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
						className="md:hidden text-foreground hover:text-primary transition-colors relative z-50"
						aria-label="Toggle menu"
					>
						<div className="w-6 h-5 flex flex-col justify-between">
							<span
								className={`w-full h-0.5 bg-current transform transition-all duration-300 ${
									isMobileMenuOpen
										? 'rotate-45 translate-y-2'
										: ''
								}`}
							/>
							<span
								className={`w-full h-0.5 bg-current transition-all duration-300 ${
									isMobileMenuOpen ? 'opacity-0' : ''
								}`}
							/>
							<span
								className={`w-full h-0.5 bg-current transform transition-all duration-300 ${
									isMobileMenuOpen
										? '-rotate-45 -translate-y-2'
										: ''
								}`}
							/>
						</div>
					</button>

					{/* Mobile Menu */}
					<motion.div
						className={`fixed inset-0 bg-transparent md:hidden ${
							isMobileMenuOpen ? 'block' : 'hidden'
						}`}
						initial={{ opacity: 0 }}
						animate={{ opacity: isMobileMenuOpen ? 1 : 0 }}
						transition={{ duration: 0.3 }}
					>
						<div className="flex items-center justify-center h-full">
							<div className="absolute top-full left-0 right-0 bg-black/60 backdrop-blur-md max-h-[80vh] overflow-y-auto">
								<ul className="space-y-8 text-center py-6">
									{navItems.map((item) => (
										<motion.li
											key={item.href}
											initial={{ opacity: 0, y: 20 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ duration: 0.3 }}
										>
											<Link
												href={item.href}
												onClick={() =>
													setIsMobileMenuOpen(false)
												}
												className="text-2xl font-semibold text-foreground/90 hover:text-primary transition-colors"
											>
												{item.label}
											</Link>
										</motion.li>
									))}
								</ul>
							</div>
						</div>
					</motion.div>
				</div>
			</nav>
		</motion.header>
	);
}

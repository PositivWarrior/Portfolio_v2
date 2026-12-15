import type { Metadata } from 'next';
import { Inter, Eagle_Lake } from 'next/font/google';
import '../styles/globals.css';
import WarmUpService from '@/components/utils/WarmUpService';
import PrivacySystem from '@/components/privacy/PrivacySystem';
import JsonLd from '@/components/seo/JsonLd';
import {
	OG_IMAGE,
	PERSON_NAME,
	SITE_DESCRIPTION,
	SITE_NAME,
	SITE_TITLE,
	SITE_URL,
} from '@/lib/site';

const googleSiteVerification =
	process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

const eagleLake = Eagle_Lake({
	subsets: ['latin'],
	weight: '400',
	display: 'swap',
	variable: '--font-eagle-lake',
});

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: SITE_TITLE,
		template: `%s | ${PERSON_NAME}`,
	},
	description: SITE_DESCRIPTION,
	authors: [{ name: PERSON_NAME, url: SITE_URL }],
	creator: PERSON_NAME,
	publisher: PERSON_NAME,
	alternates: {
		canonical: '/',
	},
	openGraph: {
		type: 'profile',
		locale: 'en_US',
		url: '/',
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		siteName: SITE_NAME,
		firstName: 'Kacper',
		lastName: 'Margol',
		images: [OG_IMAGE],
	},
	twitter: {
		card: 'summary_large_image',
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		images: [OG_IMAGE.url],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-image-preview': 'large',
			'max-snippet': -1,
			'max-video-preview': -1,
		},
	},
	...(googleSiteVerification
		? { verification: { google: googleSiteVerification } }
		: {}),
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className={`scroll-smooth ${eagleLake.variable}`}>
			<body className={`${inter.className}`}>
				<JsonLd />
				<PrivacySystem>
					<WarmUpService />
					{children}
				</PrivacySystem>
			</body>
		</html>
	);
}

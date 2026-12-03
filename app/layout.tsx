import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.grandstrategy.llc'),
  title: 'AI Workforce Readiness & Transformation | Grand Strategy Consulting',
  description: 'Assess AI readiness, build practical skills, redesign workflows and sustain responsible, human-centered AI adoption with Grand Strategy Consulting.',
  alternates: { canonical: '/' },
  applicationName: 'Grand Strategy Consulting',
  authors: [{ name: 'Grand Strategy Consulting LLC', url: 'https://www.grandstrategy.llc' }],
  creator: 'Grand Strategy Consulting LLC',
  publisher: 'Grand Strategy Consulting LLC',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    title: 'AI Access Is Not AI Readiness | Grand Strategy Consulting',
    description: 'Build a workforce that can use AI well and lead the change around it.',
    url: '/',
    siteName: 'Grand Strategy Consulting',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'AI access is not AI readiness' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Access Is Not AI Readiness | Grand Strategy Consulting',
    description: 'Build a workforce that can use AI well and lead the change around it.',
    images: ['/og.png'],
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.grandstrategy.llc/#organization',
      name: 'Grand Strategy Consulting LLC',
      url: 'https://www.grandstrategy.llc/',
      logo: 'https://www.grandstrategy.llc/grand-strategy-logo.png',
      email: 'hello@grandstrategy.llc',
      description: 'Human-centered AI workforce readiness, practical skills, emotional intelligence, workflow redesign and organizational change support.',
      founder: { '@type': 'Person', name: 'Charles R. Collins Jnr' },
      knowsAbout: [
        'AI workforce readiness',
        'Microsoft Copilot training',
        'AI workflow redesign',
        'Emotional intelligence',
        'Organizational change',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.grandstrategy.llc/#website',
      url: 'https://www.grandstrategy.llc/',
      name: 'Grand Strategy Consulting',
      publisher: { '@id': 'https://www.grandstrategy.llc/#organization' },
      inLanguage: 'en-US',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        {children}
      </body>
    </html>
  );
}

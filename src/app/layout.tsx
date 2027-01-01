import type { Metadata, Viewport } from 'next';
import { Poppins, Sora } from 'next/font/google';
import Footer from '../components/Shared/Footer';
import Navbar from '../components/Shared/Navbar';
import ThemeProvider from '../components/Shared/ThemeProvider';
import { SITE } from '../lib/site';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '900'],
  variable: '--font-poppins',
});

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sora',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: `${SITE.name} Portfolio`,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
  openGraph: {
    type: 'profile',
    firstName: 'Sultanat',
    lastName: 'Bashir',
    title: SITE.title,
    description: SITE.description,
    url: '/',
    siteName: `${SITE.name} Portfolio`,
    locale: SITE.locale,
  },
  twitter: {
    card: 'summary_large_image',
    site: SITE.twitterHandle,
    creator: SITE.twitterHandle,
    title: SITE.title,
    description: SITE.description,
  },
  // Paste the code from Google Search Console here after verifying the domain.
  // verification: { google: 'xxxxxxxx' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
    { media: '(prefers-color-scheme: dark)', color: '#0F0F0F' },
  ],
  colorScheme: 'light dark',
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: SITE.name,
      alternateName: SITE.shortName,
      url: SITE.url,
      image: `${SITE.url}/icons/avatar.svg`,
      jobTitle: SITE.role,
      description: SITE.description,
      address: { '@type': 'PostalAddress', addressCountry: SITE.location },
      knowsAbout: [...SITE.skills],
      email: `mailto:${SITE.email}`,
      sameAs: Object.values(SITE.socials),
      worksFor: { '@type': 'Organization', name: 'HerDeen', url: 'https://her-deen.vercel.app/' },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: `${SITE.name} Portfolio`,
      inLanguage: 'en',
      publisher: { '@id': `${SITE.url}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${sora.variable} scroll-smooth`} suppressHydrationWarning>
      <body className={`${poppins.className} text-zinc-900 dark:text-white antialiased selection:bg-[#9A91E9] selection:text-white transition-colors duration-300 bg-[#FAFAFA] dark:bg-[#0F0F0F]`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="py-24 min-h-screen bg-[#FAFAFA] dark:bg-[#0F0F0F]">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
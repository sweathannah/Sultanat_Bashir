import type { Metadata } from 'next';

const description = 'Learn about Sultanat Bashir, a Frontend Developer and founder of HerDeen: background, values and current work.';

export const metadata: Metadata = {
  title: 'About',
  description,
  alternates: { canonical: '/about' },
  openGraph: { title: 'About | Sultanat Bashir', description, url: '/about' },
};

export default function AboutPage() {
  return <div className="py-20 text-center">About Page</div>;
}
import type { Metadata } from 'next';

const description = 'Get in touch with Sultanat Bashir about frontend developer roles, freelance work and collaborations.';

export const metadata: Metadata = {
  title: 'Contact',
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact | Sultanat Bashir', description, url: '/contact' },
};

export default function ContactPage() {
  return <div className="py-20 text-center">Contact Page</div>;
}
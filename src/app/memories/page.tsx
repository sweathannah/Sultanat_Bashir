import type { Metadata } from 'next';

const description = "Moments from hackathons, tech communities and events along Sultanat Bashir's developer journey.";

export const metadata: Metadata = {
  title: 'Memories',
  description,
  alternates: { canonical: '/memories' },
  openGraph: { title: 'Memories | Sultanat Bashir', description, url: '/memories' },
};

export default function MemoriesPage() {
  return <div className="py-20 text-center">Memories Page</div>;
}
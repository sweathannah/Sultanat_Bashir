import type { Metadata } from 'next';

const description = 'Selected frontend projects by Sultanat Bashir, built with React, Next.js, TypeScript and Tailwind CSS.';

export const metadata: Metadata = {
  title: 'Projects',
  description,
  alternates: { canonical: '/projects' },
  openGraph: { title: 'Projects | Sultanat Bashir', description, url: '/projects' },
};

export default function ProjectsPage() {
  return <div className="py-20 text-center">Projects Page</div>;
}
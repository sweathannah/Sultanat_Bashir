

export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sultanat-bashir.vercel.app').replace(/\/$/, ''),
  name: 'Sultanat Bashir',
  shortName: 'Sultanat',
  role: 'Frontend Developer',
  title: 'Sultanat Bashir | Frontend Developer',
  description:
    'Sultanat Bashir is a Frontend Developer and founder of HerDeen, building fast, accessible and beautiful web experiences with React, Next.js, TypeScript and Tailwind CSS.',
  location: 'Nigeria',
  locale: 'en_US',
  keywords: [
    'Sultanat Bashir',
    'Sultanat',
    'Frontend Developer',
    'Front-end Developer Nigeria',
    'React Developer',
    'Next.js Developer',
    'TypeScript Developer',
    'Tailwind CSS',
    'Web Developer Portfolio',
    'HerDeen',
    'Hire Frontend Developer',
  ],
  email: 'sultanatmbashir@gmail.com',
  whatsapp: 'https://wa.me/2349092919117',
  twitterHandle: '@Devsultanat',
  // Public profiles: also used as `sameAs` in the structured data so Google links them to you.
  socials: {
    linkedin: 'https://www.linkedin.com/in/sultanat-bashir-018314328',
    github: 'https://github.com/sweathannah',
    x: 'https://x.com/Devsultanat',
    instagram: 'https://www.instagram.com/sult.anatbashir',
    medium: 'https://medium.com/@sultanatmbashir',
    hashnode: 'https://bintbashircoder.hashnode.dev',
  },
  skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Figma', 'Git'],
} as const;

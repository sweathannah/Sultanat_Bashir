export interface StackTool {
  id: string;
  name: string;
  icon: string;
}

export interface StackCategory {
  id: string;
  title: string;
  defaultActiveId: string;
  tools: StackTool[];
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    defaultActiveId: 'html',
    tools: [
      { id: 'html', name: 'HTML5', icon: '/images/stacks/html.svg' },
      { id: 'css', name: 'CSS3', icon: '/images/stacks/css.svg' },
      { id: 'javascript', name: 'JavaScript', icon: '/images/stacks/js.svg' },
      { id: 'react', name: 'React', icon: '/images/stacks/react.svg' },
      { id: 'typescript', name: 'TypeScript', icon: '/images/stacks/typescript.svg' },
      { id: 'nextjs', name: 'Next.js', icon: '/images/stacks/nextjs.svg' },
    ],
  },
  {
    id: 'styling-design',
    title: 'Styling & Design',
    defaultActiveId: 'figma',
    tools: [
      { id: 'tailwindcss', name: 'Tailwind CSS', icon: '/images/stacks/tailwindcss.svg' },
      { id: 'figma', name: 'Figma', icon: '/images/stacks/figma.svg' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    defaultActiveId: 'git',
    tools: [
      { id: 'git', name: 'Git', icon: '/images/stacks/git.svg' },
      { id: 'github', name: 'GitHub', icon: '/images/stacks/github.svg' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend (Learning)',
    defaultActiveId: 'django',
    tools: [
      { id: 'python', name: 'Python', icon: '/images/stacks/python.svg' },
      { id: 'django', name: 'Django', icon: '/images/stacks/django.svg' },
    ],
  },
];
export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  href: string;
  image: string; 
  video?: string; // Optional
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'foodbridge',
    title: 'FoodBridge',
    year: '2026',
    href: 'https://food-bridge-amber.vercel.app',
    image: '/images/food-bridge.png',
    featured: true,
  },
  {
    id: 'one-growth',
    title: 'One Growth',
    year: '2026',
    href: 'https://www.one-growth.com/', 
    image: '/images/one-growth.png',
    featured: true,
  },
];
export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar?: string; // Optional, e.g. '/images/testimonials/baskey.jpeg'
}

// TODO: replace these placeholders with real feedback.
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote: "A few years ago, I wasn't trying to become a developer. I just wanted to learn something useful.",
    name: 'Baskey Koer',
    role: 'Product Designer',
  },
  {
    id: 't2',
    quote: 'Sultanat turned our Figma files into a pixel-perfect, responsive site and kept us updated every step of the way.',
    name: 'Jane Doe',
    role: 'Founder, Startup',
  },
  {
    id: 't3',
    quote: 'Reliable, detail-oriented and fast. Every idea we shared came to life on the web exactly the way we imagined it.',
    name: 'John Doe',
    role: 'Engineering Lead',
  },
  {
    id: 't4',
    quote: 'Great communicator and a genuine team player. Our hackathon project came together thanks to that frontend work.',
    name: 'Alex Smith',
    role: 'Teammate',
  },
];

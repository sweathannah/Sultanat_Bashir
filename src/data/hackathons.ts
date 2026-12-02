export interface HackathonItem {
  id: string;
  title: string;
  badge?: string;
  description: string;
  actionLabel: string;
  href: string;
  isExternal?: boolean;
  liveUrl?: string;
}

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'build-for-business',
    title: 'Build for Business Hackathon',
    badge: 'First Hackathon',
    description:
      'Built a business website for Mopelola Cakes, a cake and events brand, marking my first hackathon build.',
    actionLabel: 'View Project',
    href: '/projects#mopelola-cakes',
    liveUrl: 'https://sweathannah.github.io/Mopelola-cake-website/',
  },
  {
    id: 'hult-prize-unilorin',
    title: 'Hult Prize OnCampus Challenge – University of Ilorin',
    badge: 'Top 4',
    description:
      'Pitched Harweree, a breast cancer awareness and early detection solution, advancing to the Top 4.',
    actionLabel: 'View LinkedIn Post',
    href: 'https://www.linkedin.com/posts/sultanat-bashir-018314328_hultprize-breastcancerawareness-harwaree-activity-7298104563910221824-43BL',
    isExternal: true,
  },
  {
    id: 'technest-2025',
    title: 'Technest Hackathon 2025',
    badge: '1st Runner-Up',
    description:
      'Led a team to pitch RxReminder, a medication adherence application, emerging as 1st runner-up.',
    actionLabel: 'View LinkedIn Post',
    href: 'https://www.linkedin.com/posts/sultanat-bashir-018314328_technesthackathon-activity-7330959696142442498-IF2H',
    isExternal: true,
  },
  {
    id: 'tic-1',
    title: 'TIC 1.0',
    description:
      'Pitched Sentinel, a campus safety solution using location-based alerts to help students report and respond to campus threats.',
    actionLabel: 'View LinkedIn Post',
    href: 'https://www.linkedin.com/posts/sultanat-bashir-018314328_technesthackathon-activity-7330959696142442498-IF2H',
    isExternal: true,
  },
  {
    id: 'muslimah-tech-summit',
    title: 'Muslimah Tech Summit Pitch-a-thon',
    badge: '1st Runner-Up',
    description:
      'Built HerDeen, an Islamic-centered productivity tool for Muslim women, finishing as 1st runner-up.',
    actionLabel: 'View Project',
    href: '/projects#herdeen',
    liveUrl: 'https://her-deen.vercel.app/',
  },
  {
    id: 'blockdag-hackathon',
    title: 'BlockDAG Network Hackathon',
    description:
      'Collaborated on a decentralized Web3 solution under rapid sprint constraints and shared key engineering takeaways.',
    actionLabel: 'View LinkedIn Post',
    href: 'https://www.linkedin.com/posts/sultanat-bashir-018314328_hackathonexperience-blockchaintechnology-ugcPost-7385435729658781696-1LUp/',
    isExternal: true,
  },
  {
    id: 'camp-network',
    title: 'Camp Network Hackathon',
    badge: 'Top 5',
    description:
      'Built Lanfriq during the Camp Network Hackathon, placing in the Top 5.',
    actionLabel: 'View Project',
    href: '/projects#lanfriq',
    liveUrl: 'https://lanfriq6.vercel.app/',
  },
  {
    id: 'tic-2-foodbridge',
    title: 'TIC 2.0 – FoodBridge',
    badge: 'Top 5',
    description:
      'Built FoodBridge to connect surplus food with communities and buyers, finishing in the Top 5.',
    actionLabel: 'View Project',
    href: '/projects#foodbridge',
    liveUrl: 'https://food-bridge-amber.vercel.app/',
  },
  {
    id: 'lasu-mega-hackathon',
    title: 'LASU Mega Hackathon',
    badge: '1st Runner-Up',
    description:
      'Pitched HerDeen, an Islamic-centered productivity tool for Muslim women, finishing as 1st runner-up.',
    actionLabel: 'View Project',
    href: '/projects#herdeen',
    liveUrl: 'https://her-deen.vercel.app/',
  },
  {
    id: 'stripe-pitchathon',
    title: 'Stripe Pitchathon',
    badge: '1st Runner-Up',
    description:
      'Pitched FoodBridge, a platform tackling food distribution and surplus reduction, emerging as 1st runner-up.',
    actionLabel: 'View Project',
    href: '/projects#foodbridge',
    liveUrl: 'https://food-bridge-amber.vercel.app/',
  },
];
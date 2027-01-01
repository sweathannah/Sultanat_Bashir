import Hero from '@/src/components/home/Hero';
import Experiences from '@/src/components/home/Experience';
import FeaturedProjects from '@/src/components/home/FeaturedProjects';
import HackathonCard from '@/src/components/home/Hackathons';
import Stacks from '../components/home/Stacks';
import Testimonials from '@/src/components/home/Testimonials';

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#FAFAFA] dark:bg-[#0F0F0F]">
      <Hero />
      <Experiences />
      <FeaturedProjects/>
      <HackathonCard/>
      <Stacks/>
      <Testimonials/>
    </div>
  );
}
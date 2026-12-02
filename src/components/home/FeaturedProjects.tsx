'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/src/data/projects';

export default function FeaturedProjects() {
  const featuredProjects = PROJECTS.filter((project) => project.featured);

  return (
    <section className="w-full py-14 sm:py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section Heading*/}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-baseline justify-center gap-2.5 mb-10 text-center"
        >
          <h2 className="text-[2rem] font-normal tracking-tight text-[#000000] dark:text-[#FFFFFF]">
            Some of my works <span className="text-[#000000] dark:text-[#FFFFFF]">/</span>
          </h2>
          <Link
            href="/projects"
            className="text-sm sm:text-base font-normal text-[#9A91E9] hover:underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            See all
          </Link>
        </motion.div>

        {/* 2-Column Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={project.href}
                className="group relative block w-full aspect-square rounded-4xl overflow-hidden bg-zinc-200 dark:bg-zinc-900 border border-black/[0.05] dark:border-white/[0.07] shadow-sm hover:shadow-xl transition-shadow duration-500"
              >
                {/* Animated Project Hero Screenshot (or Optional Video Loop) */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  {project.video ? (
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 450px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108 group-hover:-translate-y-1"
                    />
                  )}
                </div>

                {/* Subtle Bottom Gradient for Depth */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/20 opacity-60 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                />

                {/* Top Floating Pill Header Bar */}
                <div className="relative z-10 p-2.5">
                  <div className="flex items-center justify-between p-6 rounded-[1.375rem] bg-[#FFFFFF] dark:bg-[#181818] backdrop-blur-md border border-black/[0.04] dark:border-white/[0.06] shadow-sm transition-transform duration-300 group-hover:translate-y-0.5">
                    <h3 className="text-[0.94rem] font-medium text-[#000000] dark:text-white tracking-tight">
                      {project.title}
                    </h3>

                    <div className="flex items-center gap-2.5">
                      <span className="text-sm text-[#000000B2] dark:text-[#FFFFFFB2]">
                        {project.year}
                      </span>

                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#181818] text-white dark:bg-white dark:text-[#181818] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                        <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { STACK_CATEGORIES, StackCategory } from '@/src/data/stacks';

interface StackDockProps {
  category: StackCategory;
  categoryIndex: number;
}

function StackDock({ category, categoryIndex }: StackDockProps) {
  const [activeId, setActiveId] = useState<string>(category.defaultActiveId);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const currentIndicatorId = hoveredId ?? activeId;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.55,
        delay: categoryIndex * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col items-center"
    >
      {/* Category Label */}
      <h3 className="text-[1rem] sm:text-[1.1rem] font-normal text-[#181818] dark:text-[#FFFFFF] mb-4 tracking-tight">
        {category.title}
      </h3>

      {/* Floating Dock Pill */}
      <div className="relative inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 px-3 sm:px-3.5 py-2.5 sm:py-3 rounded-2xl bg-white dark:bg-[#181818] border border-black/[0.04] dark:border-white/[0.08] shadow-[0_8px_28px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-colors duration-300">
        {category.tools.map((tool) => {
          const isHovered = hoveredId === tool.id;
          const isSelected = currentIndicatorId === tool.id;

          return (
            <div
              key={tool.id}
              className="relative flex flex-col items-center"
              onMouseEnter={() => setHoveredId(tool.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setActiveId(tool.id)}
            >
              {/* Floating Tooltip */}
              <AnimatePresence>
                {isHovered && (
                  <motion.span
                    initial={{ opacity: 0, y: 6, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.9 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="pointer-events-none absolute -top-9 z-20 whitespace-nowrap rounded-lg bg-[#181818] dark:bg-white px-2.5 py-1 text-[11px] font-medium text-white dark:text-[#181818] shadow-md"
                  >
                    {tool.name}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Icon Badge */}
              <motion.button
                type="button"
                aria-label={tool.name}
                whileHover={{ y: -5, scale: 1.12 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden cursor-pointer focus:outline-none"
              >
                <Image
                  src={tool.icon}
                  alt={tool.name}
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </motion.button>

              {/* Sliding Dock Indicator Dot */}
              {isSelected && (
                <motion.span
                  layoutId={`dock-indicator-${category.id}`}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                  className="absolute -bottom-2.5 sm:-bottom-3 w-2.5 h-1 rounded-t-full bg-[#181818] dark:bg-white"
                />
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function Stacks() {
  return (
    <section className="w-full py-20 sm:py-28 px-6">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-[2rem] sm:text-[2.25rem] font-normal tracking-tight text-[#000000] dark:text-[#FFFFFF]">
            Stacks
          </h2>
          <p className="text-sm sm:text-[0.95rem] leading-[1.6] text-[#000000B2] dark:text-[#A1A1AA] max-w-xs sm:max-w-md mx-auto mt-2">
            The tools and technologies I use to bring ideas to life on the web.
          </p>
        </motion.div>

        {/* Vertical Stack Categories */}
        <div className="flex flex-col items-center gap-10 sm:gap-12 w-full">
          {STACK_CATEGORIES.map((category, index) => (
            <StackDock
              key={category.id}
              category={category}
              categoryIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HACKATHONS, HackathonItem } from '@/src/data/hackathons';

interface HackathonCardProps {
  item: HackathonItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

function HackathonCard({ item, index, isOpen, onToggle }: HackathonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: (index % 2) * 0.1 + Math.floor(index / 2) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      className={`group w-full rounded-2xl border transition-all duration-300 cursor-pointer select-none px-5 sm:px-6 py-4 sm:py-5 ${
        isOpen
          ? 'border-zinc-300 dark:border-white/20 bg-zinc-50/70 dark:bg-white/[0.03] shadow-xs'
          : 'border-[#00000012] dark:border-[#FFFFFF14] bg-transparent hover:border-zinc-300 dark:hover:border-white/20 hover:bg-zinc-50/40 dark:hover:bg-white/[0.015]'
      }`}
    >
      {/* Top Row: Hackathon Title & Circular Down Arrow */}
      <div className="flex items-center justify-between gap-4 min-h-[2.25rem]">
        <h3 className="text-[0.95rem] sm:text-[1rem] font-normal text-[#181818] dark:text-[#FFFFFF] leading-snug">
          {item.title}
        </h3>

        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-200 ${
            isOpen
              ? 'border-zinc-400 dark:border-white/30 text-[#181818] dark:text-white bg-white dark:bg-white/10'
              : 'border-[#00000014] dark:border-[#FFFFFF1A] text-[#00000080] dark:text-[#FFFFFF80] group-hover:border-zinc-300 dark:group-hover:border-white/25 group-hover:text-[#181818] dark:group-hover:text-white'
          }`}
        >
          <ArrowDown className="w-3.5 h-3.5 stroke-[1.75]" />
        </motion.span>
      </div>

      {/* Expandable Drawer Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="pt-4 mt-4 border-t border-[#0000000D] dark:border-[#FFFFFF12] flex flex-col gap-3.5 cursor-default"
            >
              {item.badge && (
                <span className="self-start inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-zinc-200/70 text-[#181818] dark:bg-white/10 dark:text-white">
                  {item.badge}
                </span>
              )}

              <p className="text-xs sm:text-[0.875rem] leading-relaxed text-[#000000B2] dark:text-[#A1A1AA]">
                {item.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {item.isExternal ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[#181818] text-white dark:bg-white dark:text-[#181818] hover:opacity-90 transition-opacity"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[#181818] text-white dark:bg-white dark:text-[#181818] hover:opacity-90 transition-opacity"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}

                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-medium border border-zinc-200 dark:border-white/15 text-[#181818] dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-white/30 transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Hackathons() {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full px-3 sm:px-6 lg:px-10 my-4">
      <div className="w-full rounded-[2rem] sm:rounded-[2.25rem] bg-white dark:bg-[#181818] border border-black/[0.03] dark:border-white/[0.04] py-14 sm:py-24 px-6 sm:px-12 transition-colors duration-300">
        <div className="max-w-4xl mx-auto">
          {/* Header Row: Title on Left, Intro Copy on Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-start justify-between gap-3 md:gap-12 mb-12 sm:mb-16"
          >
            <h2 className="text-[2rem] font-normal tracking-tight text-[#000000] dark:text-[#FFFFFF] shrink-0">
              Hackathons
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#000000B2] dark:text-[#A1A1AA] max-w-md">
              Some of the moments where I stepped out of my comfort zone, built
              with amazing teams, and learned along the way.
            </p>
          </motion.div>

          {/* 2-Column Responsive Hackathon Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-3.5 sm:gap-4">
            {HACKATHONS.map((item, index) => (
              <HackathonCard
                key={item.id}
                item={item}
                index={index}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
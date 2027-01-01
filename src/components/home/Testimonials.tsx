'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, type PanInfo, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS, TestimonialItem } from '@/src/data/testimonials';

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD = 50;

// Shortest signed distance from the active card, so the carousel loops.
function getOffset(index: number, active: number, total: number) {
  let d = (index - active + total) % total;
  if (d > total / 2) d -= total;
  return d;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return isMobile;
}

function QuoteMark() {
  const mark = 'M1 17 C1 10.5 4 5.5 9 3.2 L9.9 5.2 C7.2 6.7 5.6 9.2 5.2 12.2 A5 5 0 1 1 1 17 Z';
  return (
    <svg
      aria-hidden
      viewBox="0 0 26 24"
      className="w-10 h-9 sm:w-11 sm:h-10 text-[#00000066] dark:text-[#FFFFFF59]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      <path d={mark} vectorEffect="non-scaling-stroke" />
      <path d={mark} transform="translate(13 0)" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function TestimonialCard({ item, isActive }: { item: TestimonialItem; isActive: boolean }) {
  return (
    <div
      className={`h-full w-full flex flex-col justify-between rounded-[1.75rem] border p-6 sm:p-7 bg-white dark:bg-[#181818] transition-[border-color,box-shadow] duration-500 ${
        isActive
          ? 'border-[#00000014] dark:border-[#FFFFFF14] shadow-[0_10px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.35)]'
          : 'border-[#0000000F] dark:border-[#FFFFFF0F]'
      }`}
    >
      <div>
        {/* Outlined "66" quote mark */}
        <QuoteMark />
        <p className="mt-5 text-[0.95rem] sm:text-[1rem] leading-[1.55] text-[#000000B2] dark:text-[#FFFFFFB2]">
          {item.quote}
        </p>
      </div>

      <div className="flex items-end justify-between gap-3 mt-6">
        <div>
          <p className="text-[0.95rem] font-medium text-[#181818] dark:text-white">{item.name}</p>
          <p className="text-[0.8rem] text-[#00000066] dark:text-[#FFFFFF66]">{item.role}</p>
        </div>
        {item.avatar && (
          <Image
            src={item.avatar}
            alt={item.name}
            width={40}
            height={40}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover shrink-0"
          />
        )}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const total = TESTIMONIALS.length;
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isMobile = useIsMobile();
  const reduceMotion = useReducedMotion();

  const next = useCallback(() => setActive((a) => (a + 1) % total), [total]);
  const prev = useCallback(() => setActive((a) => (a - 1 + total) % total), [total]);

  // Autoplay, paused on hover/focus/touch and for reduced-motion users
  useEffect(() => {
    if (isPaused || reduceMotion || total < 2) return;
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [isPaused, reduceMotion, next, total, active]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -400) next();
    else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 400) prev();
  };

  // Horizontal spacing (in % of card width) and size of the side cards
  const spacing = isMobile ? 104 : 92;
  const sideScale = isMobile ? 0.9 : 0.72;

  return (
    <section className="w-full py-20 sm:py-[4.8rem] lg:px-8 px-2.5">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: EASE }}
        className=" mx-auto lg:rounded-[2.5rem] rounded-2xl bg-white dark:bg-[#181818] lg:py-25 py-[1.56rem] overflow-hidden transition-colors duration-300"
      >
        {/* Header: title + arrows */}
        <div className="max-w-195 mx-auto flex items-center justify-center sm:justify-between gap-6">
          <h2 className="text-[2rem] leading-[1.25] font-normal tracking-tight text-center lg:text-left text-[#000000] dark:text-white ">
            What they are saying...
          </h2>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {[
              { label: 'Previous testimonial', onClick: prev, Icon: ArrowLeft },
              { label: 'Next testimonial', onClick: next, Icon: ArrowRight },
            ].map(({ label, onClick, Icon }) => (
              <motion.button
                key={label}
                type="button"
                aria-label={label}
                onClick={onClick}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer bg-[#181818] text-white dark:bg-white dark:text-[#181818] shadow-sm"
              >
                <Icon className="w-3.5 h-3.5 stroke-2" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Carousel track */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          className="relative mt-10 lg:mt-15 h-80 max-w-[50rem] mx-auto focus:outline-none mask-[linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] sm:mask-[linear-gradient(to_right,transparent,black_24%,black_76%,transparent)]"
        >
          {TESTIMONIALS.map((item, index) => {
            const offset = getOffset(index, active, total);
            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            return (
              <motion.div
                key={item.id}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  x: `${offset * spacing}%`,
                  scale: isActive ? 1 : sideScale,
                  opacity: isVisible ? 1 : 0,
                  zIndex: isActive ? 3 : isVisible ? 2 : 1,
                }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 260, damping: 30, mass: 0.9 }
                }
                drag={isActive && total > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={handleDragEnd}
                onClick={() => !isActive && setActive(index)}
                className={`absolute inset-y-0 left-1/2 -ml-34 lg:-ml-39 w-68 lg:w-[19.63rem] ${
                  isActive ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                } ${isVisible ? '' : 'pointer-events-none'}`}
              >
                <TestimonialCard item={item} isActive={isActive} />
              </motion.div>
            );
          })}
        </div>

        {/* Mobile dots */}
        <div className="flex sm:hidden items-center justify-center gap-1.5 mt-8">
          {TESTIMONIALS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show testimonial ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === active ? 'w-5 bg-[#181818] dark:bg-white' : 'w-1.5 bg-[#00000026] dark:bg-[#FFFFFF33]'
              }`}
            />
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {`Testimonial ${active + 1} of ${total}: ${TESTIMONIALS[active].name}`}
        </p>
      </motion.div>
    </section>
  );
}

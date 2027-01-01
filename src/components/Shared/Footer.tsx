'use client';

import { useId } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SITE } from '@/src/lib/site';
import {
  GithubIcon,
  HashnodeIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MediumIcon,
  WhatsappIcon,
  XIcon,
} from './SocialIcons';

const EASE = [0.22, 1, 0.36, 1] as const;
const TAGLINE = 'Building things that look good and work';

// Row 1 sits next to the "Contact Me" pill (grid cols 3-5); row 2 fills all 5 cols.
const SOCIALS_ROW_1 = [
  { label: 'X (Twitter)', href: SITE.socials.x, Icon: XIcon },
  { label: 'Instagram', href: SITE.socials.instagram, Icon: InstagramIcon },
  { label: 'LinkedIn', href: SITE.socials.linkedin, Icon: LinkedinIcon },
];
const SOCIALS_ROW_2 = [
  { label: 'GitHub', href: SITE.socials.github, Icon: GithubIcon },
  { label: 'Medium', href: SITE.socials.medium, Icon: MediumIcon },
  { label: 'Hashnode', href: SITE.socials.hashnode, Icon: HashnodeIcon },
  { label: 'Email', href: `mailto:${SITE.email}`, Icon: MailIcon },
  { label: 'WhatsApp', href: SITE.whatsapp, Icon: WhatsappIcon },
];

const circle =
  'flex items-center justify-center aspect-square w-full rounded-full transition-colors duration-200 bg-[#FFFFFF1A] text-white hover:bg-[#FFFFFF33] dark:bg-[#0000000F] dark:text-[#181818] dark:hover:bg-[#0000001F]';

function SocialLink({ label, href, Icon }: (typeof SOCIALS_ROW_2)[number]) {
  const external = href.startsWith('http');
  return (
    <motion.a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      whileHover={{ y: -3, scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className={circle}
    >
      <Icon className="w-[45%] h-[45%]" />
    </motion.a>
  );
}

// One line of the scrolling tagline, duplicated so the loop is seamless.
function TaglineTrack({ offset }: { offset?: string }) {
  return (
    <div
      aria-hidden
      className="flex w-max animate-marquee motion-reduce:animate-none whitespace-nowrap"
      style={offset ? { marginLeft: offset } : undefined}
    >
      {[0, 1].map((i) => (
        <span key={i} className="pr-[4cqw]">
          {TAGLINE}&nbsp;&nbsp;·&nbsp;&nbsp;{TAGLINE}&nbsp;&nbsp;·
        </span>
      ))}
    </div>
  );
}

const strip =
  'absolute overflow-hidden flex items-center h-[8.3cqw] sm:h-[10.4cqw] pl-[2cqw] sm:pl-[2.4cqw] bg-[#F4F4F4] border border-[#00000014] font-heading font-semibold tracking-tight text-black leading-none text-[5.6cqw] sm:text-[6cqw]';

function Ribbon() {
  return (
    <div className="relative h-[11.2cqw] sm:h-[13.1cqw]">
      <p className="sr-only">{TAGLINE}</p>

      {/* Fold: the back of the ribbon peeking out between the two strips */}
      <motion.svg
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        viewBox="0 0 10 10"
        preserveAspectRatio="none"
        className="absolute left-[47.2cqw] top-[8.3cqw] sm:top-[10.4cqw] w-[4.5cqw] sm:w-[5.3cqw] h-[2.9cqw] sm:h-[2.7cqw] fill-black dark:fill-white stroke-[#00000033]"
      >
        <path d="M0 0 L10 10 L0 10 Z" vectorEffect="non-scaling-stroke" strokeWidth={1} />
      </motion.svg>

      {/* Back strip (higher, runs off the right edge) */}
      <motion.div
        initial={{ opacity: 0, y: -14, rotate: 1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
        className={`${strip} top-0 left-[48.1cqw] -right-[1.3cqw]`}
      >
        <TaglineTrack offset="-55cqw" />
      </motion.div>

      {/* Front strip */}
      <motion.div
        initial={{ opacity: 0, y: -14, rotate: -1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: EASE }}
        className={`${strip} top-[2.9cqw] sm:top-[2.7cqw] -left-[1.1cqw] w-[49cqw] sm:w-[48.3cqw] z-10`}
      >
        <TaglineTrack />
      </motion.div>
    </div>
  );
}

function BigName() {
  const filterId = useId().replace(/:/g, '');
  return (
    <motion.svg
      role="img"
      aria-label={SITE.shortName}
      viewBox="0 0 1000 160"
      initial={{ y: '40%' }}
      whileInView={{ y: '0%' }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.1, ease: EASE }}
      className="relative block w-full overflow-visible mt-[19cqw] sm:mt-[14cqw] -mb-[2.2cqw] sm:-mb-[3.2cqw]"
    >
      <defs>
        {/* Roughens the letter edges for the stamped / torn look */}
        <filter id={filterId} x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.28" numOctaves={2} seed={7} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={8} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <text
        x="-6"
        y="152"
        textLength="1012"
        lengthAdjust="spacingAndGlyphs"
        filter={`url(#${filterId})`}
        className="font-sans fill-[#FAFAFA] dark:fill-[#0F0F0F]"
        style={{ fontSize: 205, fontWeight: 900, letterSpacing: '-0.02em' }}
      >
        {SITE.shortName}
      </text>
    </motion.svg>
  );
}

export default function Footer() {
  return (
    <footer className="w-full overflow-hidden pt-10 sm:pt-16 pb-[6vw] sm:pb-16 sm:px-6">
      <div className="@container max-w-[50rem] mx-auto">
        <Ribbon />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative flow-root bg-black text-white dark:bg-white dark:text-[#181818] transition-colors duration-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[7cqw] sm:gap-6 pt-[17cqw] sm:pt-[12.5cqw] px-[8.6cqw] sm:pl-[9.9cqw] sm:pr-[9.5cqw]">
            <h2 className="font-heading font-semibold tracking-tight leading-[1.05] text-[11.5cqw] sm:text-[6.4cqw]">
              Let&rsquo;s
              <br />
              collaborate
            </h2>

            <div className="grid grid-cols-5 gap-[4.6cqw] sm:gap-[2.6cqw] w-[75cqw] sm:w-[36cqw]">
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="col-span-2"
              >
                <Link
                  href="/contact"
                  className="flex items-center justify-center h-full w-full rounded-full whitespace-nowrap text-[3.4cqw] sm:text-[1.65cqw] transition-colors duration-200 bg-[#FFFFFF1A] hover:bg-[#FFFFFF33] dark:bg-[#0000000F] dark:hover:bg-[#0000001F]"
                >
                  Contact Me
                </Link>
              </motion.div>
              {SOCIALS_ROW_1.map((s) => (
                <SocialLink key={s.label} {...s} />
              ))}
              {SOCIALS_ROW_2.map((s) => (
                <SocialLink key={s.label} {...s} />
              ))}
            </div>
          </div>

          <BigName />
        </motion.div>
      </div>
    </footer>
  );
}

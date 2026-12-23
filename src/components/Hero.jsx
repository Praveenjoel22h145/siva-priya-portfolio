import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import posters from '../data/posters.json';
import { PROFILE } from '../data/profile';

/**
 * Full-bleed editorial Hero opening directly with Siva Priya's name.
 * Features a slow-moving, blurred and dimmed collage of her posters in the background.
 */
export default function Hero({ onNavigate }) {
  const prefersReduced = useReducedMotion();

  // Split thumbnails into 3 columns for the subtle moving collage backdrop
  const columns = useMemo(() => {
    const c1 = [];
    const c2 = [];
    const c3 = [];
    posters.forEach((p, idx) => {
      if (idx % 3 === 0) c1.push(p);
      else if (idx % 3 === 1) c2.push(p);
      else c3.push(p);
    });
    return [c1, c2, c3];
  }, []);

  const lineVariants = {
    hidden: { y: '108%', opacity: 0 },
    visible: (custom) => ({
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.85,
        delay: 0.1 + custom * 0.12,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-5 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-28 lg:px-12"
    >
      {/* Background: slow-moving blurred & dimmed poster collage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -inset-8 grid grid-cols-2 gap-4 opacity-[0.34] blur-[5px] sm:grid-cols-3 sm:gap-6 lg:left-[30%] lg:right-[-4%]">
          {columns.map((col, colIdx) => (
            <div
              key={colIdx}
              className={`flex flex-col gap-4 sm:gap-6 ${
                colIdx === 2 ? 'hidden sm:flex' : 'flex'
              } ${
                colIdx % 2 === 0 ? 'animate-drift-up' : 'animate-drift-down'
              }`}
            >
              {[...col, ...col].map((item, i) => (
                <div
                  key={`${item.id}-${i}`}
                  className="overflow-hidden rounded-2xl border border-[#F6C6DC]/10 bg-[#2A0F1E]"
                >
                  <img
                    src={item.thumb}
                    alt=""
                    loading="eager"
                    decoding="async"
                    className="h-auto w-full object-cover"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Rich plum gradient mask + magenta edge glow over the collage */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0A14] via-[#1A0A14]/88 to-[#1A0A14]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A14] via-transparent to-[#1A0A14]/75" />
        <div className="absolute -right-24 top-1/4 h-[460px] w-[460px] rounded-full bg-[#E0188F]/22 blur-[120px]" />
        <div className="absolute -left-20 bottom-10 h-[360px] w-[360px] rounded-full bg-[#C8128A]/18 blur-[110px]" />

        {/* Subtle vertical editorial stripes */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 26px, transparent 26px, transparent 52px)',
          }}
        />
      </div>

      {/* Top editorial mono bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-b border-[#F6C6DC]/12 pb-4">
        <span className="mono-label text-[10px] text-[#F6C6DC]/75 sm:text-xs">
          GRAPHIC DESIGNER
        </span>
        <span className="mono-label text-[10px] text-[#F6C6DC]/75 sm:text-xs">
          SIVA PRIYA
        </span>
      </div>

      {/* Center hero typography */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col py-12 sm:py-16 lg:py-20">
        <div className="max-w-5xl">
          <h1 className="text-[clamp(3.3rem,11.5vw,9.4rem)] font-extrabold leading-[0.88] tracking-[-0.055em] text-[#F7EFF3]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={prefersReduced ? false : 'hidden'}
                animate="visible"
                custom={0}
                variants={lineVariants}
              >
                Hi, I&apos;m
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={prefersReduced ? false : 'hidden'}
                animate="visible"
                custom={1}
                variants={lineVariants}
              >
                Siva Priya
                <span className="inline-block text-[#E0188F]">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base font-medium leading-relaxed text-[#F6C6DC]/88 sm:mt-8 sm:text-xl"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10"
          >
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C8128A] to-[#E0188F] px-7 py-3.5 text-sm font-bold tracking-tight text-white shadow-xl shadow-[#C8128A]/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[#E0188F]/45"
            >
              View My Work
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#F6C6DC]/30 bg-[#2A0F1E]/65 px-7 py-3.5 text-sm font-bold tracking-tight text-[#F7EFF3] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E0188F]/75 hover:bg-[#3A1529]/85"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4 text-[#F6C6DC] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom editorial mono strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#F6C6DC]/12 pt-5">
        <p className="mono-label text-[10px] leading-relaxed text-[#F6C6DC]/75 sm:text-xs">
          POSTERS · BANNERS · FLYERS · LOGOS · VIDEO · PHOTO
        </p>
        <span className="mono-label hidden text-[10px] text-[#F6C6DC]/45 sm:inline-block sm:text-xs">
          TIRUNELVELI · IN
        </span>
      </div>
    </section>
  );
}

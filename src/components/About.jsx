import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeading from './SectionHeading';

/**
 * Editorial About section with career objective, metadata bento tiles,
 * and bold abstract "SP" monogram card (no portrait photo).
 */
export default function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          label="PROFILE · OBJECTIVE"
          corner="02"
          title="About Me"
          className="mb-12 sm:mb-14"
        />

        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left: Career Objective & Resume details */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="plum-card flex flex-col justify-between rounded-[28px] p-7 sm:p-10 lg:col-span-7 lg:p-12"
          >
            <div>
              <span className="mono-label inline-block text-[10px] text-[#E0188F] sm:text-[11px]">
                CAREER OBJECTIVE
              </span>
              <p className="mt-5 text-lg font-medium leading-[1.6] text-[#F7EFF3]/92 sm:text-2xl sm:leading-[1.5]">
                {PROFILE.objective}
              </p>
            </div>

            <div className="mt-10 grid gap-4 border-t border-[#F6C6DC]/12 pt-8 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <span className="mono-label inline-flex items-center gap-1.5 text-[10px] text-[#F6C6DC]/55">
                  <Sparkles className="h-3 w-3 text-[#E0188F]" />
                  ROLE
                </span>
                <p className="text-sm font-semibold leading-snug text-[#F7EFF3]">
                  {PROFILE.titleShort}
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="mono-label inline-flex items-center gap-1.5 text-[10px] text-[#F6C6DC]/55">
                  <MapPin className="h-3 w-3 text-[#E0188F]" />
                  LOCATION
                </span>
                <p className="text-sm font-semibold leading-snug text-[#F7EFF3]">
                  {PROFILE.location}
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="mono-label inline-flex items-center gap-1.5 text-[10px] text-[#F6C6DC]/55">
                  <GraduationCap className="h-3 w-3 text-[#E0188F]" />
                  EDUCATION
                </span>
                <p className="text-sm font-semibold leading-snug text-[#F7EFF3]">
                  {PROFILE.education.degree}, {PROFILE.education.field}
                </p>
                <p className="text-xs text-[#F6C6DC]/65">
                  {PROFILE.education.institution} ({PROFILE.education.period})
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Abstract SP Monogram Card (no portrait) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="ribbed-magenta relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#F6C6DC]/22 p-7 shadow-2xl sm:min-h-[420px] sm:p-10 lg:col-span-5"
          >
            {/* Abstract magenta geometric shapes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-gradient-to-br from-[#E0188F] to-[#8C0E5E] opacity-60 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rotate-12 rounded-[36px] border border-[#F6C6DC]/25 bg-[#E0188F]/16 backdrop-blur-md"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-8 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full border border-[#F7EFF3]/20 bg-[#E0188F]/15"
            />

            <div className="relative z-10 flex items-center justify-between gap-4">
              {/* Minimal editorial template marks — color swatches & registration accent */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F7EFF3]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F6C6DC]/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E0188F]" />
                <span className="h-2.5 w-2.5 rounded-full border border-[#F7EFF3]/50" />
              </div>

              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-[#F7EFF3]/20 to-transparent" />

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 text-[#F7EFF3]/75"
              >
                <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.25" />
                <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="1.25" />
              </svg>
            </div>

            <div className="relative z-10 my-auto flex items-center justify-center py-6">
              <div className="relative select-none">
                <span className="block text-[clamp(7rem,16vw,12rem)] font-extrabold leading-none tracking-[-0.07em] text-transparent [-webkit-text-stroke:2px_rgba(247,239,243,0.9)]">
                  {PROFILE.monogram}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 top-2 block bg-gradient-to-br from-[#F7EFF3] via-[#F6C6DC] to-[#E0188F] bg-clip-text text-[clamp(7rem,16vw,12rem)] font-extrabold leading-none tracking-[-0.07em] text-transparent opacity-95"
                >
                  {PROFILE.monogram}
                </span>
                <span className="absolute -right-4 bottom-3 h-5 w-5 rounded-full bg-[#E0188F] shadow-lg shadow-[#E0188F]/60 sm:h-6 sm:w-6" />
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-[#F7EFF3]/15 pt-4">
              <span className="text-sm font-bold text-[#F7EFF3]">
                Siva Priya<span className="text-[#E0188F]">.</span>
              </span>
              <span className="mono-label text-[10px] text-[#F6C6DC]/75">
                VISUAL DESIGN
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

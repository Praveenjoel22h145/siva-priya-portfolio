import { motion, useReducedMotion } from 'framer-motion';
import { EXPERIENCE_TIMELINE } from '../data/profile';
import SectionHeading from './SectionHeading';

/**
 * Editorial vertical timeline of work experience, training, and internships.
 * Note: "Haashtags" spelled with double "a".
 */
export default function Experience() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          label="EXPERIENCE & TRAINING"
          corner="03"
          title="Where I've Worked"
          className="mb-12 sm:mb-16"
        />

        <div className="relative mx-auto max-w-5xl">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-[#E0188F] via-[#F6C6DC]/30 to-transparent sm:left-[23px]"
          />

          <div className="flex flex-col gap-6 sm:gap-7">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <motion.article
                key={`${item.organization}-${idx}`}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReduced ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-[11px] top-7 flex h-[17px] w-[17px] items-center justify-center rounded-full border border-[#E0188F]/70 bg-[#1A0A14] sm:left-[15px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#E0188F]" />
                </span>

                <div className="plum-card group rounded-[24px] p-6 transition-all duration-300 hover:border-[#E0188F]/45 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="mono-label text-[10px] text-[#E0188F] sm:text-[11px]">
                      {item.type}
                    </span>
                    <span className="mono-label rounded-full border border-[#F6C6DC]/18 bg-[#2A0F1E]/80 px-3 py-1 text-[10px] text-[#F6C6DC]/80">
                      {item.duration}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-xl font-extrabold tracking-tight text-[#F7EFF3] sm:text-2xl">
                      {item.organization}
                      <span className="text-[#E0188F]">.</span>
                    </h3>
                    <span className="text-sm font-semibold text-[#F6C6DC]/85">
                      {item.role}
                    </span>
                  </div>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#F6C6DC]/75 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

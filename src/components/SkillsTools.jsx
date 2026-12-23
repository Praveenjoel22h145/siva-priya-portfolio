import { motion, useReducedMotion } from 'framer-motion';
import { CORE_SKILLS, TOOLS } from '../data/profile';
import SectionHeading from './SectionHeading';

/**
 * Signature light blush-white to pale-pink contrast card ("skills + tools.")
 * mirroring the visual rhythm of the editorial reference image.
 */
export default function SkillsTools() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="blush-card relative overflow-hidden rounded-[28px] p-7 sm:p-12 lg:p-14"
        >
          {/* Soft decorative pink radial accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E0188F]/14 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#F6C6DC]/55 blur-3xl"
          />

          <div className="relative z-10">
            <SectionHeading
              light
              label="TOOLKIT & CAPABILITIES"
              corner="04"
              title="Skills + Tools"
              className="mb-10 sm:mb-12"
            />

            {/* Software icon chips */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
              {TOOLS.map((tool, idx) => (
                <motion.div
                  key={tool.name}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReduced ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={prefersReduced ? undefined : { y: -5 }}
                  className="group flex flex-col items-center justify-center gap-3.5 rounded-[22px] border border-[#2A0F1E]/10 bg-white/75 px-4 py-6 text-center shadow-[0_12px_30px_-18px_rgba(42,15,30,0.28)] backdrop-blur-sm transition hover:border-[#E0188F]/45 hover:bg-white"
                >
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-[18px] border text-2xl font-extrabold tracking-tight shadow-md transition-transform duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: tool.bg,
                      color: tool.fg,
                      borderColor: tool.border,
                    }}
                  >
                    {tool.badge}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1E0B16]">
                      {tool.name}
                    </p>
                    <p className="mono-label mt-0.5 text-[9px] text-[#5A2945]/60">
                      {tool.vendor}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Core skill pills */}
            <div className="mt-10 border-t border-[#2A0F1E]/10 pt-8 sm:mt-12">
              <span className="mono-label mb-4 block text-[10px] text-[#7A1250]/80">
                CORE SKILLS
              </span>
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {CORE_SKILLS.map((skill, idx) => (
                  <motion.span
                    key={skill}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: prefersReduced ? 0 : idx * 0.04,
                    }}
                    className="inline-flex items-center rounded-full border border-[#C8128A]/22 bg-[#1A0A14] px-5 py-2.5 text-sm font-semibold text-[#F7EFF3] shadow-sm transition hover:border-[#E0188F] hover:bg-[#C8128A]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

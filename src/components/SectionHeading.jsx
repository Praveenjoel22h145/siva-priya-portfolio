import { motion, useReducedMotion } from 'framer-motion';

/**
 * Editorial lowercase section heading ending with the signature vivid magenta full stop.
 */
export default function SectionHeading({
  label,
  title,
  corner,
  subtitle,
  light = false,
  className = '',
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`mono-label text-[11px] font-medium ${
            light ? 'text-[#7A1250]/80' : 'text-[#F6C6DC]/70'
          }`}
        >
          {label}
        </span>
        {corner && (
          <span
            className={`mono-label text-[11px] ${
              light ? 'text-[#5A2945]/60' : 'text-[#F6C6DC]/45'
            }`}
          >
            {corner}
          </span>
        )}
      </div>

      <motion.h2
        initial={prefersReduced ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`text-[clamp(2.5rem,6vw,5.25rem)] font-extrabold leading-[0.96] tracking-[-0.04em] ${
          light ? 'text-[#1E0B16]' : 'text-[#F7EFF3]'
        }`}
      >
        {title}
        <span className="inline-block text-[#E0188F]">.</span>
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`max-w-2xl text-sm leading-relaxed sm:text-base ${
            light ? 'text-[#4D233B]/80' : 'text-[#F6C6DC]/75'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import {
  Camera,
  Film,
  Layers,
  LayoutGrid,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { SERVICES } from '../data/profile';
import SectionHeading from './SectionHeading';

const ICONS = [LayoutGrid, Layers, PenTool, Sparkles, Film, Camera];

/**
 * Rounded bento grid of design, editing, and photography services.
 */
export default function Services() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="services"
      className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          label="CAPABILITIES"
          corner="05"
          title="What I Make"
          className="mb-12 sm:mb-16"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.article
                key={service.title}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.52,
                  delay: prefersReduced ? 0 : (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                className="plum-card group flex flex-col justify-between rounded-[24px] p-7 transition-all duration-300 hover:border-[#E0188F]/55 hover:shadow-[0_24px_55px_-22px_rgba(224,24,143,0.28)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E0188F]/35 bg-[#E0188F]/14 text-[#F6C6DC] transition-colors duration-300 group-hover:bg-[#E0188F] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="mono-label text-[10px] text-[#F6C6DC]/45">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-extrabold leading-tight tracking-[-0.03em] text-[#F7EFF3]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F6C6DC]/72">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#F6C6DC]/10 pt-4">
                  <span className="mono-label text-[10px] text-[#E0188F]">
                    {service.tag}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

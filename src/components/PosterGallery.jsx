import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import posters from '../data/posters.json';
import SectionHeading from './SectionHeading';
import Lightbox from './Lightbox';

const INITIAL_COUNT = 12;

/**
 * Determine masonry column count responsively so posters keep stable positions
 * when the "load more" pill reveals additional items.
 */
function useColumnCount() {
  const [cols, setCols] = useState(3);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w >= 1024) setCols(3);
      else if (w >= 640) setCols(2);
      else setCols(2);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return cols;
}

/**
 * Unified, shuffled poster masonry gallery.
 * Zero brand names, folder names, filenames, titles, numbers, tabs, or filters.
 */
export default function PosterGallery() {
  const prefersReduced = useReducedMotion();
  const columnCount = useColumnCount();
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [activeIndex, setActiveIndex] = useState(null);

  const visiblePosters = useMemo(
    () => posters.slice(0, visibleCount),
    [visibleCount]
  );

  // Distribute visibly into balanced columns while preserving exact array indices
  const columns = useMemo(() => {
    const buckets = Array.from({ length: columnCount }, () => []);
    const heights = Array.from({ length: columnCount }, () => 0);

    visiblePosters.forEach((poster, idx) => {
      const ratio = poster.width ? poster.height / poster.width : 1.25;
      // Pick the shortest column so the masonry stays visually balanced
      let targetCol = 0;
      for (let i = 1; i < columnCount; i += 1) {
        if (heights[i] < heights[targetCol]) targetCol = i;
      }
      buckets[targetCol].push({ poster, index: idx });
      heights[targetCol] += ratio;
    });

    return buckets;
  }, [visiblePosters, columnCount]);

  const hasMore = visibleCount < posters.length;

  return (
    <section
      id="work"
      className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          label="SELECTED VISUAL ARCHIVE"
          corner="01"
          title="My Works"
          className="mb-12 sm:mb-16"
        />

        {/* Balanced Masonry Grid */}
        <div
          className={`grid items-start gap-3.5 sm:gap-6 ${
            columnCount === 3 ? 'grid-cols-3' : 'grid-cols-2'
          }`}
        >
          {columns.map((colItems, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3.5 sm:gap-6">
              {colItems.map(({ poster, index }) => (
                <motion.button
                  key={poster.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label="Open artwork preview"
                  initial={prefersReduced ? false : { opacity: 0, y: 28, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReduced ? 0 : (index % 6) * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : { y: -6, rotate: index % 2 === 0 ? -0.45 : 0.45 }
                  }
                  className="group relative block w-full overflow-hidden rounded-[20px] border border-[#F6C6DC]/14 bg-[#260E1C] p-0 text-left shadow-[0_18px_45px_-22px_rgba(0,0,0,0.65)] transition-[border-color,box-shadow] duration-300 hover:border-[#E0188F]/65 hover:shadow-[0_26px_65px_-20px_rgba(224,24,143,0.32)] sm:rounded-[24px]"
                >
                  <div
                    className="relative w-full overflow-hidden bg-[#220C18]"
                    style={{
                      aspectRatio: `${poster.width} / ${poster.height}`,
                    }}
                  >
                    <img
                      src={poster.thumb}
                      srcSet={`${poster.thumb} 600w, ${poster.src} 1600w`}
                      sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 33vw"
                      width={poster.width}
                      height={poster.height}
                      alt="Graphic design poster"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0A14]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </div>
                </motion.button>
              ))}
            </div>
          ))}
        </div>

        {/* Load more pill */}
        {hasMore && (
          <div className="mt-12 flex justify-center sm:mt-16">
            <motion.button
              type="button"
              onClick={() => setVisibleCount(posters.length)}
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F6C6DC]/30 bg-gradient-to-r from-[#2E1122] to-[#3B142B] px-8 py-3.5 text-sm font-bold tracking-tight text-[#F7EFF3] shadow-lg shadow-black/35 transition hover:border-[#E0188F] hover:from-[#C8128A] hover:to-[#E0188F]"
            >
              <Plus className="h-4 w-4" />
              Load More
            </motion.button>
          </div>
        )}
      </div>

      {/* Fullscreen zero-text Lightbox */}
      <Lightbox
        items={posters}
        currentIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}

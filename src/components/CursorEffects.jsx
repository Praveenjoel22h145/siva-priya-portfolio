import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Ambient magenta cursor glow + custom magnetic dot cursor.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export default function CursorEffects() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const dotX = useSpring(mouseX, { stiffness: 700, damping: 42, mass: 0.4 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 42, mass: 0.4 });
  const glowX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.8 });
  const glowY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.8 });

  useEffect(() => {
    if (prefersReduced) return undefined;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return undefined;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    const handleOver = (e) => {
      const target = e.target;
      if (
        target &&
        target.closest &&
        target.closest('a, button, [role="button"], input, textarea, [data-cursor="grow"]')
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY, prefersReduced]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Subtle ambient magenta glow following cursor */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        className="h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(224,24,143,0.16)_0%,rgba(200,18,138,0.06)_38%,transparent_70%)] transition-opacity duration-300"
      />

      {/* Custom cursor dot that grows on hover */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: hovered ? 34 : 10,
          height: hovered ? 34 : 10,
          backgroundColor: hovered ? 'rgba(224, 24, 143, 0.22)' : '#E0188F',
          borderColor: hovered ? 'rgba(246, 198, 220, 0.85)' : 'rgba(224, 24, 143, 0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed left-0 top-0 rounded-full border mix-blend-screen"
      />
    </div>
  );
}

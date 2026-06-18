import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function LaserCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const springConfigTrail = { damping: 20, stiffness: 300 };
  const trailXSpring = useSpring(cursorX, springConfigTrail);
  const trailYSpring = useSpring(cursorY, springConfigTrail);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  if (typeof window === 'undefined') return null;

  return (
    <>
      <style>
        {`
          body {
            cursor: none;
          }
          a, button, input, select, textarea, [role="button"] {
            cursor: none !important;
          }
        `}
      </style>

      {/* The main laser dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-red-500 rounded-full pointer-events-none z-[9999]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: '0 0 10px 2px rgba(239, 68, 68, 0.8), 0 0 20px 5px rgba(239, 68, 68, 0.4)',
          opacity: isVisible ? 1 : 0,
        }}
      />

      {/* The laser trail / aura */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-red-500/50 rounded-full pointer-events-none z-[9998]"
        style={{
          x: trailXSpring,
          y: trailYSpring,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: 'inset 0 0 10px rgba(239, 68, 68, 0.3), 0 0 15px rgba(239, 68, 68, 0.2)',
          opacity: isVisible ? 1 : 0,
        }}
      />
    </>
  );
}

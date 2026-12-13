import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ProgressBar: React.FC<{ isRTL: boolean }> = ({ isRTL }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 h-[3px] z-[100] bg-gradient-to-r from-blue-400 to-primary ${isRTL ? 'origin-right' : 'origin-left'}`}
      style={{ scaleX }}
    />
  );
};

export default ProgressBar;

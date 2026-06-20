'use client';

import { useProgress } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader() {
  const { progress } = useProgress();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => setLoading(false), 800); // Small delay to let animations start smoothly
    }
  }, [progress]);

  if (!loading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: loading ? 1 : 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      onAnimationComplete={() => {
        if (!loading) document.body.style.overflow = 'auto';
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-axym-black"
    >
      <div className="relative w-64 h-1 bg-axym-dark-gray rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-axym-purple"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: 'linear' }}
        />
      </div>
      <motion.div
        className="mt-6 text-axym-light font-bold tracking-widest text-sm"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        INITIALIZING AXYM OS {Math.round(progress)}%
      </motion.div>
    </motion.div>
  );
}

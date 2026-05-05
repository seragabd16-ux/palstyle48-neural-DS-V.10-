import React from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-core-bg"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-pulse rounded-full bg-brand-red"></div>
        <p className="font-mono text-sm tracking-widest text-core-sec">LOADING NEURAL ENGINE...</p>
      </div>
    </motion.div>
  );
};

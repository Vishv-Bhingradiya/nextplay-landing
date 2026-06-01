'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';
import { MusicPlayer } from './MusicPlayer';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 md:px-8 pt-20">
      <div className="absolute top-20 left-10 w-72 h-72 bg-neon-pink/10 rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl opacity-20 pointer-events-none" />

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-6xl w-full z-10">
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6">
            Your Next Song. <span className="bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue bg-clip-text text-transparent">Predicted Before You Skip.</span>
          </h1>
        </motion.div>

        <motion.div variants={itemVariants} className="text-center mb-12">
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            NextPlay uses advanced AI to understand what you're listening to and recommends what should play next — instantly.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-gradient-to-r from-neon-pink to-neon-purple text-white rounded-full font-bold flex items-center gap-2">
            <Play className="w-5 h-5" />
            Start Listening
          </motion.button>

          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold">
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              See Demo
            </span>
          </motion.button>
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center mb-20">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full">
            <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
            <span className="text-sm text-white/60">Powered by advanced AI recommendation engine</span>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center">
          <MusicPlayer />
        </motion.div>
      </motion.div>
    </div>
  );
}

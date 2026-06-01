'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, SkipForward } from 'lucide-react';

export function MusicPlayer() {
  const floatVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
    },
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="flex flex-col lg:flex-row gap-6 w-full max-w-4xl">
      <motion.div variants={floatVariants} animate="animate" className="flex-1 relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 to-neon-purple/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 md:p-8">
          <div className="relative mb-6 aspect-square rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-pink via-neon-purple to-neon-blue opacity-40" />
            <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop" alt="Album" className="w-full h-full object-cover" />
          </div>

          <div className="mb-6">
            <p className="text-xs text-white/50 uppercase tracking-widest mb-2">Now Playing</p>
            <h3 className="text-2xl font-bold text-white mb-1">Blinding Lights</h3>
            <p className="text-white/70">The Weeknd</p>
          </div>

          <div className="mb-6">
            <div className="flex justify-between text-xs text-white/50 mb-2">
              <span>2:14</span>
              <span>3:20</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div className="h-full bg-gradient-to-r from-neon-pink to-neon-purple" initial={{ width: '0%' }} animate={{ width: '67%' }} transition={{ duration: 2 }} />
            </div>
          </div>

          <div className="flex gap-4">
            <motion.button whileHover={{ scale: 1.1 }} className="flex-1 py-3 bg-gradient-to-r from-neon-pink to-neon-purple text-white rounded-xl font-semibold flex items-center justify-center gap-2">
              <Play className="w-5 h-5 fill-current" />
              Play
            </motion.button>
            <motion.button whileHover={{ scale: 1.1 }} className="py-3 px-4 bg-white/10 text-white rounded-xl">
              <SkipForward className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      <motion.div variants={floatVariants} animate="animate" transition={{ delay: 0.2 }} className="flex-1 relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neon-purple/20 border border-neon-purple/40 rounded-full mb-4">
              <div className="w-1.5 h-1.5 bg-neon-purple rounded-full animate-pulse" />
              <span className="text-xs text-neon-purple font-semibold">AI Recommended</span>
            </div>
            <p className="text-xs text-white/50 uppercase tracking-widest mb-3">Up Next</p>
            <h3 className="text-2xl font-bold text-white mb-1">Starboy</h3>
            <p className="text-white/70 mb-6">The Weeknd & Daft Punk</p>
          </div>

          <div className="space-y-3 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/50">Energy Match</span>
              <div className="flex-1 mx-3 h-1 bg-white/10 rounded-full"><div className="w-4/5 h-full bg-gradient-to-r from-neon-pink to-neon-purple" /></div>
              <span className="text-xs text-white/70">92%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/50">Mood Match</span>
              <div className="flex-1 mx-3 h-1 bg-white/10 rounded-full"><div className="w-5/6 h-full bg-gradient-to-r from-neon-purple to-neon-blue" /></div>
              <span className="text-xs text-white/70">87%</span>
            </div>
          </div>

          <motion.button whileHover={{ scale: 1.05 }} className="mt-6 w-full py-2 bg-white/10 text-white rounded-xl font-semibold text-sm">
            Add to Queue
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

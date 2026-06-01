'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Music } from 'lucide-react';

interface NavbarProps {
  scrolled?: boolean;
}

export function Navbar({ scrolled = false }: NavbarProps) {
  const navItems = ['Home', 'Features', 'How It Works', 'About'];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 transition-all duration-300 ${
        scrolled ? 'bg-dark/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-neon-pink blur-lg opacity-75" />
            <Music className="w-8 h-8 text-neon-pink relative z-10" />
          </div>
          <span className="text-xl font-bold text-white">NextPlay</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.a key={item} href={`#${item.toLowerCase()}`} whileHover={{ color: '#f967fb' }} className="text-sm text-white/70 hover:text-neon-pink transition-colors">
              {item}
            </motion.a>
          ))}
        </div>

        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-2 bg-gradient-to-r from-neon-pink to-neon-purple text-white rounded-full text-sm font-semibold">
          Try Now
        </motion.button>
      </div>
    </motion.nav>
  );
}

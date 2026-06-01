'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Music, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  const footerLinks = {
    Product: ['Features', 'Pricing', 'Security', 'Roadmap'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Legal: ['Privacy', 'Terms', 'Cookie Policy', 'Compliance'],
  };

  return (
    <footer className="relative border-t border-white/10 bg-dark/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-8 mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-4">
              <Music className="w-6 h-6 text-neon-pink" />
              <span className="text-xl font-bold">NextPlay</span>
            </div>
            <p className="text-white/60 text-sm mb-6">AI-powered music recommendations that understand your taste perfectly.</p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <motion.a key={i} href="#" whileHover={{ scale: 1.2 }} className="text-white/60 hover:text-neon-pink">
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([cat, links], i) => (
            <motion.div key={cat} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <h4 className="text-white font-semibold mb-4">{cat}</h4>
              <ul className="space-y-2">{links.map((l) => (<li key={l}><a href="#" className="text-white/60 hover:text-white text-sm">{l}</a></li>))}</ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-white/50 text-sm">© 2024 NextPlay. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm text-white/60 mt-4 md:mt-0">
            <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}

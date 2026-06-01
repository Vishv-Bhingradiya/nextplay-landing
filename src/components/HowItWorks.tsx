'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Music, Sparkles, Headphones } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    { number: 1, icon: Music, title: 'Pick a Song', description: 'Play any song from your favorite artist or playlist on NextPlay.' },
    { number: 2, icon: Sparkles, title: 'AI Analyzes', description: 'Our advanced AI analyzes the audio characteristics and your listening patterns.' },
    { number: 3, icon: Headphones, title: 'Get Recommendation', description: 'NextPlay suggests your perfect next track instantly and seamlessly.' },
  ];

  const stepVariants = { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } };

  return (
    <section id="howitworks" className="relative py-20 md:py-32 px-4 md:px-8">
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-neon-pink/5 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            How It <span className="bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text text-transparent">Works</span>
          </h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ staggerChildren: 0.2 }} className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue opacity-30 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={i} variants={stepVariants} className="flex flex-col items-center md:items-start">
                  <motion.div whileHover={{ scale: 1.1 }} className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-pink to-neon-purple rounded-full blur-lg" />
                    <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-neon-pink to-neon-purple p-0.5">
                      <div className="w-full h-full rounded-full bg-dark-lighter flex items-center justify-center">
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-neon-green flex items-center justify-center font-bold">{step.number}</div>
                  </motion.div>
                  <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-white/70 max-w-sm">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Radio, Activity, Zap } from 'lucide-react';

export function Features() {
  const features = [
    { icon: Brain, title: 'Smart Next Song Prediction', description: 'Our AI learns from your listening patterns and predicts the perfect next track with stunning accuracy.', gradient: 'from-neon-pink to-neon-purple' },
    { icon: Radio, title: 'Mood-Based Recommendation', description: 'Analyzes the vibe and energy of your current song to suggest tracks that match your mood perfectly.', gradient: 'from-neon-purple to-neon-blue' },
    { icon: Activity, title: 'Real-Time Listening Analysis', description: 'Tracks your listening behavior in real-time to continuously improve recommendations.', gradient: 'from-neon-blue to-neon-green' },
    { icon: Zap, title: 'Personalized Queue Generation', description: 'Builds custom queues tailored to your taste, ensuring every song flows seamlessly.', gradient: 'from-neon-green to-neon-pink' },
  ];

  const cardVariants = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

  return (
    <section id="features" className="relative py-20 md:py-32 px-4 md:px-8">
      <div className="absolute top-40 right-20 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Powerful Features, <br />
            <span className="bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text text-transparent">Smart Recommendations</span>
          </h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ staggerChildren: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div key={i} variants={cardVariants} whileHover={{ y: -5 }} className="group relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 -z-10`} />
                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:border-white/40 transition-all">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} p-0.5 mb-6`}>
                    <div className="w-full h-full bg-dark-lighter rounded-[10px] flex items-center justify-center">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-white/70">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

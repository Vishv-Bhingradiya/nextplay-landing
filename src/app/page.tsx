'use client';

import React, { useState, useEffect } from 'react';
import { TubesBackground } from '@/components/TubesBackground';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { HowItWorks } from '@/components/HowItWorks';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative w-full min-h-screen bg-dark overflow-x-hidden">
      <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-0">
        <TubesBackground enableClickInteraction={true} />
      </div>

      <div className="relative z-20">
        <Navbar scrolled={scrolled} />
        <section className="relative min-h-screen w-full"><Hero /></section>
        <section className="relative w-full bg-dark/50 backdrop-blur-sm"><Features /></section>
        <section className="relative w-full"><HowItWorks /></section>
        <Footer />
      </div>
    </main>
  );
}

"use client";

import React from 'react';
import Icons from './Icons';
import Reveal from './Reveal';

const Hero = () => {
  const scrollToForm = () => {
    const formElement = document.getElementById('register');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden border-b border-zinc-800/50 bg-zinc-950 pt-24 pb-32">
      {/* Visual Effects: Grid & Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[100px]"></div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal delay={100}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-md text-zinc-300 text-sm font-medium mb-8 hover:bg-zinc-800/50 transition-colors cursor-default shadow-sm">
            <Icons.Sparkles />
            <span>Kidrove Summer Camp 2026</span>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-zinc-50">
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-zinc-50 to-zinc-400">
              AI & Robotics
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400 mt-2">
              Summer Workshop
            </span>
          </h1>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 leading-relaxed font-light">
            Introduce your child to the exciting world of Artificial Intelligence and Robotics through hands-on projects, coding activities, and interactive learning sessions.
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 items-center">
            <button
              onClick={scrollToForm}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-violet-600 px-8 font-medium text-white transition-all duration-300 hover:bg-violet-500 hover:shadow-[0_0_40px_-10px_rgba(139,92,246,0.6)] focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-zinc-950 w-full sm:w-auto"
            >
              <span>Enroll Now</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <Icons.ArrowRight />
              </span>
            </button>
            <a href="#details" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors px-6 py-3 w-full sm:w-auto text-center">
              View Curriculum
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;

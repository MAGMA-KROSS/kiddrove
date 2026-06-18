import React from 'react';
import Icons from './Icons';
import Reveal from './Reveal';

const LearningOutcomes = () => {
  const outcomes = [
    { icon: <Icons.Brain />, title: 'Understand AI Fundamentals', desc: 'Grasp the core concepts of artificial intelligence and machine learning in a kid-friendly way.' },
    { icon: <Icons.Robot />, title: 'Learn Robotics Concepts', desc: 'Explore how robots work, think, and move through interactive digital simulations.' },
    { icon: <Icons.Code />, title: 'Build AI Projects', desc: 'Create real, working AI-powered projects that recognize images, text, and voice.' },
    { icon: <Icons.Check />, title: 'Develop Logic Skills', desc: 'Enhance critical thinking and problem-solving through structured logical challenges.' },
    { icon: <Icons.Monitor />, title: 'Basic Programming', desc: 'Learn foundational coding structures like loops, variables, and conditionals.' },
    { icon: <Icons.User />, title: 'Gain Tech Confidence', desc: 'Transition from being a technology consumer to a confident technology creator.' },
  ];

  return (
    <section className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-50 mb-4">What Will Your Child Learn?</h2>
            <p className="text-zinc-400 max-w-2xl text-lg font-light">Practical skills for the future, taught through fun, engaging, and interactive projects.</p>
          </div>
        </Reveal>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((item, index) => (
            <Reveal key={index} delay={index * 100}>
              <div className="group h-full rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 hover:bg-zinc-900/80 transition-colors duration-300 relative overflow-hidden">
                {/* Top Border Glow Effect */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500/0 to-transparent group-hover:via-violet-500/50 transition-all duration-500" />
                
                <div className="w-12 h-12 rounded-xl border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-300 mb-6 group-hover:text-violet-400 group-hover:border-violet-500/30 transition-all duration-300 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-zinc-100 mb-3">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-light">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningOutcomes;

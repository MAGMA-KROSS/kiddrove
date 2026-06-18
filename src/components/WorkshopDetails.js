import React from 'react';
import Icons from './Icons';
import Reveal from './Reveal';

const WorkshopDetails = () => {
  const details = [
    { icon: <Icons.User />, label: 'Age Group', value: '8–14 Years' },
    { icon: <Icons.Clock />, label: 'Duration', value: '4 Weeks' },
    { icon: <Icons.Monitor />, label: 'Mode', value: 'Online Live' },
    { icon: <Icons.Tag />, label: 'Fee', value: '₹2,999' },
    { icon: <Icons.Calendar />, label: 'Start Date', value: '15 July 2026' },
  ];

  return (
    <section id="details" className="py-20 relative bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {details.map((detail, index) => (
            <Reveal key={index} delay={index * 100}>
              <div className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm p-6 hover:bg-zinc-800/40 transition-all duration-300 hover:border-zinc-700 hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex flex-col items-center text-center gap-3">
                  <div className="text-zinc-400 group-hover:text-violet-400 transition-colors duration-300">
                    {detail.icon}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1">{detail.label}</p>
                    <p className="text-base font-semibold text-zinc-100">{detail.value}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopDetails;

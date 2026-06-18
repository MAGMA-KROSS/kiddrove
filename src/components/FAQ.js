"use client";

import React, { useState } from 'react';
import Icons from './Icons';
import Reveal from './Reveal';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: "Do students need prior coding experience?", a: "No, the workshop is entirely beginner-friendly. We start from the absolute basics and guide students step-by-step." },
    { q: "Are sessions live or recorded?", a: "Sessions are conducted live by our expert instructors to ensure interactivity. Recordings are also provided after each class for revision." },
    { q: "Will participants receive a certificate?", a: "Yes, a verifiable certificate of completion will be awarded to all students who successfully finish the workshop projects." },
    { q: "What tools are required?", a: "A standard laptop or desktop computer with a stable internet connection is sufficient. All software used is browser-based and free." },
  ];

  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-50 mb-4">Frequently Asked Questions</h2>
            <p className="text-zinc-400 font-light">Everything you need to know about the workshop.</p>
          </div>
        </Reveal>

        <div className="divide-y divide-zinc-800/60 border-y border-zinc-800/60">
          {faqs.map((faq, index) => (
            <Reveal key={index} delay={index * 100}>
              <div className="group">
                <button
                  className="w-full py-6 text-left flex justify-between items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 rounded-lg transition-colors hover:text-violet-300 text-zinc-100"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                >
                  <span className="font-medium text-lg">{faq.q}</span>
                  <span className={`text-zinc-500 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-violet-400' : ''}`}>
                    <Icons.ChevronDown />
                  </span>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-zinc-400 font-light pr-12">{faq.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

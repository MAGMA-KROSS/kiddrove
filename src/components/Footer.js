import React from 'react';
import Icons from './Icons';

const Footer = () => (
  <footer className="bg-zinc-950 py-12 border-t border-zinc-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2 text-zinc-100">
        <Icons.Brain />
        <span className="text-lg font-semibold tracking-tight">Kidrove</span>
      </div>
      <p className="text-sm text-zinc-500 font-light">© 2026 Kidrove Education. All rights reserved.</p>
      <div className="flex gap-6 text-sm text-zinc-500 font-medium">
        <a href="#" className="hover:text-zinc-100 transition-colors">Terms</a>
        <a href="#" className="hover:text-zinc-100 transition-colors">Privacy</a>
        <a href="#" className="hover:text-zinc-100 transition-colors">Contact</a>
      </div>
    </div>
  </footer>
);

export default Footer;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero({ heroData = {} }) {
  const [isOpen, setIsOpen] = useState(false);

  // Resume PDF Link
  const RESUME_LINK = `${import.meta.env.BASE_URL}resume_wop (1).pdf`;

  // Dynamic Social Links from Props or Defaults
  const githubUrl = heroData.github || "https://github.com/yasmeenm9";
  const linkedinUrl = heroData.linkedin || "https://www.linkedin.com/in/mohammedyasmeen/";
  const leetcodeUrl = heroData.leetcode || "https://leetcode.com/u/yasmeen9";

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Micro-Projects', href: '#micro-projects' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Certificates & Interests', href: '#certificates' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="w-full relative overflow-x-hidden">
      {/* 1. Header Navigation Bar */}
      <header className="w-full max-w-7xl mx-auto px-9 py-9 flex items-center justify-between text-slate-200">
        <a href="https://drive.google.com/file/d/19Fz2jtUI_PZ1yn2E4AzHsat84x3d6g-A/view?usp=sharing" className="font-bold text-lg md:text-xl text-white tracking-wide">
          {heroData.name || "Mohammed Yasmeen"}
        </a>

        <div className="flex items-center gap-3">
          {/* Resume Button */}
<a 
  href={RESUME_LINK}
  target="_blank"
  rel="noreferrer"
  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs md:text-sm transition shadow-lg shadow-emerald-500/25"
>
  Resume
</a>

         {/* Contact Button */}
<a 
  href="#contact" 
  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs md:text-sm transition shadow-lg shadow-emerald-500/25"
>
  Contact
</a>

          {/* 3-Line Sliding Menu Drawer Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-slate-300 hover:text-white hover:border-slate-700 transition"
            aria-label="Open Navigation Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* 2. Slide-out Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-72 sm:w-80 h-full bg-zinc-900 border-l border-zinc-800 p-6 z-50 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
                  <span className="font-bold text-lg text-white">Navigation</span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 text-zinc-400 hover:text-white rounded-lg transition"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <nav className="flex flex-col gap-3 mt-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 font-medium text-sm transition"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Drawer Bottom Links */}
              <div className="pt-6 border-t border-zinc-800 flex justify-around text-zinc-400 text-xs font-medium">
                <a href={githubUrl} target="_blank" rel="noreferrer" className="hover:text-white transition">GitHub</a>
                <a href={linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-white transition">LinkedIn</a>
                <a href={leetcodeUrl} target="_blank" rel="noreferrer" className="hover:text-white transition">LeetCode</a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 3. Main Hero Content */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center text-center px-6 pt-12 pb-16 max-w-4xl mx-auto">
        
        {/* Top Pill Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 mb-6 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs md:text-sm font-medium"
        >
          {heroData.status || "GRIET '27"}
        </motion.div>

        {/* Main Title (Scaled Down for a Cleaner Look) */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-2xl md:text-4xl font-bold tracking-tight text-white mb-6 leading-snug max-w-2xl"
        >
          {heroData.title || "CSE Student & Aspiring Engineer"}
        </motion.h1>

        {/* Social Links */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <a 
            href={githubUrl} 
            target="_blank" 
            rel="noreferrer" 
            className="px-5 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-slate-700 text-zinc-400 hover:text-white text-xs font-medium transition"
          >
            GitHub
          </a>
          <a 
            href={linkedinUrl} 
            target="_blank" 
            rel="noreferrer" 
            className="px-5 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-slate-700 text-zinc-400 hover:text-white text-xs font-medium transition"
          >
            LinkedIn
          </a>
          <a 
            href={leetcodeUrl} 
            target="_blank" 
            rel="noreferrer" 
            className="px-5 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-slate-700 text-zinc-400 hover:text-white text-xs font-medium transition"
          >
            LeetCode
          </a>
        </motion.div>

      </section>
    </div>
  );
}
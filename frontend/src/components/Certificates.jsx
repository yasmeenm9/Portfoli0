import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Certificates({ initialCerts = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Milestones', 'Technical', 'Internships', 'Hackathons'];

  // Smart matching for category filters
  const filteredCerts = selectedCategory === 'All' 
    ? initialCerts 
    : initialCerts.filter(c => {
        if (!c.category) return false;
        const cat = c.category.toLowerCase().trim();
        const target = selectedCategory.toLowerCase().trim();
        return cat === target || cat.replace(/s$/, '') === target.replace(/s$/, '');
      });

  return (
    <section id="certificates" className="py-20 px-6 max-w-6xl mx-auto border-t border-zinc-800/80">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            Certifications
          </h2>
          <p className="text-zinc-400 text-sm md:text-base">
            Verified academic milestones and competition results.
          </p>
        </div>

        {/* Category Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/25 border border-emerald-500/50'
                  : 'bg-zinc-900/60 text-zinc-400 hover:text-slate-200 border border-zinc-800/80 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certs Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence>
            {filteredCerts.map((cert, index) => {
              const certLink = cert.driveUrl || cert.link || cert.url;

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={cert.title + index}
                  className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800/80 hover:border-slate-700/80 transition flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-slate-200 line-clamp-2 leading-snug mb-2">
                      {cert.title}
                    </h3>
                    {cert.issuer && (
                      <p className="text-xs text-slate-500 font-mono mb-3">
                        {cert.issuer}
                      </p>
                    )}
                  </div>

                  {certLink && (
                    <div className="pt-2 border-t border-zinc-800/50 flex justify-end">
                      <a
                        href={certLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-zinc-400 hover:text-emerald-400 transition flex items-center gap-1"
                      >
                        <span>View Certificate</span>
                        <span>↗</span>
                      </a>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
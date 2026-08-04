import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Skills({ initialSkills = [] }) {
  const defaultSkills = [
    { category: "Languages", items: ["Python", "JavaScript", "SQL", "C++", "HTML/CSS"] },
    { category: "Backend & Web", items: ["Node.js", "Express", "Flask", "Astro", "React", "REST APIs", "FastMCP"] },
    { category: "AI / ML & Data", items: ["Llama-3", "ChromaDB", "GraphRAG", "TensorFlow Lite", "NetworkX", "Power BI", "Tableau"] },
    { category: "Databases & Cloud", items: ["SQLite", "SQLAlchemy", "Oracle SQL", "AWS Academy", "Render"] }
  ];

  const skillCategories = initialSkills && initialSkills.length > 0 ? initialSkills : defaultSkills;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="py-20 px-6 max-w-4xl mx-auto border-t border-slate-800/80">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            Technical Stack
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Select a category to inspect technical proficiencies and tooling.
          </p>
        </div>

        {/* Terminal Window Container */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 shadow-2xl overflow-hidden">
          
          {/* Terminal Window Header Bar */}
          <div className="px-5 py-3.5 bg-slate-950/80 border-b border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="text-xs font-mono text-slate-500">
              skills_environment.config
            </span>
            <div className="w-12" /> {/* Spacer */}
          </div>

          {/* Interactive Category Selector Tabs */}
          <div className="flex overflow-x-auto border-b border-slate-800/80 bg-slate-900/40 p-2 gap-1 scrollbar-none">
            {skillCategories.map((group, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono whitespace-nowrap transition-all flex items-center gap-2 ${
                    isActive
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold shadow-sm shadow-emerald-500/10"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-emerald-400 animate-pulse" : "bg-slate-600"}`} />
                  {group.category}
                </button>
              );
            })}
          </div>

          {/* Tab Content Display Area */}
          <div className="p-6 md:p-8 min-h-[180px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <div className="text-xs font-mono text-slate-500 mb-4 flex items-center gap-2">
                  <span className="text-emerald-400">➜</span>
                  <span>Loaded module: <strong className="text-slate-300">{skillCategories[activeTab]?.category}</strong></span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {(skillCategories[activeTab]?.items || []).map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-xl bg-slate-800/70 hover:bg-slate-800 text-slate-200 text-xs md:text-sm font-medium transition border border-slate-700/60 shadow-sm hover:border-emerald-500/40"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
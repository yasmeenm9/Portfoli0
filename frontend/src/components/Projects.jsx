import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Projects({ initialProjects = [] }) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="py-16 px-6 max-w-6xl mx-auto border-t border-zinc-800/80">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
            Projects
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm">
            Core full-stack & AI builds.
          </p>
        </div>

        {/* Dynamic Grid rendered directly from server.js API */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {initialProjects.map((project) => {
            const isExpanded = expandedId === project.id;

            return (
              <div 
                key={project.id}
                className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-slate-700 transition flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {project.tag || "Full-Stack"}
                    </span>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-xs text-zinc-400 hover:text-white transition"
                        >
                          GitHub ↗
                        </a>
                      )}
                      {project.liveUrl && (
                        <a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold transition"
                        >
                          Demo ↗
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4 line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(project.tech || []).slice(0, 4).map((techItem) => (
                      <span 
                        key={techItem} 
                        className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono"
                      >
                        {techItem}
                      </span>
                    ))}
                    {(project.tech || []).length > 4 && (
                      <span className="px-1.5 py-0.5 rounded bg-slate-800/60 text-slate-500 text-[10px] font-mono">
                        +{(project.tech || []).length - 4}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => toggleExpand(project.id)}
                    className="w-full py-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-medium transition flex items-center justify-center gap-1 border border-slate-700/50"
                  >
                    <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                    <svg 
                      className={`w-3.5 h-3.5 transform transition-transform ${isExpanded ? "rotate-180" : ""}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pt-3 mt-3 border-t border-zinc-800/80 text-xs"
                      >
                        {project.architecture && (
                          <div className="mb-2 p-2 rounded bg-slate-950/60 border border-zinc-800/60 font-mono text-[11px] text-zinc-400">
                            <strong className="text-emerald-300">Flow:</strong> {project.architecture}
                          </div>
                        )}

                        {project.highlights && (
                          <ul className="space-y-1 text-zinc-400 list-disc list-inside text-[11px]">
                            {project.highlights.map((h, idx) => (
                              <li key={idx}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
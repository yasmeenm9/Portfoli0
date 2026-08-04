import React from 'react';
import { motion } from 'framer-motion';

export default function MicroProjects({ initialMicroProjects = [] }) {
  // Fallback data if API payload is empty
  const defaultMicroProjects = [
    {
      id: "crop-health",
      title: "Smart Crop Health Analyzer",
      tag: "Machine Learning",
      tech: ["Python", "TensorFlow Lite", "Flask", "NumPy", "HTML/CSS"],
      summary: "Deep learning prototype detecting leaf diseases in Potato and Tomato crops using TFLite with automated treatment suggestions.",
      linkText: "View Repository ↗",
      linkUrl: "https://github.com/yasmeenm9/smart-crop-health-analyzer"
    },
    {
      id: "data-analytics",
      title: "Data Analytics & Interactive Dashboards",
      tag: "Data Analytics",
      tech: ["Power BI", "Tableau", "MS Excel", "Data Cleaning"],
      summary: "Exploratory analytics suite processing 100k+ row datasets in Excel to build interactive Power BI and Tableau dashboards across social media, HR attrition, and sales performance.",
      linkText: "View Repository ↗",
      linkUrl: "https://github.com/yasmeenm9/data_dashboards"
    }
  ];

  const list = initialMicroProjects && initialMicroProjects.length > 0 
    ? initialMicroProjects 
    : defaultMicroProjects;

  return (
    <section id="micro-projects" className="py-16 px-6 max-w-5xl mx-auto border-t border-slate-800/80">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
            Mini-Projects
          </h2>
          <p className="text-slate-400 text-xs md:text-sm">
            Data exploratory Array, and ML experiments.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition flex flex-col justify-between shadow-md"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {item.tag || "Prototype"}
                  </span>

                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-slate-400 hover:text-white transition flex items-center gap-1"
                    >
                      {item.linkText || "View Code ↗"}
                    </a>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {item.summary}
                </p>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
                {(item.tech || []).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 text-[10px] font-mono border border-slate-700/50"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
import React from 'react';
import { motion } from 'framer-motion';

export default function Education({ initialEducation = [] }) {
  const educationList = initialEducation.length > 0 ? initialEducation : [
    {
      id: 1,
      title: "Bachelor of Technology",
      duration: "2023 – 2027",
      subtitle: " Computer Science & Engineering | GRIET"
    },
    {
      id: 2,
      title: "Intermediate (10+2)",
      duration: "2021 – 2023",
      subtitle: "MPC | Sri Chaitanya Junior Kalasala"
    },
    {
      id: 3,
      title: "Secondary Schooling",
      duration: "2021",
      subtitle: "Geetanjali Vidyalaya High School"
    }
  ];

  return (
    <section id="education" className="py-12 px-6 max-w-6xl mx-auto border-t border-slate-800/60">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
          Education
        </h2>

        {/* Forced 3-Column Side-by-Side Flex Layout */}
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          {educationList.map((item) => (
            <div 
              key={item.id} 
              className="flex-1 p-5 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700/60 transition shadow-sm flex flex-col justify-between min-w-0"
            >
              <div className="flex justify-between items-start gap-2 mb-3">
                <h3 className="text-sm font-bold text-slate-100 truncate">
                  {item.title || item.degree}
                </h3>
                <span className="text-xs font-mono text-indigo-400 shrink-0">
                  {item.duration}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">
                {item.subtitle || item.institution}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
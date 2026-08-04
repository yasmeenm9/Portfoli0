import React from 'react';

export default function Footer({ contactData }) {
  const email = contactData?.email || "yasmeen129m@gmail.com";
  const phone = contactData?.phone || "+91 9491929256";

  return (
    <footer id="contact" className="mt-24 border-t border-zinc-800/80 bg-zinc-950/40 py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Subtle Heading & Subtext */}
        <div className="text-center md:text-left">
          <h3 className="text-base font-bold text-slate-200">
            Let's Connect
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Open to software engineering roles, AI projects, and collaborations.
          </p>
        </div>

        {/* Minimalist Contact Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono">
          <a
            href={`mailto:${email}`}
            className="text-slate-300 hover:text-emerald-400 transition flex items-center gap-2"
          >
            <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{email}</span>
          </a>

          <a
            href={`tel:${phone}`}
            className="text-slate-300 hover:text-emerald-400 transition flex items-center gap-2"
          >
            <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>{phone}</span>
          </a>
        </div>
      </div>

      {/* Low-Key Copyright Bar */}
      <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-zinc-800/40 text-center text-[11px] font-mono text-slate-500">
        © {new Date().getFullYear()} Mohammed Yasmeen. Built with Astro, React & Express.
      </div>
    </footer>
  );
}
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="relative py-24 lg:py-32 overflow-hidden"
      ref={ref}
    >
      {/* Background gradient orbs */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950 to-navy-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-mint-500/15 blur-[120px]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-mint-500/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-mint-400 animate-pulse" aria-hidden="true" />
          <span className="text-xs font-medium tracking-widest uppercase text-mint-400">
            今すぐ始める
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          id="cta-heading"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.08] mb-6"
        >
          あなたの「考える時間」を
          <br />
          <span className="text-gradient-mint">Flowmintが守る。</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          クレジットカード不要。導入わずか5分。
          14日間のフルトライアルで、業務改革の手応えを実感してください。
        </motion.p>

        {/* CTA form area */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
        >
          <label htmlFor="cta-email" className="sr-only">
            メールアドレス
          </label>
          <input
            id="cta-email"
            type="email"
            placeholder="your@company.com"
            className="flex-1 px-5 py-3.5 rounded-xl glass border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-mint-500/50 focus:ring-1 focus:ring-mint-500/30 transition-all"
            aria-label="メールアドレスを入力"
          />
          <button
            type="button"
            className="px-6 py-3.5 rounded-xl bg-gradient-cta text-white font-semibold text-sm glow-mint hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-400"
          >
            無料で試す →
          </button>
        </motion.div>

        {/* Assurances */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-slate-500"
        >
          {[
            "クレジットカード不要",
            "14日間フルトライアル",
            "いつでもキャンセル可能",
          ].map((item) => (
            <span key={item} className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-mint-500" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path fillRule="evenodd" d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" clipRule="evenodd" />
              </svg>
              {item}
            </span>
          ))}
        </motion.div>

        {/* Partner logos placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 pt-10 border-t border-white/8"
        >
          <p className="text-xs text-slate-600 mb-6 uppercase tracking-widest">連携ツール</p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {["Slack", "Teams", "Notion", "Google", "Zoom"].map((tool) => (
              <span
                key={tool}
                className="text-slate-600 text-sm font-medium hover:text-slate-400 transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

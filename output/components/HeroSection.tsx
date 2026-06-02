"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="ヒーロー"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
    >
      {/* Background orbs — higgsfield風の背景グロー */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {/* Primary mint orb (top-center) */}
        <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-mint-500/18 blur-[120px] animate-glow-pulse" />
        {/* Secondary orb (bottom-right accent) */}
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[400px] rounded-full bg-mint-700/12 blur-[100px]" />
        {/* Dark vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/0 via-navy-950/0 to-navy-950" />
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-mint-400 animate-pulse" aria-hidden="true" />
          <span className="text-xs font-medium tracking-widest uppercase text-mint-400">
            AI業務支援ツール — Flowmint
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
        >
          <span className="text-white">考える時間を、</span>
          <br />
          <span className="text-gradient-mint">取り戻す。</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          議事録の作成、資料の生成、タスクの振り分け—
          <br className="hidden sm:block" />
          面倒な定型業務をAIが全自動化。
          あなたは本質的な判断だけに集中できる。
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#cta"
            className="px-8 py-4 rounded-xl bg-gradient-cta text-white font-semibold text-base glow-mint hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-400 w-full sm:w-auto"
          >
            14日間 無料で試す →
          </a>
          <a
            href="#features"
            className="px-8 py-4 rounded-xl glass glass-hover border border-white/10 text-white font-medium text-base transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40 w-full sm:w-auto"
          >
            機能を見る
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-500"
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-mint-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            クレジットカード不要
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-mint-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            導入5分
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-mint-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            既存ツールと連携
          </span>
        </motion.div>

        {/* Hero visual — dashboard mockup */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={5}
          className="mt-20 relative mx-auto max-w-4xl animate-float"
        >
          {/* Glow beneath card */}
          <div
            aria-hidden="true"
            className="absolute inset-x-16 bottom-0 h-24 bg-mint-500/20 blur-3xl rounded-full"
          />
          {/* Dashboard card */}
          <div className="relative glass rounded-2xl border border-mint-500/20 overflow-hidden shadow-2xl">
            {/* Top bar */}
            <div className="flex items-center gap-2 px-5 py-3 border-b border-white/8 bg-white/3">
              <span className="w-3 h-3 rounded-full bg-red-500/60" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-mint-500/60" aria-hidden="true" />
              <span className="flex-1 text-center text-xs text-slate-500">Flowmint — ダッシュボード</span>
            </div>
            {/* Mockup content */}
            <div className="p-6 grid grid-cols-3 gap-4 min-h-[260px]">
              {/* Sidebar */}
              <div className="col-span-1 space-y-2">
                {["議事録", "資料生成", "タスク", "レポート"].map((item, i) => (
                  <div
                    key={item}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      i === 0
                        ? "bg-mint-500/20 text-mint-300 border border-mint-500/30"
                        : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
              {/* Main panel */}
              <div className="col-span-2 space-y-3">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-3 w-28 rounded bg-white/10" />
                  <div className="h-6 w-20 rounded-full bg-mint-500/20 border border-mint-500/30 flex items-center justify-center">
                    <span className="text-[10px] text-mint-400 font-medium">生成中...</span>
                  </div>
                </div>
                {[70, 50, 80, 40, 60].map((w, i) => (
                  <div key={i} className="h-2.5 rounded-full bg-white/8" style={{ width: `${w}%` }} />
                ))}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { label: "議事録", val: "12件", color: "mint" },
                    { label: "タスク", val: "47件", color: "teal" },
                    { label: "削減時間", val: "32h", color: "mint" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/5 rounded-lg p-2.5 text-center">
                      <div className="text-lg font-bold text-mint-400">{stat.val}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        aria-hidden="true"
      >
        <span className="text-xs text-slate-600">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent" />
      </motion.div>
    </section>
  );
}

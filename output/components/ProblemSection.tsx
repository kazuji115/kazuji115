"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const problems = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "会議のたびに\n議事録整理で1時間消える",
    body:
      "会議が終わるたびに手動でメモを整理、参加者への共有、課題のピックアップ…。本来の業務より事務作業に追われていませんか？",
    stat: "平均 週4.2h",
    statLabel: "議事録に費やす時間",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    title: "提案資料の作成に\n丸一日かかる",
    body:
      "構成を考え、情報を集め、スライドを作る。この繰り返しに追われ、肝心な「戦略を考える時間」がどんどん圧迫されていませんか？",
    stat: "平均 1.5日",
    statLabel: "資料作成にかかる時間",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
    title: "タスクの抜け漏れで\nメンバーとの認識がずれる",
    body:
      "会議で決まったことが実行されない、担当者が不明確なまま時間だけが経つ。タスク管理の徹底が、また新たな業務になっていませんか？",
    stat: "62%",
    statLabel: "タスク漏れを経験した管理職の割合",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function ProblemSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="relative py-24 lg:py-32"
    >
      {/* Subtle separator */}
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-mint-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-4"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-mint-500">
            こんな悩みはありませんか？
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          id="problem-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white mb-4 tracking-tight"
        >
          経営者の時間は
          <br />
          <span className="text-gradient-mint">定型業務</span>に奪われている
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-center text-base sm:text-lg max-w-2xl mx-auto mb-16"
        >
          50〜300名規模の企業経営者・管理職が抱える、リアルな時間浪費の実態。
        </motion.p>

        {/* Cards */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {problems.map((p) => (
            <motion.article
              key={p.title}
              variants={cardVariants}
              className="group glass glass-hover rounded-2xl border border-white/10 p-7 flex flex-col gap-5 cursor-default"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-mint-500/15 border border-mint-500/25 flex items-center justify-center text-mint-400 group-hover:bg-mint-500/20 group-hover:border-mint-500/40 transition-all duration-300">
                {p.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white leading-snug whitespace-pre-line">
                {p.title}
              </h3>

              {/* Body */}
              <p className="text-sm text-slate-400 leading-relaxed flex-1">
                {p.body}
              </p>

              {/* Stat */}
              <div className="pt-4 border-t border-white/8">
                <div className="text-2xl font-bold text-mint-400">{p.stat}</div>
                <div className="text-xs text-slate-500 mt-0.5">{p.statLabel}</div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

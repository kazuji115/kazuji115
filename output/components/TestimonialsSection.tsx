"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    quote:
      "会議後の議事録作成に毎回1〜2時間かかっていましたが、Flowmintの導入で5分で完了するようになりました。その時間を戦略思考に充てられるようになり、意思決定のスピードが格段に上がっています。",
    name: "田中 智也",
    role: "代表取締役CEO",
    company: "株式会社アクセルリンク（従業員数 120名）",
    avatar: "T",
    result: "週8時間の削減",
    resultDetail: "議事録・資料作成の工数",
  },
  {
    quote:
      "部門間の情報共有が属人化していた課題を、Flowmintのタスク自動振り分け機能が解決してくれました。誰が何をすべきか一目でわかるので、フォローアップのための会議が激減しました。",
    name: "鈴木 美保",
    role: "経営企画部 部長",
    company: "有限会社ベルクデザイン（従業員数 80名）",
    avatar: "S",
    result: "フォロー会議 70%削減",
    resultDetail: "タスク管理の自動化による効果",
  },
  {
    quote:
      "資料作成が苦手でしたが、テーマを入力するだけで骨格を作ってくれるので、私でも質の高い提案書を短時間で仕上げられます。顧客からのフィードバックも以前より格段に良くなりました。",
    name: "山本 健太",
    role: "営業部 マネージャー",
    company: "株式会社フューチャーネクスト（従業員数 200名）",
    avatar: "Y",
    result: "提案書作成 1/5の時間",
    resultDetail: "1.5日 → 半日以下",
  },
];

const stats = [
  { value: "94%", label: "導入後の継続率" },
  { value: "32h", label: "平均月間削減時間" },
  { value: "5分", label: "平均セットアップ時間" },
  { value: "300社+", label: "導入企業数" },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative py-24 lg:py-32"
    >
      {/* Top separator */}
      <div aria-hidden="true" className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-mint-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-widest uppercase text-mint-500"
          >
            導入事例
          </motion.span>
          <motion.h2
            id="testimonials-heading"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            導入した経営者・管理職の
            <br />
            <span className="text-gradient-mint">リアルな声</span>
          </motion.h2>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass rounded-xl p-5 text-center border border-white/8"
            >
              <div className="text-3xl font-bold text-mint-400">{s.value}</div>
              <div className="text-xs text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i + 0.3 }}
              className="glass rounded-2xl border border-white/10 p-7 flex flex-col gap-5 hover:border-mint-500/25 transition-all duration-300"
            >
              {/* Quote mark */}
              <svg
                className="w-8 h-8 text-mint-500/40"
                fill="currentColor"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H7.101C7.563 11.667 9.067 10 11 9.5L10 8zm16 0c-3.314 0-6 2.686-6 6v10h10V14h-6.899C23.563 11.667 25.067 10 27 9.5L26 8z" />
              </svg>

              <blockquote className="text-sm text-slate-300 leading-relaxed flex-1">
                {t.quote}
              </blockquote>

              {/* Result badge */}
              <div className="px-3 py-2 rounded-lg bg-mint-500/10 border border-mint-500/20 inline-flex flex-col">
                <span className="text-mint-400 font-bold text-sm">{t.result}</span>
                <span className="text-slate-500 text-[10px]">{t.resultDetail}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                <div
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-mint-500/40 to-mint-700/40 border border-mint-500/30 flex items-center justify-center text-mint-300 font-bold text-sm flex-shrink-0"
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                  <div className="text-xs text-slate-600">{t.company}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

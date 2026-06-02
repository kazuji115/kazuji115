"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    id: "minutes",
    tag: "01 — 議事録自動生成",
    title: "会議が終わったら\nすぐ議事録が完成",
    description:
      "会議音声をリアルタイムで文字起こし・要約。発言者ごとの整理、決定事項・宿題事項の自動抽出、関係者へのメール配信まで、ワンクリックで完了します。",
    benefits: ["音声→テキスト変換（日本語対応）", "要約・決定事項の自動抽出", "Slack / Teamsへ即時共有"],
    visual: (
      <div className="p-6 space-y-3">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-mint-500/20">
          <div className="w-8 h-8 rounded-full bg-mint-500/20 flex items-center justify-center text-mint-400 text-xs font-bold flex-shrink-0">A</div>
          <div className="space-y-1 flex-1">
            <div className="h-2 w-3/4 rounded bg-white/15" />
            <div className="h-2 w-1/2 rounded bg-white/8" />
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/8">
          <div className="w-8 h-8 rounded-full bg-navy-800 flex items-center justify-center text-slate-400 text-xs font-bold flex-shrink-0">B</div>
          <div className="space-y-1 flex-1">
            <div className="h-2 w-2/3 rounded bg-white/15" />
            <div className="h-2 w-2/5 rounded bg-white/8" />
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-mint-500/10 border border-mint-500/25">
          <div className="text-[10px] text-mint-400 font-semibold mb-2">✓ 決定事項を自動抽出中...</div>
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-mint-500/30" />
            <div className="h-1.5 w-4/5 rounded bg-mint-500/20" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "docs",
    tag: "02 — 資料自動生成",
    title: "アイデアを入力するだけで\nスライドが完成",
    description:
      "テーマと要点を入力するだけで、構成・デザイン・コンテンツをAIが生成。提案書、報告書、週次レポートを数分で仕上げます。テンプレートは業種・目的別に豊富にご用意。",
    benefits: ["テーマ入力→スライド自動生成", "業種別・目的別テンプレート", "PowerPoint / Google Slides出力"],
    visual: (
      <div className="p-6 space-y-3">
        <div className="aspect-video rounded-lg bg-white/5 border border-white/10 overflow-hidden relative">
          <div className="absolute inset-0 p-4 flex flex-col gap-2">
            <div className="h-3 w-1/2 rounded bg-mint-400/40" />
            <div className="h-2 w-3/4 rounded bg-white/15" />
            <div className="h-2 w-2/3 rounded bg-white/10" />
            <div className="flex-1 flex items-end gap-1">
              {[60, 80, 45, 90, 70, 55].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-mint-500/40"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">生成済み: 8スライド</span>
          <span className="text-mint-400 font-medium">完了 ✓</span>
        </div>
      </div>
    ),
  },
  {
    id: "tasks",
    tag: "03 — タスク自動振り分け",
    title: "誰が何をするか\nAIが即座に整理",
    description:
      "会議・資料の内容から、タスク・担当者・期日を自動で抽出し、各メンバーに割り当て。Jira、Notion、Asanaへの自動連携で、タスク入力の手間をゼロにします。",
    benefits: ["発言・テキストからタスク自動生成", "担当者・期日の自動割り当て", "外部ツール連携（Notion/Jira等）"],
    visual: (
      <div className="p-6 space-y-2">
        {[
          { name: "田中", task: "提案書の修正", due: "明日", done: true },
          { name: "鈴木", task: "クライアント確認", due: "今週", done: false },
          { name: "山田", task: "予算資料の作成", due: "来週", done: false },
        ].map((t, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 p-3 rounded-lg border ${
              t.done
                ? "bg-mint-500/10 border-mint-500/25"
                : "bg-white/4 border-white/8"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                t.done ? "bg-mint-500 border-mint-500" : "border-slate-600"
              }`}
            >
              {t.done && (
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 12 12">
                  <path d="M10 3L5 8.5 2 5.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-white truncate">{t.task}</div>
              <div className="text-[10px] text-slate-500">{t.name} · {t.due}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
];

export default function FeaturesSection() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative py-24 lg:py-32"
    >
      {/* Background accent */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[-20%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-mint-900/20 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-widest uppercase text-mint-500"
          >
            主要機能
          </motion.span>
          <motion.h2
            id="features-heading"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            3つの自動化で
            <br />
            <span className="text-gradient-mint">業務の流れが変わる</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-slate-400 text-base sm:text-lg max-w-xl mx-auto"
          >
            議事録・資料・タスク。この3つをFlowmintに任せることで、
            チーム全体の生産性が劇的に向上します。
          </motion.p>
        </div>

        {/* Feature tabs */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
          {/* Tab list */}
          <div
            role="tablist"
            aria-label="機能タブ"
            className="lg:w-80 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
          >
            {features.map((f, i) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={active === i}
                aria-controls={`feature-panel-${f.id}`}
                id={`feature-tab-${f.id}`}
                onClick={() => setActive(i)}
                className={`group flex-shrink-0 lg:flex-shrink text-left px-5 py-4 rounded-xl border transition-all duration-200 ${
                  active === i
                    ? "bg-mint-500/15 border-mint-500/40 glow-mint-sm"
                    : "glass glass-hover border border-white/10"
                }`}
              >
                <span className={`text-xs font-semibold tracking-wide ${active === i ? "text-mint-400" : "text-slate-500"}`}>
                  {f.tag.split("—")[0].trim()}
                </span>
                <p className={`text-sm font-medium mt-1 whitespace-pre-line ${active === i ? "text-white" : "text-slate-400"}`}>
                  {f.tag.split("—")[1]?.trim()}
                </p>
              </button>
            ))}
          </div>

          {/* Panel */}
          <div className="flex-1 min-w-0 relative">
            {features.map((f, i) => (
              <motion.div
                key={f.id}
                id={`feature-panel-${f.id}`}
                role="tabpanel"
                aria-labelledby={`feature-tab-${f.id}`}
                aria-hidden={active !== i}
                initial={{ opacity: 0, x: 20 }}
                animate={active === i ? { opacity: 1, x: 0, pointerEvents: "auto" } : { opacity: 0, x: 20, pointerEvents: "none" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={`glass rounded-2xl border border-white/10 overflow-hidden ${active !== i ? "absolute inset-0" : "relative"}`}
              >
                <div className="grid md:grid-cols-2">
                  {/* Text side */}
                  <div className="p-8 flex flex-col justify-center gap-5">
                    <span className="text-xs font-semibold text-mint-500 tracking-widest uppercase">
                      {f.tag}
                    </span>
                    <h3 className="text-2xl font-bold text-white leading-snug whitespace-pre-line">
                      {f.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {f.description}
                    </p>
                    <ul className="space-y-2" aria-label="主な特徴">
                      {f.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-sm text-slate-300">
                          <svg className="w-4 h-4 text-mint-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Visual side */}
                  <div className="border-t md:border-t-0 md:border-l border-white/8 bg-navy-950/50">
                    {f.visual}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

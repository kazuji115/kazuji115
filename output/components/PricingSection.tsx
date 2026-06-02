"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const plans = [
  {
    name: "スタータープラン",
    price: { monthly: "9,800", annual: "7,800" },
    unit: "円 / 月",
    description: "小規模チームの業務効率化スタートに",
    highlight: false,
    badge: null,
    features: [
      "議事録自動生成（月20件まで）",
      "資料生成（月10件まで）",
      "タスク自動振り分け",
      "Slack連携",
      "メールサポート",
      "3名まで利用可能",
    ],
    cta: "14日間無料で試す",
  },
  {
    name: "スタンダードプラン",
    price: { monthly: "24,800", annual: "19,800" },
    unit: "円 / 月",
    description: "中小企業の本格的な業務自動化に",
    highlight: true,
    badge: "最も選ばれています",
    features: [
      "議事録自動生成（無制限）",
      "資料生成（無制限）",
      "タスク自動振り分け（無制限）",
      "Slack / Teams / Notion連携",
      "優先メール・チャットサポート",
      "20名まで利用可能",
      "レポート・分析ダッシュボード",
    ],
    cta: "14日間無料で試す",
  },
  {
    name: "エンタープライズ",
    price: { monthly: "お問合せ", annual: "お問合せ" },
    unit: "",
    description: "大規模組織・カスタム要件に対応",
    highlight: false,
    badge: null,
    features: [
      "スタンダードの全機能",
      "SSO / SAML対応",
      "API連携・カスタム開発",
      "専任カスタマーサクセス",
      "SLA保証",
      "無制限ユーザー",
      "オンプレミス対応",
    ],
    cta: "お問い合わせ",
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative py-24 lg:py-32"
    >
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-mint-500/30 to-transparent" />
        <div className="absolute right-[-15%] top-1/3 w-[500px] h-[500px] rounded-full bg-mint-900/15 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-widest uppercase text-mint-500"
          >
            料金プラン
          </motion.span>
          <motion.h2
            id="pricing-heading"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            シンプルな料金体系
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-slate-400 max-w-xl mx-auto"
          >
            すべてのプランで14日間の無料トライアルをご利用いただけます。
          </motion.p>

          {/* Billing toggle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 inline-flex items-center gap-3 glass rounded-full px-2 py-1.5 border border-white/10"
          >
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                !annual ? "bg-white/10 text-white" : "text-slate-500 hover:text-slate-300"
              }`}
              aria-pressed={!annual}
            >
              月払い
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                annual ? "bg-mint-500/20 text-mint-300 border border-mint-500/30" : "text-slate-500 hover:text-slate-300"
              }`}
              aria-pressed={annual}
            >
              年払い
              <span className="text-[10px] bg-mint-500/30 text-mint-300 px-1.5 py-0.5 rounded-full font-semibold">
                20%OFF
              </span>
            </button>
          </motion.div>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i + 0.2 }}
              className={`relative flex flex-col rounded-2xl border p-7 transition-all duration-300 ${
                plan.highlight
                  ? "bg-mint-500/10 border-mint-500/50 glow-mint"
                  : "glass border border-white/10 hover:border-white/20"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-cta text-white text-xs font-semibold whitespace-nowrap">
                  {plan.badge}
                </div>
              )}

              {/* Plan name & description */}
              <div className="mb-6">
                <h3 className={`text-lg font-bold mb-1 ${plan.highlight ? "text-mint-300" : "text-white"}`}>
                  {plan.name}
                </h3>
                <p className="text-sm text-slate-500">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  {plan.price.monthly !== "お問合せ" ? (
                    <>
                      <span className="text-4xl font-bold text-white">
                        {annual ? plan.price.annual : plan.price.monthly}
                      </span>
                      <span className="text-sm text-slate-500">{plan.unit}</span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-white">お問い合わせ</span>
                  )}
                </div>
                {plan.price.monthly !== "お問合せ" && annual && (
                  <p className="text-xs text-mint-500 mt-1">
                    年払いで月あたり {parseInt(plan.price.monthly.replace(",","")) - parseInt(plan.price.annual.replace(",",""))}円お得
                  </p>
                )}
              </div>

              {/* CTA */}
              <a
                href="#cta"
                className={`block text-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  plan.highlight
                    ? "bg-gradient-cta text-white glow-mint-sm hover:opacity-90 hover:scale-105 focus-visible:outline-mint-400"
                    : "glass border border-white/15 text-white hover:border-mint-500/30 hover:text-mint-300 focus-visible:outline-white/40"
                }`}
              >
                {plan.cta}
              </a>

              {/* Features */}
              <ul className="mt-7 space-y-3" aria-label={`${plan.name}の機能`}>
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <svg
                      className="w-4 h-4 text-mint-500 flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-300">{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* FAQ note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-10 text-center text-sm text-slate-500"
        >
          ご不明な点は{" "}
          <a href="#cta" className="text-mint-400 hover:text-mint-300 underline underline-offset-2">
            お気軽にお問い合わせ
          </a>
          ください。導入前の無料相談も承っております。
        </motion.p>
      </div>
    </section>
  );
}

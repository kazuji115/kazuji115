const footerLinks = {
  プロダクト: [
    { label: "機能", href: "#features" },
    { label: "料金プラン", href: "#pricing" },
    { label: "ロードマップ", href: "#" },
    { label: "更新情報", href: "#" },
  ],
  サポート: [
    { label: "ヘルプセンター", href: "#" },
    { label: "ドキュメント", href: "#" },
    { label: "お問い合わせ", href: "#cta" },
    { label: "導入相談", href: "#cta" },
  ],
  会社情報: [
    { label: "会社概要", href: "#" },
    { label: "採用情報", href: "#" },
    { label: "プレスキット", href: "#" },
    { label: "ブログ", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer aria-label="フッター" className="relative border-t border-white/8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <a
              href="#"
              className="inline-flex items-center gap-2 mb-4"
              aria-label="Flowmint トップへ"
            >
              <span
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-mint-400 to-mint-600 flex items-center justify-center"
                aria-hidden="true"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 9C3 5.686 5.686 3 9 3s6 2.686 6 6-2.686 6-6 6"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9 6v3l2 1.5"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-lg font-bold text-white">
                Flow<span className="text-gradient-mint">mint</span>
              </span>
            </a>
            <p className="text-sm text-slate-500 leading-relaxed">
              議事録・資料・タスクをAIが自動化。
              経営者の「考える時間」を取り戻す業務支援ツール。
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-5">
              {[
                { label: "Twitter/X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.735-8.835L1.254 2.25H8.08l4.259 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                { label: "LinkedIn", path: "M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM6.5 6.5h-2v7h2v-7zm-1-2.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zM9.5 9.412c.136-.37.463-.912 1.147-.912.725 0 .853.632.853 1.373V13.5h2v-3.786c0-1.835-.862-2.714-2.077-2.714-.87 0-1.515.498-1.923 1.114V6.5h-2v7h2V9.412z" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="w-8 h-8 rounded-lg glass border border-white/10 flex items-center justify-center text-slate-500 hover:text-mint-400 hover:border-mint-500/30 transition-all duration-200"
                  aria-label={s.label}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <nav key={category} aria-label={`${category}リンク`}>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
                {category}
              </h3>
              <ul className="space-y-3" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-500 hover:text-mint-400 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <span>© 2025 Flowmint Inc. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">プライバシーポリシー</a>
            <a href="#" className="hover:text-slate-400 transition-colors">利用規約</a>
            <a href="#" className="hover:text-slate-400 transition-colors">特定商取引法</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

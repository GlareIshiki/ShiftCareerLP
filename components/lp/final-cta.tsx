"use client"

import { AnimatedSection } from "./animated-section"

export function FinalCTA() {
  return (
    <AnimatedSection className="bg-gradient-to-b from-[var(--color-orange-main)] to-[var(--color-orange-sub)] px-4 py-12 text-center">
      <h2 className="text-xl font-bold text-white mb-2 text-balance">
        {"あなたの理想のキャリア、一緒に見つけませんか？"}
      </h2>
      <p className="text-sm text-white/80 mb-6">
        {"まずは無料キャリア相談から"}
      </p>
      <div className="mb-6">
        <span className="text-4xl font-bold text-white font-mono">{"完全無料"}</span>
      </div>
      <button
        className="w-full md:max-w-[480px] h-[60px] rounded-xl bg-white text-[var(--color-orange-main)] font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg cursor-pointer"
        onClick={() => {
          const el = document.getElementById("pricing")
          if (el) el.scrollIntoView({ behavior: "smooth" })
        }}
      >
        {"無料キャリア相談を予約する ▶"}
      </button>
      <p className="text-xs text-white/70 mt-4 leading-relaxed">
        {"＊完全無料 ＊オンライン対応 ＊秘密厳守"}
      </p>
    </AnimatedSection>
  )
}

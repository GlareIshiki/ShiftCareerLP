"use client"

import { AnimatedSection } from "./animated-section"
import { SectionTitle } from "./section-title"
import { CTAButton } from "./cta-button"
import { Sparkles } from "lucide-react"

export function PricingSection() {
  return (
    <AnimatedSection
      id="pricing"
      className="bg-gradient-to-b from-[var(--color-orange-light)] to-[#FFF0E0] px-4 py-10"
    >
      <SectionTitle>{"無料キャリア相談のご案内"}</SectionTitle>

      {/* Online consultation plan */}
      <div className="relative bg-white rounded-2xl shadow-lg p-6 mb-6 border-2 border-[var(--color-orange-main)] md:max-w-[480px] md:mx-auto">
        {/* Ribbon */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-[var(--color-orange-main)] text-white text-xs font-bold px-4 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          {"おすすめ！"}
        </div>

        <h3 className="text-center font-bold text-[var(--color-text)] mt-2 mb-4">{"オンライン面談"}</h3>

        <div className="text-center mb-2">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-[var(--color-orange-main)] font-mono">{"完全無料"}</span>
          </div>
          <span className="text-2xl font-bold text-[var(--color-orange-main)] font-mono">{"¥0"}</span>
        </div>

        <p className="text-center text-sm text-[var(--color-text-sub)] mb-4">{"所要時間 約60分"}</p>

        <ul className="flex flex-col gap-2 text-sm text-[var(--color-text)] mb-5">
          {["来社不要・オンライン完結", "土日祝も対応可", "服装自由・カメラOFF可"].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[var(--color-orange-light)] flex items-center justify-center text-xs text-[var(--color-orange-main)]">
                {"✓"}
              </span>
              {item}
            </li>
          ))}
        </ul>

        <CTAButton text="オンライン面談を予約する" showBadge={false} />
      </div>

      {/* Phone consultation */}
      <div className="bg-[var(--color-bg-gray)] rounded-xl p-5 md:max-w-[480px] md:mx-auto">
        <h3 className="text-center font-bold text-[var(--color-text-sub)] mb-3">{"電話相談"}</h3>
        <p className="text-center text-sm text-[var(--color-text)] font-bold">{"30分の簡易ヒアリング"}</p>
        <p className="text-xs text-[var(--color-text-sub)] text-center mt-1">{"まずは気軽にお話しませんか？"}</p>
      </div>
    </AnimatedSection>
  )
}

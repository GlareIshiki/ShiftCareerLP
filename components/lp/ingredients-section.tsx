"use client"

import { AnimatedSection } from "./animated-section"
import { SectionTitle } from "./section-title"

const steps = [
  {
    number: 1,
    title: "無料カウンセリング（60分）",
    desc: "キャリアの棚卸し、希望条件のヒアリング",
  },
  {
    number: 2,
    title: "求人のご紹介",
    desc: "非公開求人含む厳選企業をご提案",
  },
  {
    number: 3,
    title: "書類添削・面接対策",
    desc: "レジュメ添削、模擬面接で徹底準備",
  },
  {
    number: 4,
    title: "面接〜内定",
    desc: "日程調整、条件交渉もお任せ",
  },
  {
    number: 5,
    title: "入社後フォロー",
    desc: "入社後3ヶ月間のフォローアップ面談",
  },
]

export function IngredientsSection() {
  return (
    <AnimatedSection className="bg-[var(--color-bg-gray)] px-4 py-10">
      <SectionTitle>{"サポートの流れ"}</SectionTitle>
      <div className="flex flex-col gap-0 md:max-w-[480px] md:mx-auto">
        {steps.map((step, i) => (
          <div key={step.number} className="flex gap-4">
            {/* Timeline line and circle */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[var(--color-orange-main)] flex items-center justify-center shrink-0 text-white font-bold font-mono text-sm">
                {step.number}
              </div>
              {i < steps.length - 1 && (
                <div className="w-0.5 flex-1 bg-[var(--color-orange-sub)] min-h-[24px]" />
              )}
            </div>
            {/* Content */}
            <div className="pb-6">
              <h3 className="text-sm font-bold text-[var(--color-text)] mb-1">{step.title}</h3>
              <p className="text-xs text-[var(--color-text-sub)] leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  )
}

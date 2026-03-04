"use client"

import { AnimatedSection } from "./animated-section"
import { SectionTitle } from "./section-title"
import { Check } from "lucide-react"

const concerns = [
  "今の仕事、このまま続けていいのかな…",
  "IT業界に興味あるけど、未経験で不安",
  "転職サイトに登録したけど、求人が多すぎて選べない",
  "書類選考がなかなか通らない",
  "年収を上げたいけど、自分の市場価値がわからない",
  "ブラック企業は絶対に避けたい",
]

export function ConcernSection() {
  return (
    <AnimatedSection className="bg-[var(--color-orange-light)] px-4 py-10">
      <SectionTitle>{"こんなお悩みありませんか？"}</SectionTitle>
      <ul className="flex flex-col md:grid md:grid-cols-2 gap-3 mb-6">
        {concerns.map((c, i) => (
          <li key={i} className="flex items-start gap-3 bg-white rounded-lg px-4 py-3 shadow-sm">
            <Check className="w-5 h-5 text-[var(--color-orange-main)] shrink-0 mt-0.5" />
            <span className="text-sm text-[var(--color-text)] leading-relaxed">{c}</span>
          </li>
        ))}
      </ul>
      <p className="text-center text-sm font-bold text-[var(--color-orange-main)] leading-relaxed">
        {"そのお悩み、一人で抱え込まなくて大丈夫です"}
      </p>
    </AnimatedSection>
  )
}

"use client"

import { AnimatedSection } from "./animated-section"
import { SectionTitle } from "./section-title"
import { Building2, Rocket, Server } from "lucide-react"

const companies = [
  {
    icon: Building2,
    name: "大手SIer A社",
    details: "年収500〜800万円 / リモートワーク可 / 残業月20h以下",
  },
  {
    icon: Rocket,
    name: "Web系スタートアップ B社",
    details: "年収450〜700万円 / フルリモート / フレックスタイム",
  },
  {
    icon: Server,
    name: "自社開発 C社",
    details: "年収550〜900万円 / 週3リモート / 副業OK",
  },
]

export function HowToSection() {
  return (
    <AnimatedSection className="bg-white px-4 py-10">
      <SectionTitle>{"紹介先企業の一例"}</SectionTitle>
      <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-6">
        {companies.map((company) => (
          <div key={company.name} className="flex items-start gap-4 bg-[var(--color-orange-light)] rounded-xl p-5">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0">
              <company.icon className="w-6 h-6 text-[var(--color-orange-main)]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--color-text)] mb-1">{company.name}</h3>
              <p className="text-xs text-[var(--color-text-sub)] leading-relaxed">{company.details}</p>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  )
}

"use client"

import { AnimatedSection } from "./animated-section"
import { SectionTitle } from "./section-title"
import { Shield, Lock, UserCheck, Clock } from "lucide-react"

const points = [
  {
    icon: Shield,
    title: "完全無料",
    desc: "求職者の方は一切費用がかかりません。企業からの紹介手数料で運営しています。",
  },
  {
    icon: Lock,
    title: "個人情報厳守",
    desc: "プライバシーマーク取得済み。現職への連絡は一切行いません。",
  },
  {
    icon: UserCheck,
    title: "専任制",
    desc: "担当コンサルタントが最初から最後まで一貫してサポートします。",
  },
  {
    icon: Clock,
    title: "スピード対応",
    desc: "最短1週間で内定獲得の実績あり。急ぎの転職にも対応します。",
  },
]

export function TrustPoints() {
  return (
    <AnimatedSection className="bg-white px-4 py-10">
      <SectionTitle>{"シフトキャリアの安心ポイント"}</SectionTitle>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {points.map((point) => (
          <div key={point.title} className="bg-[var(--color-orange-light)] rounded-xl p-4 flex flex-col items-center text-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <point.icon className="w-5 h-5 text-[var(--color-orange-main)]" />
            </div>
            <h3 className="text-xs font-bold text-[var(--color-text)]">{point.title}</h3>
            <p className="text-[10px] text-[var(--color-text-sub)] leading-relaxed">{point.desc}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  )
}

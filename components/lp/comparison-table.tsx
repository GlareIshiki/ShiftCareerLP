"use client"

import { AnimatedSection } from "./animated-section"
import { SectionTitle } from "./section-title"

const rows = [
  { label: "IT特化度", shiftCareer: "◎ IT専門", a: "△ 総合型", b: "○ IT系あり" },
  { label: "求人数", shiftCareer: "厳選800社", a: "50,000社以上", b: "3,000社" },
  { label: "書類添削", shiftCareer: "◎ 専任が徹底添削", a: "△ テンプレ共有", b: "○ 添削あり" },
  { label: "面接対策", shiftCareer: "◎ 模擬面接3回〜", a: "× なし", b: "○ 1回" },
  { label: "年収交渉", shiftCareer: "◎ 専任が代行", a: "△ アドバイスのみ", b: "× なし" },
  { label: "離職率審査", shiftCareer: "◎ 5%以下のみ", a: "× なし", b: "△ 一部あり" },
  { label: "入社後フォロー", shiftCareer: "◎ 3ヶ月間", a: "× なし", b: "○ 1ヶ月" },
]

export function ComparisonTable() {
  return (
    <AnimatedSection className="bg-white px-4 py-10">
      <SectionTitle>{"他社エージェントとの違い"}</SectionTitle>
      <div className="overflow-x-auto -mx-4 px-4">
        <table className="w-full text-xs border-collapse min-w-[340px]">
          <thead>
            <tr>
              <th className="p-2 text-left text-[var(--color-text-sub)] font-normal bg-[var(--color-bg-gray)] border border-gray-200">{"項目"}</th>
              <th className="p-2 text-center font-bold text-[var(--color-orange-main)] bg-[var(--color-orange-light)] border border-gray-200">{"SHIFT CAREER"}</th>
              <th className="p-2 text-center text-[var(--color-text-sub)] font-normal bg-[var(--color-bg-gray)] border border-gray-200">{"A社"}</th>
              <th className="p-2 text-center text-[var(--color-text-sub)] font-normal bg-[var(--color-bg-gray)] border border-gray-200">{"B社"}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <td className="p-2 text-[var(--color-text)] font-bold bg-[var(--color-bg-gray)] border border-gray-200">{row.label}</td>
                <td className="p-2 text-center font-bold text-[var(--color-orange-main)] bg-[var(--color-orange-light)] border border-gray-200">{row.shiftCareer}</td>
                <td className="p-2 text-center text-[var(--color-text-sub)] bg-white border border-gray-200">{row.a}</td>
                <td className="p-2 text-center text-[var(--color-text-sub)] bg-white border border-gray-200">{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[10px] text-[var(--color-text-sub)] mt-3 text-center">
        {"※2025年12月時点の公開情報に基づく比較です"}
      </p>
    </AnimatedSection>
  )
}

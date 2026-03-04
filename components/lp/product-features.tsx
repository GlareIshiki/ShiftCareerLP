"use client"

import { AnimatedSection } from "./animated-section"
import { SectionTitle } from "./section-title"
import { Monitor, FileCheck, TrendingUp } from "lucide-react"

export function ProductFeatures() {
  return (
    <AnimatedSection className="bg-white px-4 md:px-10 py-10">
      <SectionTitle>{"シフトキャリアが選ばれる3つの理由"}</SectionTitle>

      <div className="md:grid md:grid-cols-3 md:gap-8">
        {/* Reason 1 */}
        <div className="mb-8 md:mb-0">
          <div className="flex md:flex-col items-center gap-3 mb-3">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[var(--color-orange-light)] flex items-center justify-center shrink-0">
              <Monitor className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-orange-main)]" />
            </div>
            <h3 className="text-base font-bold text-[var(--color-text)] md:text-center">
              {"IT業界に特化した"}
              <br />
              {"専門コンサルタント"}
            </h3>
          </div>
          <p className="text-sm text-[var(--color-text-sub)] leading-relaxed ml-[60px] md:ml-0 md:text-center">
            {"大手SIer、Web系スタートアップ、自社開発企業まで、IT業界の求人に精通。あなたのスキルと希望にマッチした企業を厳選してご紹介します。"}
          </p>
          <p className="text-xs text-[var(--color-text-sub)] mt-1 ml-[60px] md:ml-0 md:text-center">
            {"※ 紹介企業の離職率5%以下を厳格に審査"}
          </p>
        </div>

        {/* Reason 2 */}
        <div className="mb-8 md:mb-0">
          <div className="flex md:flex-col items-center gap-3 mb-3">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[var(--color-orange-light)] flex items-center justify-center shrink-0">
              <FileCheck className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-orange-main)]" />
            </div>
            <h3 className="text-base font-bold text-[var(--color-text)] md:text-center">
              {"書類通過率3倍の"}
              <br />
              {"レジュメ添削"}
            </h3>
          </div>
          <p className="text-sm text-[var(--color-text-sub)] leading-relaxed ml-[60px] md:ml-0 md:text-center">
            {"業界経験豊富なコンサルタントが、職務経歴書を徹底添削。企業の採用担当者に刺さるポイントを押さえた書類に仕上げます。"}
          </p>
        </div>

        {/* Reason 3 */}
        <div>
          <div className="flex md:flex-col items-center gap-3 mb-3">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[var(--color-orange-light)] flex items-center justify-center shrink-0">
              <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-orange-main)]" />
            </div>
            <h3 className="text-base font-bold text-[var(--color-text)] md:text-center">
              {"年収アップ率"}
              <br />
              <span className="font-mono text-[var(--color-orange-main)]">{"87%"}</span>
              {"の実績"}
            </h3>
          </div>
          <p className="text-sm text-[var(--color-text-sub)] leading-relaxed ml-[60px] md:ml-0 md:text-center">
            {"適正な市場価値を算出し、年収交渉までサポート。平均年収アップ額は+72万円。妥協しない転職を実現します。"}
          </p>
        </div>
      </div>
    </AnimatedSection>
  )
}

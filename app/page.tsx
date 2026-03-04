"use client"

import { PortfolioBanner } from "@/components/lp/portfolio-banner"
import { HeroSection } from "@/components/lp/hero-section"
import { ConcernSection } from "@/components/lp/concern-section"
import { MangaSection } from "@/components/lp/manga-section"
import { CTAButton } from "@/components/lp/cta-button"
import { ProductFeatures } from "@/components/lp/product-features"
import { IngredientsSection } from "@/components/lp/ingredients-section"
import { ReviewCarousel } from "@/components/lp/review-carousel"
import { ComparisonTable } from "@/components/lp/comparison-table"
import { HowToSection } from "@/components/lp/how-to-section"
import { PricingSection } from "@/components/lp/pricing-section"
import { TrustPoints } from "@/components/lp/trust-points"
import { FAQSection } from "@/components/lp/faq-section"
import { FinalCTA } from "@/components/lp/final-cta"
import { Footer } from "@/components/lp/footer"
import { AnimatedSection } from "@/components/lp/animated-section"

const mangaPanelsEarly = [
  { number: 1, description: "残業続きのタカシ" },
  { number: 2, description: "同期の田中が転職成功" },
  { number: 3, description: "スマホで転職サイトを眺めるタカシ" },
]

const mangaPanelsMid = [
  { number: 4, description: "シフトキャリアの広告を発見" },
  { number: 5, description: "「無料なら試してみるか」" },
  { number: 6, description: "コンサルタント・ミホとの面談" },
  { number: 7, description: "キャリアの棚卸しをするタカシ" },
  { number: 8, description: "「あなたの市場価値、もっと高いですよ」" },
  { number: 9, description: "求人票を見せるミホ" },
  { number: 10, description: "「こんな会社あるんだ！」驚くタカシ" },
  { number: 11, description: "職務経歴書を一緒に作成" },
  { number: 12, description: "模擬面接で特訓" },
  { number: 13, description: "面接当日・緊張するタカシ" },
  { number: 14, description: "面接官との会話がスムーズに" },
  { number: 15, description: "「内定おめでとうございます！」" },
  { number: 16, description: "年収交渉の裏側" },
  { number: 17, description: "「年収70万円アップです！」" },
]

const mangaPanelsLate = [
  { number: 18, description: "新しい職場の初日" },
  { number: 19, description: "リモートワークの快適さ" },
  { number: 20, description: "やりがいのある仕事" },
  { number: 21, description: "ミホからのフォロー電話" },
  { number: 22, description: "「転職してよかった」" },
]

const mangaPanelsClimax = [
  { number: 23, description: "同期の田中と再会" },
  { number: 24, description: "「俺も転職してよかった」" },
  { number: 25, description: "二人で乾杯" },
]

const mangaPanelsFinal = [
  { number: 26, description: "読者への語りかけ" },
  { number: 27, description: "シフトキャリアのサービス紹介" },
  { number: 28, description: "最終コマ・相談誘導" },
]

export default function Page() {
  return (
    <div className="min-h-screen bg-[#f0f0f0]">
      <div className="mx-auto max-w-[480px] md:max-w-[720px] lg:max-w-[860px] bg-white shadow-xl">
        {/* 0. Portfolio Banner */}
        <PortfolioBanner />

        <main>
          {/* 1. Hero Section */}
          <HeroSection />

          {/* 2. Concern Section */}
          <ConcernSection />

          {/* 3. Manga: Panels 1-3 */}
          <AnimatedSection className="px-0">
            <MangaSection panels={mangaPanelsEarly} />
          </AnimatedSection>

          {/* CTA Button 1 */}
          <div className="py-6 bg-white">
            <CTAButton />
          </div>

          {/* 4. Manga: Panels 4-17 */}
          <AnimatedSection className="px-0">
            <MangaSection panels={mangaPanelsMid} />
          </AnimatedSection>

          {/* 5. Service Features */}
          <ProductFeatures />

          {/* 6. Support Flow */}
          <IngredientsSection />

          {/* 7. Manga: Panels 18-22 */}
          <AnimatedSection className="px-0">
            <MangaSection panels={mangaPanelsLate} />
          </AnimatedSection>

          {/* 8. Reviews */}
          <ReviewCarousel />

          {/* 9. Manga: Panels 23-25 (Climax) */}
          <AnimatedSection className="px-0">
            <MangaSection panels={mangaPanelsClimax} />
          </AnimatedSection>

          {/* 10. Comparison */}
          <ComparisonTable />

          {/* 11. Company Examples */}
          <HowToSection />

          {/* 12. Manga: Panels 26-28 (Final) */}
          <AnimatedSection className="px-0">
            <MangaSection panels={mangaPanelsFinal} />
          </AnimatedSection>

          {/* 13. Consultation Booking */}
          <PricingSection />

          {/* 14. Trust Points */}
          <TrustPoints />

          {/* 15. FAQ */}
          <FAQSection />

          {/* 16. Final CTA */}
          <FinalCTA />
        </main>

        {/* 17. Footer */}
        <Footer />
      </div>
    </div>
  )
}

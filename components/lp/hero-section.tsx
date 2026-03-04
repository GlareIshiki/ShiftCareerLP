"use client"

import { CTAButton } from "./cta-button"
import { useInView } from "@/hooks/use-in-view"
import { Briefcase, ArrowRight } from "lucide-react"

export function HeroSection() {
  const { ref, isInView } = useInView(0.1)

  return (
    <section
      ref={ref}
      className="relative bg-gradient-to-b from-white to-[var(--color-orange-light)] px-4 md:px-10 pt-8 pb-10 overflow-hidden"
    >
      <div className="md:flex md:items-center md:justify-center md:gap-10">
        {/* Person silhouette with briefcase */}
        <div
          className={`relative mx-auto md:mx-0 w-56 h-56 md:w-64 md:h-64 rounded-full bg-white shadow-xl flex items-center justify-center mb-6 md:mb-0 shrink-0 transition-all duration-700 ${
            isInView ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <div className="flex flex-col items-center gap-2">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-[var(--color-orange-light)] flex items-center justify-center">
                <Briefcase className="w-8 h-8 text-[var(--color-orange-main)]" />
              </div>
              <ArrowRight className="absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-gold)]" />
            </div>
            <span className="text-2xl font-bold text-[var(--color-orange-main)] font-mono tracking-tight">SHIFT CAREER</span>
            <span className="text-xs text-[var(--color-text-sub)]">IT特化転職エージェント</span>
          </div>
        </div>

        <div className="md:flex md:flex-col md:items-center">
          {/* Catch copy - horizontal on desktop */}
          <div
            className={`hidden md:block transition-all duration-700 delay-300 mb-4 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="text-3xl lg:text-4xl font-bold text-[var(--color-text)] tracking-widest">
              {"あなたのキャリア、次のステージへ。"}
            </p>
          </div>

          {/* Sub copy */}
          <p className="text-center text-sm md:text-base text-[var(--color-text-sub)] mb-4">
            {"IT特化転職エージェント"}
          </p>

          {/* Badge */}
          <div className="flex justify-center mb-4">
            <span className="inline-block bg-[var(--color-gold)] text-white text-xs font-bold px-4 py-1.5 rounded-full">
              {"転職成功率 98.2%"}
            </span>
          </div>

          {/* Free notice */}
          <div className="text-center mb-6">
            <span className="text-xs text-[var(--color-orange-main)] font-bold">{"求職者の方は"}</span>
            <br />
            <span className="text-3xl md:text-4xl font-bold text-[var(--color-orange-main)] font-mono ml-1">{"完全無料"}</span>
            <br />
            <span className="text-xs text-[var(--color-text-sub)] mt-1 inline-block">{"※ 求職者の方は一切費用がかかりません"}</span>
          </div>

          <div className="max-w-[480px] w-full mx-auto">
            <CTAButton text="無料キャリア相談を予約する" />
          </div>
        </div>
      </div>

      {/* Catch copy - vertical on mobile only */}
      <div
        className={`absolute top-12 right-4 md:hidden transition-all duration-700 delay-300 ${
          isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
        }`}
      >
        <p className="writing-vertical-rl text-2xl font-bold text-[var(--color-text)] tracking-widest leading-loose"
          style={{ writingMode: "vertical-rl" }}>
          {"あなたのキャリア、次のステージへ。"}
        </p>
      </div>
    </section>
  )
}

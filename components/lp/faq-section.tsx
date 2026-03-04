"use client"

import { AnimatedSection } from "./animated-section"
import { SectionTitle } from "./section-title"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "本当に完全無料ですか？",
    a: "はい、求職者の方は一切費用がかかりません。企業から紹介手数料をいただく仕組みのため、安心してご利用ください。",
  },
  {
    q: "IT未経験でも利用できますか？",
    a: "はい、未経験からIT業界への転職実績も多数あります。ただし、プログラミングスクール卒業レベルの基礎知識があると選考がスムーズです。",
  },
  {
    q: "今すぐ転職するつもりはないのですが…",
    a: "情報収集だけでも大歓迎です。市場価値の確認や、将来のキャリアプラン相談だけのご利用も可能です。",
  },
  {
    q: "現在の会社にバレませんか？",
    a: "ご安心ください。ご本人の許可なく現職企業に連絡することは一切ありません。応募先企業にも個人情報は事前承諾なしには開示しません。",
  },
  {
    q: "地方在住でも利用できますか？",
    a: "はい、全国対応しています。オンライン面談が基本なので、お住まいの地域に関係なくご利用いただけます。",
  },
  {
    q: "内定を辞退することは可能ですか？",
    a: "もちろん可能です。納得のいく転職ができるまで、何度でもサポートいたします。",
  },
]

export function FAQSection() {
  return (
    <AnimatedSection className="bg-[var(--color-bg-gray)] px-4 py-10">
      <SectionTitle>{"よくあるご質問"}</SectionTitle>
      <Accordion type="single" collapsible className="flex flex-col gap-2">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="bg-white rounded-lg shadow-sm border-0 overflow-hidden"
          >
            <AccordionTrigger className="px-4 text-sm font-bold text-[var(--color-text)] text-left">
              <span className="flex items-start gap-2">
                <span className="text-[var(--color-orange-main)] font-mono shrink-0">{"Q."}</span>
                <span>{faq.q}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="flex items-start gap-2">
                <span className="text-[var(--color-gold)] font-mono font-bold shrink-0">{"A."}</span>
                <p className="text-xs text-[var(--color-text-sub)] leading-relaxed">{faq.a}</p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </AnimatedSection>
  )
}

"use client"

export function CTAButton({ text = "無料キャリア相談を予約する", showBadge = true }: { text?: string; showBadge?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1 w-full px-4 md:max-w-[480px] md:mx-auto">
      {showBadge && (
        <span className="text-xs font-bold text-[var(--color-orange-main)]">
          {"＼ 完全無料・1分で予約完了 ／"}
        </span>
      )}
      <button
        className="w-full h-[60px] rounded-xl bg-gradient-to-r from-[var(--color-orange-main)] to-[var(--color-orange-sub)] text-white font-bold text-lg shadow-[0_4px_15px_rgba(255,152,0,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-transform animate-pulse-cta cursor-pointer"
        onClick={() => {
          const el = document.getElementById("pricing")
          if (el) el.scrollIntoView({ behavior: "smooth" })
        }}
      >
        {text} ▶
      </button>
    </div>
  )
}

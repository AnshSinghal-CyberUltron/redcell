import { t } from "@/i18n";

/** Left-hand brand panel for the auth screens: RedCell mark, wordmark and the ZeroShield endorsement. */
export function BrandPanel() {
  return (
    <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-[#0B0D12] p-12 text-center text-white lg:flex lg:w-1/3">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(224,22,31,0.35),transparent_60%)]" />
      <div className="relative flex items-center justify-center">
        <div className="absolute size-80 rounded-full border border-white/5" />
        <div className="absolute size-60 rounded-full border border-red-500/15" />
        <div className="absolute size-40 rounded-full border border-red-500/25" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <picture className="contents">
          <source srcSet="/logo.webp" type="image/webp" />
          <img src="/logo.png" alt="RedCell" width={150} height={150} className="relative drop-shadow-[0_10px_30px_rgba(224,22,31,0.45)]" />
        </picture>
      </div>
      <div className="relative mt-24 space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">
          Red<span className="text-[#FF3B3B]">Cell</span>
        </h1>
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/55">
          {t("AI Attack Simulation · Autonomous Offensive Security")}
        </p>
      </div>
      <div className="relative mt-14 flex flex-col items-center gap-2">
        <span className="text-[11px] uppercase tracking-[0.3em] text-white/40">{t("by")}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/zeroshield-logo-white.png" alt="ZeroShield" width={150} height={42} className="h-auto w-[150px] opacity-95" />
      </div>
      <p className="absolute bottom-6 left-0 right-0 text-[11px] text-white/35">
        {t("Built on the open-source ARTEX project · AGPL-3.0")}
      </p>
    </div>
  );
}

/** Compact "RedCell by ZeroShield" lockup used in the sidebar header. */
export function BrandLockup({ name }: { name: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <picture className="contents">
        <source srcSet="/logo.webp" type="image/webp" />
        <img src="/logo.png" alt={name} width={36} height={36} className="shrink-0" />
      </picture>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="font-semibold text-base">
          Red<span className="text-[#E0161F] dark:text-[#FF4D4F]">Cell</span>
        </span>
        <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
          {t("by")}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/zeroshield-logo.png" alt="ZeroShield" width={58} height={16} className="h-[13px] w-auto dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/zeroshield-logo-white.png" alt="ZeroShield" width={58} height={16} className="hidden h-[13px] w-auto dark:block" />
        </span>
      </span>
    </>
  );
}

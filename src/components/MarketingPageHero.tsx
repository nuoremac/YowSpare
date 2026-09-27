import type { ReactNode } from "react";

type MarketingPageHeroProps = {
  eyebrow?: string;
  title: string;
  body: string;
  actions?: ReactNode;
  visual?: ReactNode;
  footer?: ReactNode;
  align?: "left" | "center";
  theme?: "light" | "dark";
  compact?: boolean;
};

export default function MarketingPageHero({
  eyebrow,
  title,
  body,
  actions,
  visual,
  footer,
  align = "center",
  theme = "light",
  compact = false,
}: MarketingPageHeroProps) {
  const dark = theme === "dark";
  const centered = align === "center";

  return (
    <header
      className={`relative overflow-hidden border-b ${
        dark
          ? "border-slate-800 bg-slate-950 text-white"
          : "border-slate-200 bg-[#f6f9fc] text-slate-950 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 lg:px-8 ${
          compact ? "pb-14 pt-14 sm:pb-16 sm:pt-16" : "pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pt-24"
        }`}
      >
        <div className={centered ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
          {eyebrow ? (
            <p className={`text-sm font-semibold ${dark ? "text-blue-300" : "text-blue-700 dark:text-blue-400"}`}>
              {eyebrow}
            </p>
          ) : null}
          <h1
            className={`${eyebrow ? "mt-5" : ""} font-bold leading-[1.04] ${
              compact ? "text-4xl sm:text-5xl lg:text-6xl" : "text-4xl sm:text-5xl lg:text-[4rem]"
            }`}
          >
            {title}
          </h1>
          <p
            className={`mt-6 text-base leading-7 sm:text-lg sm:leading-8 ${
              centered ? "mx-auto max-w-3xl" : "max-w-3xl"
            } ${dark ? "text-slate-300" : "text-slate-600 dark:text-slate-300"}`}
          >
            {body}
          </p>
          {actions ? (
            <div className={`mt-8 flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}>{actions}</div>
          ) : null}
        </div>

        {visual ? <div className={compact ? "mt-12" : "mt-14 lg:mt-16"}>{visual}</div> : null}
        {footer ? <div className="mt-10">{footer}</div> : null}
      </div>
    </header>
  );
}

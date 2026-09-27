import type { ReactNode } from "react";

type MarketingRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function MarketingReveal({ children, className = "", delay = 0 }: MarketingRevealProps) {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className={`${className} animate-fade-in-up transform-gpu motion-reduce:animate-none`}
    >
      {children}
    </div>
  );
}

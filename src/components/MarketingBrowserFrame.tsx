import Image from "next/image";

import { withAppBasePath } from "@/lib/basePath";

type MarketingBrowserFrameProps = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  priority?: boolean;
  imageClassName?: string;
  sizes?: string;
};

export default function MarketingBrowserFrame({
  src,
  alt,
  caption,
  className = "",
  priority = false,
  imageClassName = "object-contain object-center",
  sizes = "(max-width: 768px) 100vw, 1200px",
}: MarketingBrowserFrameProps) {
  return (
    <figure
      className={`overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.14)] dark:border-slate-700 dark:bg-slate-900 ${className}`}
    >
      <div
        className="flex h-10 items-center border-b border-slate-200 bg-slate-50 px-4 dark:border-slate-700 dark:bg-slate-900"
        aria-hidden="true"
      >
        <div className="flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
        </div>
        <div className="mx-auto mr-auto flex h-6 min-w-0 max-w-64 items-center rounded-md border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-950">
          <span className="truncate text-[10px] font-medium text-slate-400">app.yowspare.com</span>
        </div>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f4f7fa] sm:aspect-[1854/960] dark:bg-slate-950">
        <Image
          src={withAppBasePath(src)}
          alt={alt}
          fill
          priority={priority}
          quality={92}
          sizes={sizes}
          className={imageClassName}
        />
      </div>
      {caption ? (
        <figcaption className="border-t border-slate-200 px-4 py-3 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

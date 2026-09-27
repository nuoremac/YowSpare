"use client";

import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";

const configuredVideoSource =
  process.env.NEXT_PUBLIC_YOWSPARE_DEMO_VIDEO_URL?.trim() ||
  "/videos/yowspare-demo.webm";

const videoSource = /^https?:\/\//i.test(configuredVideoSource)
  ? configuredVideoSource
  : withAppBasePath(configuredVideoSource);

export default function DemoPage() {
  const { lang } = useT();
  const title = lang === "fr" ? "Découvrir YowSpare" : "Discover YowSpare";
  const videoLabel =
    lang === "fr"
      ? "Démonstration vidéo de YowSpare"
      : "YowSpare video demonstration";

  return (
    <section
      id="yowspare-demo"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-6 py-16 lg:px-8 lg:py-24"
    >
      <h1 className="text-center text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
        {title}
      </h1>
      <video
        className="mt-10 aspect-video w-full rounded-xl border border-slate-200 bg-slate-950 object-contain shadow-[0_28px_80px_rgba(15,23,42,0.16)] dark:border-slate-800"
        controls
        playsInline
        preload="metadata"
        aria-label={videoLabel}
      >
        <source src={videoSource} type="video/webm" />
      </video>
    </section>
  );
}

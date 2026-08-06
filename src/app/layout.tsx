import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LangProvider } from "@/components/i18n/LangProvider";
import { OfflineStatus } from "@/components/OfflineStatus";
import { RouteDocumentTitle } from "@/components/RouteDocumentTitle";
import { SessionLifecycle } from "@/components/SessionLifecycle";
import { withAppBasePath } from "@/lib/basePath";

const roboto = localFont({
  src: [
    { path: "./fonts/Roboto-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/Roboto-LightItalic.ttf", weight: "300", style: "italic" },
    { path: "./fonts/Roboto-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Roboto-Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/Roboto-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Roboto-MediumItalic.ttf", weight: "500", style: "italic" },
    { path: "./fonts/Roboto-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Roboto-BoldItalic.ttf", weight: "700", style: "italic" },
    { path: "./fonts/Roboto-Black.ttf", weight: "900", style: "normal" },
    { path: "./fonts/Roboto-BlackItalic.ttf", weight: "900", style: "italic" },
  ],
  variable: "--font-roboto",
  display: "swap",
  preload: false,
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "YowSpare",
  description: "Connect products, suppliers, requests, procurement, receipts, warehouse locations, permissions, and traceability in one inventory operating context.",
  manifest: withAppBasePath("/manifest.webmanifest"),
  applicationName: "YowSpare",
  icons: {
    icon: [
      {
        url: withAppBasePath("/icons/yowspare-favicon-v5-48.png"),
        sizes: "48x48",
        type: "image/png",
      },
      {
        url: withAppBasePath("/icons/yowspare-pwa-v5-192.png"),
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: withAppBasePath("/icons/yowspare-apple-touch-v5-180.png"),
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: "YowSpare",
    description: "Know what you have, where it is, and who approved every movement.",
    type: "website",
    images: [withAppBasePath("/icons/yowspare_3d_hero.png")],
  },
  twitter: {
    card: "summary_large_image",
    title: "YowSpare",
    description: "Know what you have, where it is, and who approved every movement.",
    images: [withAppBasePath("/icons/yowspare_3d_hero.png")],
  },
};

export const viewport: Viewport = {
  themeColor: "#111827",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var stored = localStorage.getItem("yowspare-theme");
                  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
                  var theme = stored === "dark" || stored === "light" ? stored : (prefersDark ? "dark" : "light");
                  var root = document.documentElement;
                  root.classList.remove("theme-light", "theme-dark");
                  root.classList.add(theme === "dark" ? "theme-dark" : "theme-light");
                  root.classList.toggle("dark", theme === "dark");
                  root.style.colorScheme = theme;
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${roboto.className} min-h-screen bg-background text-foreground antialiased`}>
        <LangProvider>
          <RouteDocumentTitle />
          <SessionLifecycle />
          <OfflineStatus />
          {children}
        </LangProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('${withAppBasePath("/sw.js")}').catch(() => {});
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}

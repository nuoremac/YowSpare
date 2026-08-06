"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useT } from "@/components/i18n/useT";
import ThemeToggle from "@/components/ThemeToggle";
import { withAppBasePath } from "@/lib/basePath";
import {
  YOWSPARE_COMPANY_ADDRESS,
  YOWSPARE_CONTACT_EMAIL,
  YOWSPARE_CONTACT_PHONE,
  YOWSPARE_CONTACT_PHONE_HREF,
  YOWYOB_COMPANY_NAME,
  YOWYOB_WEBSITE_URL,
} from "@/lib/company";

const copy = {
  en: {
    nav: {
      workflow: "Workflow",
      pricing: "Pricing",
      security: "Security",
      demo: "Demo",
      signIn: "Sign in",
      start: "Start free",
      language: "Language",
      menu: "Open navigation",
      close: "Close navigation",
    },
    footer: {
      tagline: "Inventory, procurement, and warehouse control for organizations that need accountable stock operations.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      features: "Features",
      demo: "Product demo",
      pricing: "Pricing",
      security: "Security",
      about: "About",
      contact: "Contact",
      careers: "Careers",
      help: "Help center",
      privacy: "Privacy policy",
      terms: "Terms of service",
      cookies: "Cookies & advertising",
      officialContact: "Official contact",
      website: "Company website",
      copyright: "© 2026 YowSpare. All rights reserved.",
    },
  },
  fr: {
    nav: {
      workflow: "Workflow",
      pricing: "Tarifs",
      security: "Sécurité",
      demo: "Démo",
      signIn: "Se connecter",
      start: "Démarrer",
      language: "Langue",
      menu: "Ouvrir la navigation",
      close: "Fermer la navigation",
    },
    footer: {
      tagline: "Gestion du stock, des achats et des entrepôts pour les organisations qui exigent des opérations responsables.",
      product: "Produit",
      company: "Entreprise",
      legal: "Juridique",
      features: "Fonctionnalités",
      demo: "Démo produit",
      pricing: "Tarifs",
      security: "Sécurité",
      about: "À propos",
      contact: "Contact",
      careers: "Carrières",
      help: "Centre d'aide",
      privacy: "Confidentialité",
      terms: "Conditions",
      cookies: "Cookies et publicité",
      officialContact: "Contact officiel",
      website: "Site de l'entreprise",
      copyright: "© 2026 YowSpare. Tous droits réservés.",
    },
  },
} as const;

export default function MarketingShell({ children }: { children: ReactNode }) {
  const { lang, setLang } = useT();
  const c = copy[lang];
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);

  const closeMobileNavigation = () => setMobileNavigationOpen(false);

  return (
    <div className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 px-4 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label="YowSpare" onClick={closeMobileNavigation}>
            <div className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
              <Image src={withAppBasePath("/icons/yowspare-pwa-v5-192.png")} alt="" width={36} height={36} className="h-full w-full rounded-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="hidden text-base font-bold text-slate-950 sm:block dark:text-white">YowSpare</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 lg:flex dark:text-slate-300">
            <Link href="/#workflow" className="transition hover:text-blue-600 dark:hover:text-blue-400">{c.nav.workflow}</Link>
            <Link href="/pricing" className="transition hover:text-blue-600 dark:hover:text-blue-400">{c.nav.pricing}</Link>
            <Link href="/security" className="transition hover:text-blue-600 dark:hover:text-blue-400">{c.nav.security}</Link>
            <Link href="/demo" className="transition hover:text-blue-600 dark:hover:text-blue-400">{c.nav.demo}</Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <select
              className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              value={lang}
              onChange={(event) => setLang(event.target.value as "en" | "fr")}
              aria-label={c.nav.language}
            >
              <option value="en">EN</option>
              <option value="fr">FR</option>
            </select>
            <ThemeToggle />
            <Link
              href="/signin"
              className="hidden h-9 items-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 sm:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            >
              {c.nav.signIn}
            </Link>
            <Link
              href="/register"
              className="inline-flex h-9 items-center rounded-lg bg-blue-600 px-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              {c.nav.start}
            </Link>
            <button
              type="button"
              onClick={() => setMobileNavigationOpen((open) => !open)}
              aria-expanded={mobileNavigationOpen}
              aria-label={mobileNavigationOpen ? c.nav.close : c.nav.menu}
              title={mobileNavigationOpen ? c.nav.close : c.nav.menu}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-blue-300 hover:text-blue-700 lg:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-600 dark:hover:text-blue-300"
            >
              <span className="relative block h-4 w-4" aria-hidden="true">
                <span className={`absolute left-0 top-0.5 h-0.5 w-4 bg-current transition ${mobileNavigationOpen ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute left-0 top-[7px] h-0.5 w-4 bg-current transition ${mobileNavigationOpen ? "opacity-0" : ""}`} />
                <span className={`absolute bottom-0.5 left-0 h-0.5 w-4 bg-current transition ${mobileNavigationOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
        {mobileNavigationOpen ? (
          <nav className="mx-auto mt-3 grid w-full max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 text-sm font-semibold text-slate-800 lg:hidden dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100">
            <Link href="/#workflow" onClick={closeMobileNavigation} className="bg-white px-4 py-3.5 hover:text-blue-700 dark:bg-slate-950 dark:hover:text-blue-300">{c.nav.workflow}</Link>
            <Link href="/pricing" onClick={closeMobileNavigation} className="bg-white px-4 py-3.5 hover:text-blue-700 dark:bg-slate-950 dark:hover:text-blue-300">{c.nav.pricing}</Link>
            <Link href="/security" onClick={closeMobileNavigation} className="bg-white px-4 py-3.5 hover:text-blue-700 dark:bg-slate-950 dark:hover:text-blue-300">{c.nav.security}</Link>
            <Link href="/demo" onClick={closeMobileNavigation} className="bg-white px-4 py-3.5 hover:text-blue-700 dark:bg-slate-950 dark:hover:text-blue-300">{c.nav.demo}</Link>
            <Link href="/signin" onClick={closeMobileNavigation} className="bg-white px-4 py-3.5 hover:text-blue-700 dark:bg-slate-950 dark:hover:text-blue-300">{c.nav.signIn}</Link>
          </nav>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="border-t border-slate-200 bg-white px-6 py-12 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.25fr_2fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <Image src={withAppBasePath("/icons/yowspare-pwa-v5-192.png")} alt="" width={40} height={40} className="h-full w-full rounded-full object-cover" />
              </div>
              <p className="text-lg font-bold text-slate-950 dark:text-white">YowSpare</p>
            </div>
            <p className="mt-4 leading-relaxed">{c.footer.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            <div>
              <h4 className="font-semibold text-slate-950 dark:text-white">{c.footer.product}</h4>
              <ul className="mt-4 space-y-2">
                <li><Link href="/#workflow" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.features}</Link></li>
                <li><Link href="/demo" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.demo}</Link></li>
                <li><Link href="/pricing" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.pricing}</Link></li>
                <li><Link href="/security" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.security}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-950 dark:text-white">{c.footer.company}</h4>
              <ul className="mt-4 space-y-2">
                <li><Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.about}</Link></li>
                <li><Link href="/contact" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.contact}</Link></li>
                <li><Link href="/careers" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.careers}</Link></li>
                <li><Link href="/help" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.help}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-950 dark:text-white">{c.footer.legal}</h4>
              <ul className="mt-4 space-y-2">
                <li><Link href="/privacy" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.privacy}</Link></li>
                <li><Link href="/terms" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.terms}</Link></li>
                <li><Link href="/cookies" className="hover:text-blue-600 dark:hover:text-blue-400">{c.footer.cookies}</Link></li>
              </ul>
            </div>
            <address className="not-italic">
              <h4 className="font-semibold text-slate-950 dark:text-white">{c.footer.officialContact}</h4>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href={YOWYOB_WEBSITE_URL} target="_blank" rel="noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400">
                    {c.footer.website}: {YOWYOB_COMPANY_NAME}
                  </a>
                </li>
                <li><a href={`mailto:${YOWSPARE_CONTACT_EMAIL}`} className="break-all hover:text-blue-600 dark:hover:text-blue-400">{YOWSPARE_CONTACT_EMAIL}</a></li>
                <li><a href={YOWSPARE_CONTACT_PHONE_HREF} className="hover:text-blue-600 dark:hover:text-blue-400">{YOWSPARE_CONTACT_PHONE}</a></li>
                <li className="leading-6">{YOWSPARE_COMPANY_ADDRESS}</li>
              </ul>
            </address>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-6xl border-t border-slate-200 pt-6 text-center dark:border-slate-800">
          <p>{c.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}

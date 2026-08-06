"use client";

import Image from "next/image";
import Link from "next/link";

import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";

type Language = "en" | "fr";

const DEMO_VIDEO_SRC = process.env.NEXT_PUBLIC_YOWSPARE_DEMO_VIDEO_URL?.trim() || "";

const copy = {
  en: {
    label: "Product demo",
    title: "See how YowSpare connects the complete stock lifecycle",
    body:
      "This demonstration space is reserved for the guided YowSpare product video, covering organization setup, controlled requests, procurement, receipts, warehouse allocation, and traceability across web and mobile experiences.",
    videoLabel: "YowSpare guided product demonstration",
    placeholderTitle: "Product demonstration video",
    placeholderBody: "The final guided walkthrough will be published in this space.",
    availableLabel: "Demo structure",
    availableTitle: "One walkthrough, from organization context to physical stock",
    availableBody:
      "The demonstration is organized around an accountable operational scenario rather than a disconnected list of screens.",
    chapters: [
      { number: "01", title: "Configure", body: "Create the organization context, agencies, departments, roles, and permissions." },
      { number: "02", title: "Prepare", body: "Build the catalog, categories, product images, suppliers, and stock thresholds." },
      { number: "03", title: "Request and approve", body: "Submit an internal need and route the decision according to assigned authority." },
      { number: "04", title: "Purchase and receive", body: "Connect quotations, purchase orders, receipts, taxes, and validated quantities." },
      { number: "05", title: "Allocate and trace", body: "Split quantities across exact bins and follow the resulting stock history." },
      { number: "06", title: "Continue on mobile", body: "Show the mobile direction and supported behavior under constrained connectivity." },
    ],
    scopeTitle: "Need a demonstration for your own operating model?",
    scopeBody:
      "Describe your organization, number of locations, stock workflows, access model, and deployment constraints so the discussion can focus on the relevant scenario.",
    contact: "Request a tailored demonstration",
    start: "Create an entry account",
  },
  fr: {
    label: "Démo produit",
    title: "Découvrez comment YowSpare relie l'ensemble du cycle de stock",
    body:
      "Cet espace est réservé à la vidéo guidée du produit YowSpare. Elle couvrira la configuration de l'organisation, les demandes contrôlées, les achats, les réceptions, l'affectation en entrepôt et la traçabilité dans les expériences web et mobile.",
    videoLabel: "Démonstration guidée du produit YowSpare",
    placeholderTitle: "Vidéo de démonstration produit",
    placeholderBody: "La présentation guidée définitive sera publiée dans cet espace.",
    availableLabel: "Structure de la démo",
    availableTitle: "Un seul parcours, du contexte de l'organisation jusqu'au stock physique",
    availableBody:
      "La démonstration suit un scénario opérationnel responsable plutôt qu'une succession d'écrans sans relation.",
    chapters: [
      { number: "01", title: "Configurer", body: "Créez le contexte de l'organisation, les agences, départements, rôles et permissions." },
      { number: "02", title: "Préparer", body: "Constituez le catalogue, les catégories, images produit, fournisseurs et seuils de stock." },
      { number: "03", title: "Demander et approuver", body: "Soumettez un besoin interne et orientez la décision selon l'autorité attribuée." },
      { number: "04", title: "Acheter et réceptionner", body: "Reliez devis, commandes, réceptions, taxes et quantités validées." },
      { number: "05", title: "Affecter et tracer", body: "Répartissez les quantités entre les bacs exacts et suivez l'historique obtenu." },
      { number: "06", title: "Continuer sur mobile", body: "Présentez l'orientation mobile et les comportements compatibles en connectivité limitée." },
    ],
    scopeTitle: "Besoin d'une démonstration adaptée à votre modèle opérationnel ?",
    scopeBody:
      "Décrivez votre organisation, le nombre de sites, les workflows de stock, le modèle d'accès et les contraintes de déploiement afin de concentrer l'échange sur le scénario pertinent.",
    contact: "Demander une démonstration adaptée",
    start: "Créer un compte initial",
  },
} satisfies Record<Language, Record<string, unknown>>;

export default function DemoPage() {
  const { lang } = useT();
  const language: Language = lang === "fr" ? "fr" : "en";
  const content = copy[language];

  return (
    <div className="w-full text-slate-900 dark:text-slate-100">
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-16 lg:px-8 lg:pb-16 lg:pt-20">
        <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.label}</p>
        <div className="mt-3 max-w-4xl">
          <h1 className="text-4xl font-bold text-slate-950 sm:text-5xl dark:text-white">{content.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">{content.body}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 lg:px-8 lg:pb-20">
        <div className="relative aspect-video min-h-64 overflow-hidden rounded-lg border border-slate-200 bg-slate-950 shadow-[0_24px_64px_rgba(15,23,42,0.14)] dark:border-slate-800">
          {DEMO_VIDEO_SRC ? (
            <video
              className="h-full w-full object-contain"
              controls
              playsInline
              preload="metadata"
              poster={withAppBasePath("/icons/yowspare_3d_hero.png")}
              aria-label={content.videoLabel}
            >
              <source src={DEMO_VIDEO_SRC} />
            </video>
          ) : (
            <div className="absolute inset-0">
              <Image
                src={withAppBasePath("/icons/yowspare_3d_hero.png")}
                alt=""
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover opacity-45"
              />
              <div className="absolute inset-0 bg-slate-950/60" />
              <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
                <div className="grid h-16 w-16 place-items-center rounded-full border border-white/50 bg-slate-950/40" aria-hidden="true">
                  <span className="ml-1 h-0 w-0 border-b-[10px] border-l-[16px] border-t-[10px] border-b-transparent border-l-white border-t-transparent" />
                </div>
                <h2 className="mt-5 text-2xl font-semibold">{content.placeholderTitle}</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">{content.placeholderBody}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.availableLabel}</p>
          <div className="mt-3 max-w-3xl">
            <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.availableTitle}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.availableBody}</p>
          </div>
          <ol className="mt-10 border-y border-slate-200 dark:border-slate-800">
            {content.chapters.map((chapter) => (
              <li key={chapter.number} className="grid gap-3 border-b border-slate-200 py-6 last:border-b-0 sm:grid-cols-[3rem_13rem_minmax(0,1fr)] sm:gap-5 dark:border-slate-800">
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{chapter.number}</p>
                <h3 className="font-semibold text-slate-950 dark:text-white">{chapter.title}</h3>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{chapter.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="rounded-lg border border-blue-700 bg-blue-700 px-6 py-8 text-white dark:border-blue-600 dark:bg-blue-800 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="text-2xl font-semibold">{content.scopeTitle}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-blue-100">{content.scopeBody}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">{content.contact}</Link>
              <Link href="/register" className="inline-flex min-h-11 items-center rounded-md border border-blue-300 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600">{content.start}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

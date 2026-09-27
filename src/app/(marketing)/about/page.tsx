"use client";

import Image from "next/image";
import Link from "next/link";

import MarketingBrowserFrame from "@/components/MarketingBrowserFrame";
import MarketingPageHero from "@/components/MarketingPageHero";
import MarketingReveal from "@/components/MarketingReveal";
import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";
import { YOWYOB_WEBSITE_URL } from "@/lib/company";

type Language = "en" | "fr";

const copy = {
  en: {
    heroLabel: "YowSpare / About",
    heroTitle: "Inventory should make every movement explainable.",
    heroBody:
      "An inventory platform that keeps products, movements, procurement, warehouses, and responsibilities connected, even when network conditions are inconsistent.",
    heroImageAlt: "A digitally coordinated warehouse and inventory operation",
    explore: "Explore the platform",
    contact: "Talk to the team",
    identityTitle: "Inventory clarity for organizations of every kind",
    identityBody:
      "YowSpare is not limited to industrial maintenance or spare parts. It is designed for any organization that needs a reliable way to understand what it owns, where stock is located, how it moves, who authorized an operation, and what must happen next.",
    identityBodyTwo:
      "The product brings operational records into a shared organization context while preserving role-based permissions, agency and department structures, warehouse locations, approval paths, and the practical need to continue selected work when connectivity is limited.",
    facts: [
      { label: "Idea and conception", value: "2025" },
      { label: "Development", value: "2026" },
      { label: "Product", value: "Connected platform" },
      { label: "Scope", value: "Enterprise inventory" },
    ],
    problemLabel: "Why YowSpare exists",
    problemTitle: "Stock operations break down when information and responsibility drift apart",
    problemBody:
      "Organizations often distribute stock information across spreadsheets, paper records, isolated applications, personal messages, and local knowledge. The result is not only inaccurate quantities. Teams also lose the context behind receipts, requests, approvals, locations, supplier decisions, and accountability.",
    responseTitle: "Our product response",
    responseBody:
      "YowSpare connects the stock lifecycle in one operational workspace. Administrators configure the organization and permissions while teams manage products, suppliers, requests, purchases, receipts, warehouse positions, movements, and reports.",
    principlesLabel: "Product principles",
    principlesTitle: "Built around operational truth",
    principlesBody:
      "The platform is shaped by the conditions in which inventory work actually happens, not by an idealized back-office process.",
    principles: [
      {
        number: "01",
        title: "One accountable record",
        body: "Quantities, locations, approvals, and movement history should tell one coherent operational story.",
      },
      {
        number: "02",
        title: "Resilience without ambiguity",
        body: "Offline capability must preserve productivity while making synchronization state and conflict risk visible.",
      },
      {
        number: "03",
        title: "Access follows responsibility",
        body: "Organization ownership, roles, read access, and write authority must correspond to real duties.",
      },
      {
        number: "04",
        title: "Integration over isolation",
        body: "Inventory workflows should connect cleanly with shared identity, organization, file, and business services.",
      },
    ],
    productTitle: "A connected operating model",
    productBody:
      "YowSpare organizes the product around three layers that must remain aligned for the system to be useful.",
    productLayers: [
      {
        number: "01",
        title: "Organization and control",
        body: "Owners configure the enterprise, agencies, departments, users, roles, permissions, and approval responsibilities.",
      },
      {
        number: "02",
        title: "Stock and commercial workflows",
        body: "Teams connect products, suppliers, quotations, purchase orders, receipts, requests, warehouse positions, and movements.",
      },
      {
        number: "03",
        title: "Operational access",
        body: "The platform presents the right context and supports selected offline work with explicit synchronization behavior.",
      },
    ],
    storyLabel: "Company story",
    storyTitle: "From conception to product development",
    storyBody:
      "YowSpare has progressed through two deliberate phases, establishing the operating problem and product model before implementation.",
    timeline: [
      {
        year: "2025",
        phase: "Idea and conception",
        body: "Definition of the inventory-management problem, target users, functional scope, offline-first objective, organization model, and core workflow concepts.",
      },
      {
        year: "2026",
        phase: "Development",
        body: "Implementation of YowSpare, integration with the shared enterprise core-services platform, and progressive validation of organization, stock, procurement, warehouse, and access-control workflows.",
      },
    ],
    founderLabel: "Founder and leadership",
    founderName: "Prof. Thomas Djotio Ndie",
    founderRole: "Founder and Chief Executive Officer",
    founderBody:
      "Prof. Thomas Djotio Ndie is the founder and Chief Executive Officer of YowSpare, and the founder of Yowyob Inc. Ltd. He leads the strategic direction, product ambition, institutional positioning, and commitment to building rigorous technology for real organizational needs.",
    founderBodyTwo:
      "Under his leadership, YowSpare is being developed as a focused inventory platform with a clear standard: product claims, technical decisions, and commercial commitments must remain understandable, defensible, and aligned with the system that customers actually use.",
    founderCompanyLink: "Visit Yowyob Inc. Ltd",
    ctaTitle: "See how YowSpare brings inventory operations together",
    ctaBody:
      "Explore the product experience or contact the team to discuss an organization, deployment, or partnership requirement.",
    ctaPrimary: "Explore YowSpare",
    ctaSecondary: "Contact us",
  },
  fr: {
    heroLabel: "YowSpare / À propos",
    heroTitle: "Chaque mouvement de stock doit pouvoir être expliqué.",
    heroBody:
      "Une plateforme de gestion de stock qui relie les produits, mouvements, achats, entrepôts et responsabilités, même lorsque la connexion réseau est instable.",
    heroImageAlt: "Un entrepôt et ses opérations de stock coordonnés numériquement",
    explore: "Explorer la plateforme",
    contact: "Échanger avec l'équipe",
    identityTitle: "Une vision claire du stock pour tout type d'organisation",
    identityBody:
      "YowSpare ne se limite ni à la maintenance industrielle ni aux pièces détachées. La plateforme s'adresse à toute organisation qui doit savoir ce qu'elle possède, où se trouve son stock, comment il se déplace, qui a autorisé une opération et quelle est la prochaine action attendue.",
    identityBodyTwo:
      "Le produit rassemble les données opérationnelles dans un contexte d'organisation partagé, tout en respectant les permissions par rôle, les agences et départements, les positions d'entrepôt, les circuits d'approbation et la nécessité de poursuivre certaines opérations lorsque la connectivité est limitée.",
    facts: [
      { label: "Idée et conception", value: "2025" },
      { label: "Développement", value: "2026" },
      { label: "Produit", value: "Plateforme connectée" },
      { label: "Périmètre", value: "Stock d'entreprise" },
    ],
    problemLabel: "Pourquoi YowSpare existe",
    problemTitle: "Les opérations de stock se dégradent lorsque l'information et la responsabilité se séparent",
    problemBody:
      "Les organisations répartissent souvent leurs informations de stock entre des tableurs, documents papier, applications isolées, messages personnels et connaissances informelles. Le problème ne concerne pas uniquement les quantités. Les équipes perdent aussi le contexte des réceptions, demandes, approbations, emplacements, décisions fournisseur et responsabilités.",
    responseTitle: "Notre réponse produit",
    responseBody:
      "YowSpare relie le cycle de stock dans un espace opérationnel unique. Les administrateurs configurent l'organisation et les permissions tandis que les équipes gèrent les produits, fournisseurs, demandes, achats, réceptions, positions d'entrepôt, mouvements et rapports.",
    principlesLabel: "Principes produit",
    principlesTitle: "Construit autour de la vérité opérationnelle",
    principlesBody:
      "La plateforme est façonnée par les conditions dans lesquelles le travail de stock se déroule réellement, et non par un processus administratif idéalisé.",
    principles: [
      {
        number: "01",
        title: "Un enregistrement responsable",
        body: "Les quantités, emplacements, approbations et historiques de mouvement doivent raconter une histoire opérationnelle cohérente.",
      },
      {
        number: "02",
        title: "Résilience sans ambiguïté",
        body: "Le mode hors ligne doit préserver la productivité tout en rendant visibles la synchronisation et les risques de conflit.",
      },
      {
        number: "03",
        title: "L'accès suit la responsabilité",
        body: "La propriété de l'organisation, les rôles, la lecture et l'autorité d'écriture doivent correspondre aux fonctions réelles.",
      },
      {
        number: "04",
        title: "Intégration plutôt qu'isolement",
        body: "Les workflows de stock doivent s'intégrer proprement aux services partagés d'identité, d'organisation, de fichiers et de gestion.",
      },
    ],
    productTitle: "Un modèle opérationnel connecté",
    productBody:
      "YowSpare organise le produit autour de trois niveaux qui doivent rester alignés pour que le système soit réellement utile.",
    productLayers: [
      {
        number: "01",
        title: "Organisation et contrôle",
        body: "Les propriétaires configurent l'entreprise, les agences, départements, utilisateurs, rôles, permissions et responsabilités d'approbation.",
      },
      {
        number: "02",
        title: "Stock et workflows commerciaux",
        body: "Les équipes relient les produits, fournisseurs, devis, commandes, réceptions, demandes, positions d'entrepôt et mouvements.",
      },
      {
        number: "03",
        title: "Accès opérationnel",
        body: "La plateforme présente le bon contexte et prend en charge certaines opérations hors ligne avec une synchronisation explicite.",
      },
    ],
    storyLabel: "Histoire de l'entreprise",
    storyTitle: "De la conception au développement du produit",
    storyBody:
      "YowSpare a progressé selon deux phases volontaires, en définissant d'abord le problème opérationnel et le modèle produit avant l'implémentation.",
    timeline: [
      {
        year: "2025",
        phase: "Idée et conception",
        body: "Définition du problème de gestion de stock, des utilisateurs cibles, du périmètre fonctionnel, de l'objectif offline-first, du modèle d'organisation et des principaux workflows.",
      },
      {
        year: "2026",
        phase: "Développement",
        body: "Implémentation de YowSpare, intégration avec la plateforme partagée de services d'entreprise et validation progressive des workflows d'organisation, de stock, d'achat, d'entrepôt et de contrôle d'accès.",
      },
    ],
    founderLabel: "Fondateur et direction",
    founderName: "Pr Thomas Djotio Ndie",
    founderRole: "Fondateur et Directeur Général (CEO)",
    founderBody:
      "Le Pr Thomas Djotio Ndie est le fondateur et Directeur Général de YowSpare, ainsi que le fondateur de Yowyob Inc. Ltd. Il conduit l'orientation stratégique, l'ambition produit, le positionnement institutionnel et l'engagement à construire une technologie rigoureuse au service de besoins organisationnels réels.",
    founderBodyTwo:
      "Sous sa direction, YowSpare est développé comme une plateforme de stock ciblée, avec une exigence claire : les promesses produit, décisions techniques et engagements commerciaux doivent rester compréhensibles, défendables et alignés sur le système réellement utilisé par les clients.",
    founderCompanyLink: "Découvrir Yowyob Inc. Ltd",
    ctaTitle: "Découvrez comment YowSpare relie les opérations de stock",
    ctaBody:
      "Explorez l'expérience produit ou contactez l'équipe pour discuter d'une organisation, d'un déploiement ou d'un partenariat.",
    ctaPrimary: "Explorer YowSpare",
    ctaSecondary: "Nous contacter",
  },
};

export default function AboutPage() {
  const { lang } = useT();
  const language: Language = lang === "fr" ? "fr" : "en";
  const content = copy[language];

  return (
    <div className="w-full bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <MarketingPageHero
        eyebrow={content.heroLabel}
        title={content.heroTitle}
        body={content.heroBody}
        actions={
          <>
            <Link
              href="/demo#yowspare-demo"
              className="inline-flex min-h-11 items-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {content.explore}
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              {content.contact}
            </Link>
          </>
        }
        visual={
          <MarketingBrowserFrame
            src="/images/marketing/dashboard.png"
            alt={content.heroImageAlt}
            priority
          />
        }
      />

      <main>
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <MarketingReveal className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-end">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.identityTitle}</h2>
              <div className="mt-5 space-y-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                <p>{content.identityBody}</p>
                <p>{content.identityBodyTwo}</p>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-10">
              {content.facts.map((fact) => (
                <div key={fact.label}>
                  <dd className="text-2xl font-semibold text-blue-700 dark:text-blue-400">{fact.value}</dd>
                  <dt className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{fact.label}</dt>
                </div>
              ))}
            </dl>
          </MarketingReveal>
        </section>

        <section className="bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
            <MarketingReveal>
            <p className="text-sm font-semibold text-blue-300">{content.problemLabel}</p>
            <div className="mt-4 grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">{content.problemTitle}</h2>
                <p className="mt-6 text-base leading-7 text-slate-300">{content.problemBody}</p>
              </div>
              <div className="lg:mt-20">
                <p className="text-sm font-semibold text-blue-300">{content.responseTitle}</p>
                <p className="mt-4 text-xl leading-8 text-slate-200">{content.responseBody}</p>
              </div>
            </div>
            </MarketingReveal>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <MarketingReveal>
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.principlesLabel}</p>
          <div className="mt-3 max-w-3xl">
            <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.principlesTitle}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.principlesBody}</p>
          </div>
          </MarketingReveal>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {content.principles.map((principle, index) => (
              <MarketingReveal key={principle.number} delay={index * 70}>
              <article>
                <p className="text-5xl font-semibold text-blue-100 dark:text-slate-800">{principle.number}</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">{principle.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{principle.body}</p>
              </article>
              </MarketingReveal>
            ))}
          </div>
        </section>

        <section className="bg-[#eef5f7] dark:bg-slate-900">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
            <MarketingReveal>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-start">
              <div>
                <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.productTitle}</h2>
                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.productBody}</p>
              </div>
              <div className="grid gap-8 sm:grid-cols-3">
                {content.productLayers.map((layer) => (
                  <article key={layer.number} className="border-t border-slate-300 pt-6 dark:border-slate-700">
                    <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{layer.number}</p>
                    <h3 className="mt-4 font-semibold text-slate-950 dark:text-white">{layer.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{layer.body}</p>
                  </article>
                ))}
              </div>
            </div>
            </MarketingReveal>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <MarketingReveal>
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.storyLabel}</p>
          <div className="mt-3 max-w-3xl">
            <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.storyTitle}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.storyBody}</p>
          </div>
          </MarketingReveal>
          <ol className="mt-14 grid gap-12 lg:grid-cols-2">
            {content.timeline.map((item) => (
              <li key={item.year}>
                <p className="text-6xl font-semibold text-blue-100 dark:text-slate-800">{item.year}</p>
                <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">{item.phase}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-[#eef5f7] dark:bg-slate-900">
          <MarketingReveal className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-center lg:px-8 lg:py-28">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-md bg-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] dark:bg-slate-950">
              <Image
                src={withAppBasePath("/djotio.jpeg")}
                alt={content.founderName}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 288px, 288px"
                className="object-cover object-center"
              />
            </div>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.founderLabel}</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{content.founderName}</h2>
              <p className="mt-2 text-base font-semibold text-slate-700 dark:text-slate-200">{content.founderRole}</p>
              <div className="mt-5 space-y-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                <p>{content.founderBody}</p>
                <p>{content.founderBodyTwo}</p>
              </div>
              <a
                href={YOWYOB_WEBSITE_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-11 items-center rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:border-blue-500 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:text-white dark:hover:border-blue-500 dark:hover:text-blue-300"
              >
                {content.founderCompanyLink}
                <span aria-hidden="true" className="ml-2">&#8599;</span>
              </a>
            </div>
          </MarketingReveal>
        </section>

        <section className="bg-blue-700 px-6 py-20 text-white lg:py-24">
          <MarketingReveal className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div>
                <h2 className="text-2xl font-semibold">{content.ctaTitle}</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">{content.ctaBody}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {content.ctaPrimary}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center rounded-md border border-blue-300 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {content.ctaSecondary}
                </Link>
              </div>
            </div>
          </MarketingReveal>
        </section>
      </main>
    </div>
  );
}

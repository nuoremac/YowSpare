"use client";

import Image from "next/image";
import Link from "next/link";

import MarketingShell from "@/components/MarketingShell";
import WarehouseHeroScene from "@/components/WarehouseHeroScene";
import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";

type Language = "en" | "fr";

const pageCopy = {
  en: {
    hero: {
      label: "YowSpare inventory operations",
      title: "Know what you have, where it is, and who approved every movement.",
      body:
        "YowSpare connects products, suppliers, requests, procurement, receipts, warehouses, and permissions in one accountable operating context for organizations of every kind.",
      primary: "Start with YowSpare",
      secondary: "Watch the product demo",
      proof: "Built for owner-led businesses, operational teams, institutions, and multi-site organizations.",
      sceneLabel: "Interactive 3D YowSpare warehouse with racks, bins, and stock locations",
      facts: [
        { label: "Access", value: "Web platform and mobile direction" },
        { label: "Control", value: "Permission-aware actions" },
        { label: "Continuity", value: "Selected offline workflows" },
        { label: "Procurement", value: "Multi-currency and configurable taxes" },
      ],
    },
    introduction: {
      label: "One operating context",
      title: "Stock becomes reliable when quantity, location, and responsibility agree",
      body:
        "A stock number alone does not explain why an item moved, who authorized it, where it was received, or which team needs it. YowSpare keeps those decisions connected so operators and administrators work from the same operational record.",
      facts: [
        { value: "Product", label: "What is being managed" },
        { value: "Location", label: "Where each quantity sits" },
        { value: "Authority", label: "Who may read or act" },
        { value: "History", label: "Why the movement happened" },
      ],
    },
    workflow: {
      label: "The YowSpare difference",
      title: "One accountable path from operational need to exact bin",
      body:
        "Instead of recording disconnected quantity changes, YowSpare preserves the business context across requests, decisions, purchasing, receipts, allocation, and traceability.",
      outcome: "The result is a stock record that explains both the physical state and the decision behind it.",
      steps: [
        { number: "01", title: "Request", body: "Record who needs what, where, when, and for which operational reason." },
        { number: "02", title: "Decide", body: "Apply the organization's roles and approval responsibilities before execution." },
        { number: "03", title: "Acquire or issue", body: "Purchase, receive, transfer, reserve, or issue the authorized quantity." },
        { number: "04", title: "Locate", body: "Split available units across exact warehouses, racks, shelves, and bins." },
        { number: "05", title: "Trace", body: "Retain the relationship between the request, decision, document, and movement." },
      ],
    },
    capabilities: {
      label: "Connected capabilities",
      title: "The workflows an organization needs to control stock as one system",
      body:
        "Each capability remains connected to organization context, user authority, and the records that precede or follow it.",
      items: [
        {
          number: "01",
          title: "Organization and access",
          body: "Configure the enterprise, agencies, departments, employees, roles, and read or write permissions.",
          detail: "Ownership / roles / permissions / MFA-capable authentication",
        },
        {
          number: "02",
          title: "Catalog and suppliers",
          body: "Maintain products, categories, images, thresholds, supplier details, and commercial references.",
          detail: "Products / categories / suppliers / files",
        },
        {
          number: "03",
          title: "Procurement and receipts",
          body: "Prepare quotations and purchase orders, capture applicable taxes, receive goods, and post validated quantities.",
          detail: "RFQs / quotations / POs / receipts / configurable taxation",
        },
        {
          number: "04",
          title: "Warehouse and traceability",
          body: "Assign stock to physical positions, split quantities across bins, execute movements, and inspect history.",
          detail: "Warehouses / racks / bins / movements / reports",
        },
      ],
    },
    conditions: {
      label: "Operating conditions",
      title: "Designed for the conditions in which stock work actually happens",
      body:
        "YowSpare treats connectivity, access control, and deployment context as operating constraints rather than marketing footnotes.",
      items: [
        {
          title: "Selected offline continuity",
          body: "Supported local workflows can preserve progress during limited connectivity, with synchronization state kept explicit when the connection returns.",
        },
        {
          title: "Authority before convenience",
          body: "The interface reflects read and write authority, while backend policies remain the security boundary for protected operations.",
        },
        {
          title: "Deployment-aware commitments",
          body: "Availability, support, retention, integrations, and service levels are confirmed for the selected plan and deployment, not assumed universally.",
        },
      ],
      security: "Review security",
      pricing: "Understand pricing",
    },
    audiences: {
      label: "Built to adapt",
      title: "One inventory discipline, different organization realities",
      body:
        "The organization owner defines the structure, roles, and permissions that match the business instead of inheriting fixed job titles from the software.",
      items: [
        {
          title: "Owner-led businesses",
          body: "An organization administrator can operate the complete workflow alone when the activity does not require a larger team.",
        },
        {
          title: "Operational teams",
          body: "Invite employees, organize departments, and grant only the reading and writing authority required by each responsibility.",
        },
        {
          title: "Multi-site organizations",
          body: "Coordinate agencies, warehouses, stock positions, procurement, and governance within a shared organization context.",
        },
      ],
    },
    demo: {
      label: "Product demonstration",
      title: "See the complete operating flow before you configure your organization",
      body:
        "The dedicated demonstration page is prepared for the YowSpare product video. It will present the web and mobile experience from organization setup through stock allocation and traceability.",
      action: "Open the demo page",
      secondary: "Talk to the team",
      imageAlt: "YowSpare warehouse operations preview",
    },
    final: {
      title: "Bring products, locations, people, and decisions into one accountable stock operation",
      body:
        "Create an entry account or discuss the operating scope, locations, permissions, and deployment requirements of your organization.",
      primary: "Create an account",
      secondary: "Discuss your organization",
    },
  },
  fr: {
    hero: {
      label: "Opérations de stock YowSpare",
      title: "Sachez ce que vous possédez, où cela se trouve et qui a approuvé chaque mouvement.",
      body:
        "YowSpare relie produits, fournisseurs, demandes, achats, réceptions, entrepôts et permissions dans un contexte opérationnel responsable pour tout type d'organisation.",
      primary: "Commencer avec YowSpare",
      secondary: "Voir la démo produit",
      proof: "Conçu pour les activités individuelles, équipes opérationnelles, institutions et organisations multisites.",
      sceneLabel: "Entrepôt YowSpare interactif en 3D avec racks, bacs et emplacements de stock",
      facts: [
        { label: "Accès", value: "Plateforme web et orientation mobile" },
        { label: "Contrôle", value: "Actions régies par permissions" },
        { label: "Continuité", value: "Workflows hors ligne sélectionnés" },
        { label: "Achats", value: "Multidevise et fiscalité configurable" },
      ],
    },
    introduction: {
      label: "Un contexte opérationnel unique",
      title: "Le stock devient fiable lorsque quantité, emplacement et responsabilité concordent",
      body:
        "Une quantité seule n'explique pas pourquoi un article a été déplacé, qui l'a autorisé, où il a été réceptionné ou quelle équipe en a besoin. YowSpare relie ces décisions afin que les opérateurs et administrateurs travaillent sur le même registre opérationnel.",
      facts: [
        { value: "Produit", label: "Ce qui est géré" },
        { value: "Emplacement", label: "Où se trouve chaque quantité" },
        { value: "Autorité", label: "Qui peut lire ou agir" },
        { value: "Historique", label: "Pourquoi le mouvement existe" },
      ],
    },
    workflow: {
      label: "La différence YowSpare",
      title: "Un parcours responsable, du besoin opérationnel jusqu'au bac exact",
      body:
        "Au lieu d'enregistrer des variations de quantité isolées, YowSpare conserve le contexte métier entre demandes, décisions, achats, réceptions, affectations et traçabilité.",
      outcome: "Le registre de stock explique ainsi l'état physique et la décision qui l'a produit.",
      steps: [
        { number: "01", title: "Demander", body: "Consignez qui a besoin de quoi, où, quand et pour quelle raison opérationnelle." },
        { number: "02", title: "Décider", body: "Appliquez les rôles et responsabilités d'approbation de l'organisation avant l'exécution." },
        { number: "03", title: "Acquérir ou sortir", body: "Achetez, réceptionnez, transférez, réservez ou sortez la quantité autorisée." },
        { number: "04", title: "Localiser", body: "Répartissez les unités entre entrepôts, racks, étagères et bacs exacts." },
        { number: "05", title: "Tracer", body: "Conservez le lien entre la demande, la décision, le document et le mouvement." },
      ],
    },
    capabilities: {
      label: "Capacités connectées",
      title: "Les workflows nécessaires pour contrôler le stock comme un système unique",
      body:
        "Chaque capacité reste liée au contexte de l'organisation, à l'autorité de l'utilisateur et aux enregistrements qui la précèdent ou la suivent.",
      items: [
        {
          number: "01",
          title: "Organisation et accès",
          body: "Configurez l'entreprise, les agences, départements, employés, rôles et permissions de lecture ou d'écriture.",
          detail: "Propriété / rôles / permissions / authentification compatible MFA",
        },
        {
          number: "02",
          title: "Catalogue et fournisseurs",
          body: "Gérez produits, catégories, images, seuils, informations fournisseur et références commerciales.",
          detail: "Produits / catégories / fournisseurs / fichiers",
        },
        {
          number: "03",
          title: "Achats et réceptions",
          body: "Préparez devis et commandes, appliquez les taxes, réceptionnez les marchandises et intégrez les quantités validées.",
          detail: "Appels d'offres / devis / commandes / réceptions / fiscalité configurable",
        },
        {
          number: "04",
          title: "Entrepôt et traçabilité",
          body: "Affectez le stock aux positions physiques, répartissez les quantités, exécutez les mouvements et consultez l'historique.",
          detail: "Entrepôts / racks / bacs / mouvements / rapports",
        },
      ],
    },
    conditions: {
      label: "Conditions opérationnelles",
      title: "Conçu pour les conditions réelles du travail de stock",
      body:
        "YowSpare traite la connectivité, le contrôle des accès et le contexte de déploiement comme des contraintes opérationnelles, et non comme de simples arguments marketing.",
      items: [
        {
          title: "Continuité hors ligne sélectionnée",
          body: "Les workflows locaux compatibles peuvent préserver le travail lorsque la connexion est limitée, avec un état de synchronisation explicite au retour du réseau.",
        },
        {
          title: "L'autorité avant la commodité",
          body: "L'interface reflète les droits de lecture et d'écriture, tandis que les politiques backend restent la frontière de sécurité des opérations protégées.",
        },
        {
          title: "Engagements adaptés au déploiement",
          body: "Disponibilité, support, conservation, intégrations et niveaux de service sont confirmés selon l'offre et le déploiement, et non supposés universels.",
        },
      ],
      security: "Consulter la sécurité",
      pricing: "Comprendre les tarifs",
    },
    audiences: {
      label: "Conçu pour s'adapter",
      title: "Une même discipline de stock, différentes réalités d'organisation",
      body:
        "Le propriétaire de l'organisation définit la structure, les rôles et les permissions adaptés à son activité au lieu d'hériter de fonctions imposées par le logiciel.",
      items: [
        {
          title: "Activités individuelles",
          body: "Un administrateur d'organisation peut exécuter seul l'ensemble du workflow lorsque l'activité n'exige pas une équipe plus large.",
        },
        {
          title: "Équipes opérationnelles",
          body: "Invitez les employés, structurez les départements et accordez uniquement les droits de lecture et d'écriture nécessaires à chaque responsabilité.",
        },
        {
          title: "Organisations multisites",
          body: "Coordonnez agences, entrepôts, positions de stock, achats et gouvernance dans un contexte d'organisation partagé.",
        },
      ],
    },
    demo: {
      label: "Démonstration produit",
      title: "Découvrez le parcours opérationnel complet avant de configurer votre organisation",
      body:
        "La page de démonstration dédiée est prête à accueillir la vidéo produit YowSpare. Elle présentera les expériences web et mobile, de la configuration de l'organisation à l'affectation du stock et à sa traçabilité.",
      action: "Ouvrir la page de démo",
      secondary: "Échanger avec l'équipe",
      imageAlt: "Aperçu des opérations d'entrepôt YowSpare",
    },
    final: {
      title: "Réunissez produits, emplacements, personnes et décisions dans une opération de stock responsable",
      body:
        "Créez un compte initial ou échangez sur le périmètre opérationnel, les sites, permissions et contraintes de déploiement de votre organisation.",
      primary: "Créer un compte",
      secondary: "Présenter votre organisation",
    },
  },
} satisfies Record<Language, Record<string, unknown>>;

export default function AuthClient() {
  const { lang } = useT();
  const language: Language = lang === "fr" ? "fr" : "en";
  const content = pageCopy[language];

  return (
    <MarketingShell>
      <section className="relative isolate min-h-[calc(100svh-6rem)] overflow-hidden bg-white text-slate-950 sm:min-h-[calc(100svh-8rem)]">
        <WarehouseHeroScene label={content.hero.sceneLabel} />
        <div className="absolute inset-0 z-[2] bg-white/20" />
        <div className="relative z-[3] mx-auto flex min-h-[calc(100svh-6rem)] max-w-6xl flex-col justify-end px-6 pb-8 pt-24 sm:min-h-[calc(100svh-8rem)] sm:pb-10 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold text-blue-700 [text-shadow:0_1px_12px_rgba(255,255,255,0.95)]">{content.hero.label}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] [text-shadow:0_2px_18px_rgba(255,255,255,0.98)] sm:text-5xl lg:text-6xl">{content.hero.title}</h1>
            <p className="mt-6 max-w-3xl text-base font-medium leading-7 text-slate-800 [text-shadow:0_1px_12px_rgba(255,255,255,0.98)] sm:text-lg">{content.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="inline-flex min-h-11 items-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                {content.hero.primary}
              </Link>
              <Link href="/demo" className="inline-flex min-h-11 items-center rounded-md border border-slate-400 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                {content.hero.secondary}
              </Link>
            </div>
            <p className="mt-5 max-w-3xl text-sm font-medium leading-6 text-slate-800 [text-shadow:0_1px_10px_rgba(255,255,255,0.98)]">{content.hero.proof}</p>
          </div>

          <dl className="mt-10 grid border-t border-slate-900/20 sm:grid-cols-2 lg:grid-cols-4">
            {content.hero.facts.map((fact, index) => (
              <div key={fact.label} className={`py-4 sm:px-5 ${index > 0 ? "border-t border-slate-900/15 sm:border-t-0 sm:[&:nth-child(2n+1)]:border-l-0 sm:border-l lg:[&:nth-child(2n+1)]:border-l" : "sm:pl-0"}`}>
                <dt className="text-xs font-semibold text-blue-700 [text-shadow:0_1px_10px_rgba(255,255,255,0.98)]">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium text-slate-800 [text-shadow:0_1px_10px_rgba(255,255,255,0.98)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-start">
          <div>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.introduction.label}</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-slate-950 dark:text-white">{content.introduction.title}</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">{content.introduction.body}</p>
          </div>
          <dl className="grid grid-cols-2 border-y border-slate-200 dark:border-slate-800">
            {content.introduction.facts.map((fact, index) => (
              <div key={fact.value} className={`py-5 ${index % 2 === 1 ? "border-l border-slate-200 pl-5 dark:border-slate-800" : "pr-5"} ${index > 1 ? "border-t border-slate-200 dark:border-slate-800" : ""}`}>
                <dt className="font-semibold text-slate-950 dark:text-white">{fact.value}</dt>
                <dd className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="workflow" className="scroll-mt-20 border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
            <div>
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.workflow.label}</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{content.workflow.title}</h2>
            </div>
            <div>
              <p className="text-base leading-7 text-slate-600 dark:text-slate-300">{content.workflow.body}</p>
              <p className="mt-5 border-l-2 border-blue-600 pl-4 text-sm font-semibold leading-6 text-slate-950 dark:text-white">{content.workflow.outcome}</p>
            </div>
          </div>
          <ol className="mt-10 border-y border-slate-200 lg:grid lg:grid-cols-5 dark:border-slate-800">
            {content.workflow.steps.map((step, index) => (
              <li key={step.number} className={`grid gap-3 border-b border-slate-200 py-5 last:border-b-0 sm:grid-cols-[3rem_10rem_minmax(0,1fr)] lg:block lg:border-b-0 lg:px-5 lg:py-6 ${index > 0 ? "lg:border-l" : "lg:pl-0"} dark:border-slate-800`}>
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{step.number}</p>
                <h3 className="font-semibold text-slate-950 lg:mt-4 dark:text-white">{step.title}</h3>
                <p className="text-sm leading-6 text-slate-600 lg:mt-2 dark:text-slate-300">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.capabilities.label}</p>
          <div className="mt-3 max-w-3xl">
            <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.capabilities.title}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.capabilities.body}</p>
          </div>
          <div className="mt-10 border-y border-slate-200 dark:border-slate-800">
            {content.capabilities.items.map((item) => (
              <article key={item.number} className="grid gap-3 border-b border-slate-200 py-6 last:border-b-0 sm:grid-cols-[3rem_14rem_minmax(0,1fr)] lg:grid-cols-[3rem_15rem_minmax(0,1fr)_17rem] sm:gap-5 dark:border-slate-800">
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{item.number}</p>
                <h3 className="font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{item.body}</p>
                <p className="text-xs font-medium leading-5 text-slate-500 sm:col-start-3 lg:col-start-auto dark:text-slate-400">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <div>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.conditions.label}</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{content.conditions.title}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.conditions.body}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <Link href="/security" className="text-blue-700 hover:underline dark:text-blue-400">{content.conditions.security}</Link>
              <Link href="/pricing" className="text-blue-700 hover:underline dark:text-blue-400">{content.conditions.pricing}</Link>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800">
            {content.conditions.items.map((item) => (
              <article key={item.title} className="grid gap-3 border-b border-slate-200 py-6 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6 dark:border-slate-800">
                <h3 className="font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-950 text-white dark:border-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold text-blue-300">{content.audiences.label}</p>
          <div className="mt-3 max-w-3xl">
            <h2 className="text-3xl font-semibold">{content.audiences.title}</h2>
            <p className="mt-4 text-base leading-7 text-slate-300">{content.audiences.body}</p>
          </div>
          <div className="mt-10 grid border-y border-slate-700 md:grid-cols-3">
            {content.audiences.items.map((item, index) => (
              <article key={item.title} className={`py-6 md:px-6 ${index > 0 ? "border-t border-slate-700 md:border-l md:border-t-0" : "md:pl-0"}`}>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid overflow-hidden rounded-lg border border-slate-200 bg-slate-950 text-white lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)] dark:border-slate-800">
          <div className="relative min-h-72 lg:min-h-[26rem]">
            <Image src={withAppBasePath("/icons/yowspare_3d_hero.png")} alt={content.demo.imageAlt} fill loading="eager" sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
            <div className="absolute inset-0 bg-slate-950/35" />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="text-sm font-semibold text-blue-300">{content.demo.label}</p>
            <h2 className="mt-3 text-3xl font-semibold">{content.demo.title}</h2>
            <p className="mt-4 text-sm leading-6 text-slate-300">{content.demo.body}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/demo" className="inline-flex min-h-11 items-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500">{content.demo.action}</Link>
              <Link href="/contact" className="inline-flex min-h-11 items-center rounded-md border border-slate-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-slate-400">{content.demo.secondary}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 lg:px-8 lg:pb-20">
        <div className="rounded-lg border border-blue-700 bg-blue-700 px-6 py-8 text-white dark:border-blue-600 dark:bg-blue-800 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="max-w-3xl text-2xl font-semibold">{content.final.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-blue-100">{content.final.body}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register" className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">{content.final.primary}</Link>
              <Link href="/contact" className="inline-flex min-h-11 items-center rounded-md border border-blue-300 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600">{content.final.secondary}</Link>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}

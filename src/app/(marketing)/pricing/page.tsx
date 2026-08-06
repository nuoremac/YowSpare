"use client";

import Image from "next/image";
import Link from "next/link";

import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";

type Language = "en" | "fr";

const copy = {
  en: {
    heroLabel: "Pricing",
    heroTitle: "Pricing for operational inventory teams",
    heroBody:
      "Choose an entry point that reflects how your organization works today, then expand governance, locations, and service commitments as operations grow.",
    heroImageAlt: "A digitally coordinated warehouse operation",
    compareAction: "Compare plans",
    salesAction: "Discuss your deployment",
    commercialLabel: "Commercial model",
    commercialTitle: "A plan should match operational scope, not just headcount",
    commercialBody:
      "YowSpare combines a predictable organization subscription with included users, locations, products, and storage. Published USD prices provide a clear buying reference; the subscription confirmation or signed Order Form defines the final currency, taxes, allowances, and service commitments.",
    commercialFacts: [
      { label: "Reference currency", value: "USD, with checkout conversion when supported" },
      { label: "Professional billing", value: "$59 monthly or $588 billed annually" },
      { label: "Enterprise entry point", value: "From $299/month on an annual contract" },
    ],
    plansLabel: "Plans",
    plansTitle: "Start with the operating model you need",
    plansBody:
      "Start free, move to a published team price, or contract an enterprise rollout. Taxes are not included and any deployment-specific commitment is confirmed before paid activation.",
    recommended: "Recommended for teams",
    tiers: [
      {
        name: "Starter",
        eyebrow: "Entry access",
        price: "$0",
        period: "free, with no card required",
        description:
          "For an owner-led activity or a small organization establishing a controlled stock record.",
        fit: "Best fit: one accountable operator and a focused operating footprint.",
        features: [
          "1 organization owner and 1 warehouse",
          "Up to 500 products and 500 MB of files",
          "Product, category, supplier, receipt, and stock records",
          "Core warehouse movements and selected offline continuity",
          "Standard support intake",
        ],
        action: "Create an account",
        href: "/register",
        highlighted: false,
      },
      {
        name: "Professional",
        eyebrow: "Managed operations",
        price: "$49 / month",
        period: "billed annually at $588; or $59 month-to-month",
        description:
          "For organizations coordinating employees, permissions, approvals, procurement, and warehouse activity.",
        fit: "Best fit: a growing team that needs accountable read and write authority.",
        features: [
          "5 users, 3 agencies, and 5 warehouses included",
          "Up to 5,000 products and 10 GB of files",
          "Role-managed access, departments, and team workflows",
          "Requests, approvals, work orders, and procurement",
          "Receipts, traceability, reports, and PDF/CSV exports",
        ],
        action: "Request Professional activation",
        href: "/contact",
        highlighted: true,
      },
      {
        name: "Enterprise",
        eyebrow: "Contracted scope",
        price: "From $299 / month",
        period: "annual contract; implementation quoted separately",
        description:
          "For multi-site organizations that require a documented rollout, integration, security, or service scope.",
        fit: "Best fit: complex operating structures and contract-defined commitments.",
        features: [
          "Reference scope: 25 users and 10 operating sites",
          "Up to 50,000 products and 100 GB of files",
          "Multi-site configuration and rollout planning",
          "Deployment and security review",
          "Integrations, migration, support, and service targets defined in writing",
        ],
        action: "Contact the enterprise team",
        href: "/contact",
        highlighted: false,
      },
    ],
    addonsLabel: "Extensions and services",
    addonsTitle: "Expand Professional without changing the whole contract",
    addonsBody:
      "Add-ons are billed with the subscription. Onboarding and enterprise implementation are one-time services confirmed before work begins.",
    addons: [
      { price: "$7 / month", title: "Additional user", body: "One named organization user with role-based access." },
      { price: "$10 / month", title: "Additional warehouse", body: "One additional warehouse within the subscribed organization." },
      { price: "$5 / month", title: "Additional storage", body: "An additional 10 GB for product images and operational files." },
      { price: "$199 once", title: "Professional onboarding", body: "A guided setup session for structure, access, and initial workflows." },
      { price: "$1,500-$10,000", title: "Enterprise implementation", body: "Quoted migration, integration, training, and rollout work." },
    ],
    planNoticeTitle: "Before you select a paid plan",
    planNoticeBody:
      "The plan selector currently visible inside the application records account context; it does not complete checkout or payment by itself. Professional and Enterprise access is activated only after the KernelCore quote or checkout workflow, subscription confirmation, or applicable Order Form succeeds.",
    compareLabel: "Plan comparison",
    compareTitle: "Compare by operating requirement",
    compareBody:
      "This comparison is a commercial guide, not a substitute for the final Order Form. Availability can also depend on permissions, connected services, device support, and deployment configuration.",
    compareHeaders: ["Requirement", "Starter", "Professional", "Enterprise"],
    comparison: [
      {
        requirement: "Primary operating model",
        freelance: "One owner-led activity",
        professional: "Managed organization",
        enterprise: "Complex or multi-site organization",
      },
      {
        requirement: "Organization administration",
        freelance: "1 owner, 1 warehouse",
        professional: "5 users, 3 agencies, 5 warehouses",
        enterprise: "Reference scope of 25 users and 10 sites",
      },
      {
        requirement: "Inventory workflows",
        freelance: "Up to 500 products",
        professional: "Up to 5,000 products",
        enterprise: "Up to 50,000 products in the reference scope",
      },
      {
        requirement: "Requests and approvals",
        freelance: "Limited operating need",
        professional: "Team approval workflows",
        enterprise: "Configured governance model",
      },
      {
        requirement: "Warehouses and locations",
        freelance: "Focused footprint",
        professional: "Growing operational footprint",
        enterprise: "Multi-site planning",
      },
      {
        requirement: "Offline continuity",
        freelance: "Selected supported workflows",
        professional: "Selected supported workflows",
        enterprise: "Assessed by device and deployment",
      },
      {
        requirement: "Reporting and exports",
        freelance: "Core visibility",
        professional: "Operational reports and exports",
        enterprise: "Scope confirmed in writing",
      },
      {
        requirement: "Onboarding and support",
        freelance: "Standard intake",
        professional: "Commercially confirmed",
        enterprise: "Contract-defined",
      },
      {
        requirement: "Commercial commitment",
        freelance: "$0",
        professional: "$49/month annual or $59 monthly",
        enterprise: "From $299/month on an annual contract",
      },
    ],
    sizingLabel: "Plan sizing",
    sizingTitle: "What determines the right commercial scope",
    sizingBody:
      "A useful proposal starts with the operating reality. These four inputs shape the recommended plan and any implementation work.",
    sizingItems: [
      {
        number: "01",
        title: "Operating footprint",
        body: "Organizations, agencies, warehouses, bins, teams, and expected growth.",
      },
      {
        number: "02",
        title: "Workflow depth",
        body: "Catalog, procurement, quotations, purchase orders, receipts, approvals, movements, and reporting.",
      },
      {
        number: "03",
        title: "Control requirements",
        body: "Roles, read and write permissions, MFA expectations, audit needs, and separation of duties.",
      },
      {
        number: "04",
        title: "Deployment conditions",
        body: "Connectivity, devices, offline requirements, integrations, data migration, and service expectations.",
      },
    ],
    processLabel: "Commercial process",
    processTitle: "From evaluation to an accountable activation",
    processBody:
      "Paid access should begin with a shared understanding of what the organization is buying and how it will be operated.",
    process: [
      {
        number: "1",
        title: "Discovery",
        body: "Describe the stock model, users, locations, current tools, constraints, and decision timeline.",
      },
      {
        number: "2",
        title: "Scope confirmation",
        body: "YowSpare aligns the plan, enabled capabilities, deployment assumptions, onboarding, and support expectations.",
      },
      {
        number: "3",
        title: "Commercial agreement",
        body: "The applicable Order Form or subscription confirmation records pricing, currency, taxes, term, and commitments.",
      },
      {
        number: "4",
        title: "Activation and onboarding",
        body: "The organization configures its structure, access model, operational data, and rollout sequence.",
      },
    ],
    faqLabel: "Pricing questions",
    faqTitle: "Details procurement teams usually need",
    faqBody:
      "These answers clarify the current commercial boundary. Contracted terms take priority whenever they differ from this page.",
    faqs: [
      {
        question: "How is final Professional pricing determined?",
        answer:
          "Professional costs $59 month-to-month or $588 when billed annually, equivalent to $49 per month. Add-on users, warehouses, storage, onboarding, applicable taxes, and any exceptional deployment work are charged separately.",
      },
      {
        question: "Can I upgrade or downgrade directly in the application?",
        answer:
          "The application can record a plan value, but a selector does not currently complete payment or amend a contract. Paid plan changes should be confirmed with YowSpare so access and commercial records remain aligned.",
      },
      {
        question: "Can my organization evaluate Professional first?",
        answer:
          "A 14-day Professional evaluation can be requested before subscription. Its scope and activation are confirmed by YowSpare while automated checkout and entitlement activation are being finalized.",
      },
      {
        question: "Is every feature available offline?",
        answer:
          "No. Selected workflows can continue with local data, but support varies by browser or mobile device, workflow, configuration, and synchronization state. Critical operations may require a live connection.",
      },
      {
        question: "Are integrations and migration included?",
        answer:
          "They require discovery. Source systems, data quality, API access, mapping, validation, and deployment responsibilities are scoped before they become a commercial commitment.",
      },
      {
        question: "Where are security and legal commitments defined?",
        answer:
          "The Security, Privacy, and Terms pages describe the public baseline. Deployment-specific or enterprise commitments must appear in the applicable Order Form, data-processing agreement, or service-level agreement.",
      },
    ],
    relatedSecurity: "Security",
    relatedPrivacy: "Privacy",
    relatedTerms: "Terms",
    ctaTitle: "Build a plan around the way your organization actually manages stock",
    ctaBody:
      "Share your number of users and locations, required workflows, deployment constraints, and target timeline. The team will use that context to prepare the next commercial step.",
    ctaPrimary: "Request a pricing discussion",
    ctaSecondary: "Create an entry account",
  },
  fr: {
    heroLabel: "Tarifs",
    heroTitle: "Des tarifs pour les équipes opérationnelles de gestion de stock",
    heroBody:
      "Choisissez un point de départ adapté au fonctionnement actuel de votre organisation, puis étendez la gouvernance, les sites et les engagements de service à mesure que les opérations progressent.",
    heroImageAlt: "Une opération d'entrepôt coordonnée numériquement",
    compareAction: "Comparer les offres",
    salesAction: "Discuter du déploiement",
    commercialLabel: "Modèle commercial",
    commercialTitle: "Une offre doit correspondre au périmètre opérationnel, pas seulement au nombre d'utilisateurs",
    commercialBody:
      "YowSpare combine un abonnement prévisible par organisation avec des utilisateurs, sites, produits et capacités de stockage inclus. Les prix publiés en USD constituent une référence d'achat claire ; la confirmation d'abonnement ou le Bon de commande signé définit la devise finale, les taxes, quotas et engagements de service.",
    commercialFacts: [
      { label: "Devise de référence", value: "USD, avec conversion au checkout lorsqu'elle est disponible" },
      { label: "Facturation Professional", value: "59 USD au mois ou 588 USD facturés annuellement" },
      { label: "Point d'entrée Enterprise", value: "À partir de 299 USD/mois sous contrat annuel" },
    ],
    plansLabel: "Offres",
    plansTitle: "Commencez avec le modèle opérationnel dont vous avez besoin",
    plansBody:
      "Commencez gratuitement, adoptez un tarif d'équipe publié ou contractualisez un déploiement Enterprise. Les taxes ne sont pas incluses et tout engagement propre au déploiement est confirmé avant l'activation payante.",
    recommended: "Recommandée pour les équipes",
    tiers: [
      {
        name: "Starter",
        eyebrow: "Accès initial",
        price: "0 USD",
        period: "gratuit, sans carte bancaire",
        description:
          "Pour une activité pilotée par son propriétaire ou une petite organisation qui structure son registre de stock.",
        fit: "Profil adapté : un opérateur responsable et un périmètre opérationnel ciblé.",
        features: [
          "1 propriétaire d'organisation et 1 entrepôt",
          "Jusqu'à 500 produits et 500 Mo de fichiers",
          "Fiches produits, catégories, fournisseurs, réceptions et stock",
          "Mouvements essentiels et continuité hors ligne sélectionnée",
          "Canal de support standard",
        ],
        action: "Créer un compte",
        href: "/register",
        highlighted: false,
      },
      {
        name: "Professional",
        eyebrow: "Opérations administrées",
        price: "49 USD / mois",
        period: "588 USD facturés annuellement ; ou 59 USD au mois",
        description:
          "Pour les organisations qui coordonnent employés, permissions, approbations, achats et activités d'entrepôt.",
        fit: "Profil adapté : une équipe en croissance qui exige des droits de lecture et d'écriture responsables.",
        features: [
          "5 utilisateurs, 3 agences et 5 entrepôts inclus",
          "Jusqu'à 5 000 produits et 10 Go de fichiers",
          "Accès par rôles, départements et workflows d'équipe",
          "Demandes, approbations, ordres de travail et achats",
          "Réceptions, traçabilité, rapports et exports PDF/CSV",
        ],
        action: "Demander l'activation Professional",
        href: "/contact",
        highlighted: true,
      },
      {
        name: "Enterprise",
        eyebrow: "Périmètre contractuel",
        price: "À partir de 299 USD / mois",
        period: "contrat annuel ; implémentation facturée séparément",
        description:
          "Pour les organisations multisites qui exigent un déploiement, une intégration, une sécurité ou des services documentés.",
        fit: "Profil adapté : structures opérationnelles complexes et engagements définis par contrat.",
        features: [
          "Périmètre de référence : 25 utilisateurs et 10 sites",
          "Jusqu'à 50 000 produits et 100 Go de fichiers",
          "Configuration multisite et planification du déploiement",
          "Revue du déploiement et de la sécurité",
          "Intégrations, migration, support et objectifs de service définis par écrit",
        ],
        action: "Contacter l'équipe Enterprise",
        href: "/contact",
        highlighted: false,
      },
    ],
    addonsLabel: "Extensions et services",
    addonsTitle: "Étendez Professional sans renégocier tout le contrat",
    addonsBody:
      "Les extensions sont facturées avec l'abonnement. L'accompagnement et l'implémentation Enterprise sont des prestations ponctuelles confirmées avant le démarrage.",
    addons: [
      { price: "7 USD / mois", title: "Utilisateur supplémentaire", body: "Un utilisateur nominatif avec un accès contrôlé par rôle." },
      { price: "10 USD / mois", title: "Entrepôt supplémentaire", body: "Un entrepôt supplémentaire dans l'organisation abonnée." },
      { price: "5 USD / mois", title: "Stockage supplémentaire", body: "10 Go supplémentaires pour les images et fichiers opérationnels." },
      { price: "199 USD une fois", title: "Accompagnement Professional", body: "Une session guidée pour la structure, les accès et les premiers workflows." },
      { price: "1 500-10 000 USD", title: "Implémentation Enterprise", body: "Migration, intégration, formation et déploiement établis sur devis." },
    ],
    planNoticeTitle: "Avant de sélectionner une offre payante",
    planNoticeBody:
      "Le sélecteur d'offre actuellement visible dans l'application enregistre un contexte de compte ; il ne réalise pas à lui seul le checkout ou le paiement. Professional et Enterprise sont activés uniquement après la réussite du workflow de devis ou checkout KernelCore, la confirmation d'abonnement ou le Bon de commande applicable.",
    compareLabel: "Comparaison des offres",
    compareTitle: "Comparez selon le besoin opérationnel",
    compareBody:
      "Cette comparaison constitue un guide commercial et ne remplace pas le Bon de commande final. La disponibilité peut aussi dépendre des permissions, services connectés, appareils compatibles et paramètres de déploiement.",
    compareHeaders: ["Besoin", "Starter", "Professional", "Enterprise"],
    comparison: [
      {
        requirement: "Modèle opérationnel principal",
        freelance: "Une activité pilotée par son propriétaire",
        professional: "Organisation administrée",
        enterprise: "Organisation complexe ou multisite",
      },
      {
        requirement: "Administration de l'organisation",
        freelance: "1 propriétaire, 1 entrepôt",
        professional: "5 utilisateurs, 3 agences, 5 entrepôts",
        enterprise: "Référence de 25 utilisateurs et 10 sites",
      },
      {
        requirement: "Workflows de stock",
        freelance: "Jusqu'à 500 produits",
        professional: "Jusqu'à 5 000 produits",
        enterprise: "Jusqu'à 50 000 produits dans le périmètre de référence",
      },
      {
        requirement: "Demandes et approbations",
        freelance: "Besoin opérationnel limité",
        professional: "Circuits d'approbation d'équipe",
        enterprise: "Modèle de gouvernance configuré",
      },
      {
        requirement: "Entrepôts et emplacements",
        freelance: "Périmètre ciblé",
        professional: "Périmètre opérationnel en croissance",
        enterprise: "Planification multisite",
      },
      {
        requirement: "Continuité hors ligne",
        freelance: "Workflows sélectionnés et compatibles",
        professional: "Workflows sélectionnés et compatibles",
        enterprise: "Évaluée selon les appareils et le déploiement",
      },
      {
        requirement: "Rapports et exports",
        freelance: "Visibilité essentielle",
        professional: "Rapports opérationnels et exports",
        enterprise: "Périmètre confirmé par écrit",
      },
      {
        requirement: "Accompagnement et support",
        freelance: "Canal standard",
        professional: "Confirmation commerciale",
        enterprise: "Définis par contrat",
      },
      {
        requirement: "Engagement commercial",
        freelance: "0 USD",
        professional: "49 USD/mois en annuel ou 59 USD au mois",
        enterprise: "À partir de 299 USD/mois sous contrat annuel",
      },
    ],
    sizingLabel: "Dimensionnement",
    sizingTitle: "Ce qui détermine le bon périmètre commercial",
    sizingBody:
      "Une proposition utile commence par la réalité opérationnelle. Ces quatre éléments orientent l'offre recommandée et le travail de mise en œuvre éventuel.",
    sizingItems: [
      {
        number: "01",
        title: "Périmètre opérationnel",
        body: "Organisations, agences, entrepôts, cases, équipes et croissance attendue.",
      },
      {
        number: "02",
        title: "Profondeur des workflows",
        body: "Catalogue, achats, devis, commandes, réceptions, approbations, mouvements et rapports.",
      },
      {
        number: "03",
        title: "Exigences de contrôle",
        body: "Rôles, droits de lecture et d'écriture, attentes MFA, besoins d'audit et séparation des responsabilités.",
      },
      {
        number: "04",
        title: "Conditions de déploiement",
        body: "Connectivité, appareils, hors ligne, intégrations, migration des données et attentes de service.",
      },
    ],
    processLabel: "Processus commercial",
    processTitle: "De l'évaluation à une activation responsable",
    processBody:
      "L'accès payant doit commencer par une compréhension commune de ce que l'organisation achète et de la manière dont elle l'exploitera.",
    process: [
      {
        number: "1",
        title: "Découverte",
        body: "Décrivez le modèle de stock, les utilisateurs, sites, outils actuels, contraintes et calendrier de décision.",
      },
      {
        number: "2",
        title: "Confirmation du périmètre",
        body: "YowSpare aligne l'offre, les capacités activées, les hypothèses de déploiement, l'accompagnement et les attentes de support.",
      },
      {
        number: "3",
        title: "Accord commercial",
        body: "Le Bon de commande ou la confirmation d'abonnement consigne le prix, la devise, les taxes, la durée et les engagements.",
      },
      {
        number: "4",
        title: "Activation et mise en route",
        body: "L'organisation configure sa structure, son modèle d'accès, ses données opérationnelles et sa séquence de déploiement.",
      },
    ],
    faqLabel: "Questions tarifaires",
    faqTitle: "Les précisions généralement attendues par les équipes achats",
    faqBody:
      "Ces réponses précisent la frontière commerciale actuelle. Les conditions contractuelles prévalent lorsqu'elles diffèrent de cette page.",
    faqs: [
      {
        question: "Comment le prix final de l'offre Professional est-il déterminé ?",
        answer:
          "Professional coûte 59 USD au mois ou 588 USD lorsqu'il est facturé annuellement, soit 49 USD par mois. Les utilisateurs, entrepôts, stockages, accompagnements, taxes applicables et travaux de déploiement exceptionnels sont facturés séparément.",
      },
      {
        question: "Puis-je changer d'offre directement dans l'application ?",
        answer:
          "L'application peut enregistrer une valeur d'offre, mais un sélecteur ne réalise pas encore le paiement et ne modifie pas un contrat. Les changements d'offre payante doivent être confirmés avec YowSpare afin d'aligner les accès et les documents commerciaux.",
      },
      {
        question: "Mon organisation peut-elle d'abord évaluer Professional ?",
        answer:
          "Une évaluation Professional de 14 jours peut être demandée avant l'abonnement. Son périmètre et son activation sont confirmés par YowSpare pendant la finalisation du checkout automatisé et de l'activation des droits.",
      },
      {
        question: "Toutes les fonctionnalités sont-elles disponibles hors ligne ?",
        answer:
          "Non. Certains workflows peuvent continuer avec des données locales, mais la compatibilité varie selon le navigateur ou l'appareil mobile, le workflow, la configuration et l'état de synchronisation. Des opérations critiques peuvent exiger une connexion active.",
      },
      {
        question: "Les intégrations et la migration sont-elles incluses ?",
        answer:
          "Elles nécessitent une étude. Les systèmes sources, la qualité des données, les accès API, la correspondance des champs, la validation et les responsabilités de déploiement sont cadrés avant de constituer un engagement commercial.",
      },
      {
        question: "Où sont définis les engagements de sécurité et juridiques ?",
        answer:
          "Les pages Sécurité, Confidentialité et Conditions décrivent le socle public. Les engagements propres à un déploiement ou à une organisation doivent figurer dans le Bon de commande, l'accord de traitement des données ou l'accord de niveau de service applicable.",
      },
    ],
    relatedSecurity: "Sécurité",
    relatedPrivacy: "Confidentialité",
    relatedTerms: "Conditions",
    ctaTitle: "Construisez une offre autour de la manière dont votre organisation gère réellement son stock",
    ctaBody:
      "Indiquez le nombre d'utilisateurs et de sites, les workflows requis, les contraintes de déploiement et votre calendrier. L'équipe utilisera ce contexte pour préparer la prochaine étape commerciale.",
    ctaPrimary: "Demander un échange tarifaire",
    ctaSecondary: "Créer un compte initial",
  },
} satisfies Record<Language, Record<string, unknown>>;

export default function PricingPage() {
  const { lang } = useT();
  const language: Language = lang === "fr" ? "fr" : "en";
  const content = copy[language];

  return (
    <div className="w-full text-slate-900 dark:text-slate-100">
      <main>
        <section className="relative isolate min-h-[31rem] overflow-hidden bg-slate-950 text-white sm:min-h-[34rem]">
          <Image
            src={withAppBasePath("/icons/yowspare_3d_hero.png")}
            alt={content.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/55" />
          <div className="relative mx-auto flex min-h-[31rem] max-w-6xl items-end px-6 py-14 sm:min-h-[34rem] sm:py-16 lg:px-8">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold text-blue-300">{content.heroLabel}</p>
              <h1 className="mt-3 max-w-4xl text-4xl font-bold sm:text-5xl lg:text-6xl">{content.heroTitle}</h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg">{content.heroBody}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#plans"
                  className="inline-flex min-h-11 items-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {content.compareAction}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center rounded-md border border-white/50 bg-slate-950/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-950/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {content.salesAction}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:items-start">
            <div>
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.commercialLabel}</p>
              <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-slate-950 dark:text-white">{content.commercialTitle}</h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">{content.commercialBody}</p>
            </div>
            <dl className="border-y border-slate-200 dark:border-slate-800">
              {content.commercialFacts.map((fact) => (
                <div key={fact.label} className="grid gap-1 border-b border-slate-200 py-4 last:border-b-0 dark:border-slate-800">
                  <dt className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">{fact.label}</dt>
                  <dd className="text-sm font-semibold text-slate-950 dark:text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="plans" className="scroll-mt-20 border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.plansLabel}</p>
            <div className="mt-3 max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.plansTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.plansBody}</p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {content.tiers.map((tier) => (
                <article
                  key={tier.name}
                  className={`flex min-h-full flex-col rounded-lg border bg-white p-6 dark:bg-slate-950 sm:p-7 ${
                    tier.highlighted
                      ? "border-blue-600 shadow-[0_12px_32px_rgba(37,99,235,0.12)] dark:border-blue-500"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex min-h-7 items-start justify-between gap-4">
                    <p className="text-xs font-semibold uppercase text-blue-700 dark:text-blue-400">{tier.eyebrow}</p>
                    {tier.highlighted ? (
                      <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                        {content.recommended}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">{tier.name}</h3>
                  <div className="mt-5 min-h-20">
                    <p className="text-3xl font-semibold text-slate-950 dark:text-white">{tier.price}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{tier.period}</p>
                  </div>
                  <p className="mt-4 min-h-24 text-sm leading-6 text-slate-600 dark:text-slate-300">{tier.description}</p>
                  <p className="border-l-2 border-blue-600 pl-3 text-sm font-medium leading-6 text-slate-800 dark:text-slate-200">{tier.fit}</p>
                  <ul className="mt-6 flex-1 border-t border-slate-200 dark:border-slate-800">
                    {tier.features.map((feature) => (
                      <li key={feature} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-3 border-b border-slate-200 py-3.5 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={tier.href}
                    className={`mt-7 inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-center text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      tier.highlighted
                        ? "bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-600"
                        : "border border-slate-300 text-slate-950 hover:border-blue-600 hover:text-blue-700 focus-visible:outline-blue-600 dark:border-slate-700 dark:text-white dark:hover:border-blue-500 dark:hover:text-blue-300"
                    }`}
                  >
                    {tier.action}
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-14">
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.addonsLabel}</p>
              <div className="mt-3 max-w-3xl">
                <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{content.addonsTitle}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.addonsBody}</p>
              </div>
              <div className="mt-8 grid border-y border-slate-200 md:grid-cols-2 xl:grid-cols-5 dark:border-slate-800">
                {content.addons.map((addon, index) => (
                  <article
                    key={addon.title}
                    className={`py-5 md:px-5 ${
                      index > 0
                        ? "border-t border-slate-200 md:border-t-0 md:[&:nth-child(2n+1)]:border-l-0 md:[&:nth-child(n+3)]:border-t xl:border-l xl:[&:nth-child(n+3)]:border-t-0 dark:border-slate-800"
                        : "md:pl-0"
                    }`}
                  >
                    <p className="text-base font-semibold text-blue-700 dark:text-blue-400">{addon.price}</p>
                    <h4 className="mt-2 font-semibold text-slate-950 dark:text-white">{addon.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{addon.body}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-blue-200 bg-blue-50 px-5 py-5 dark:border-blue-900 dark:bg-blue-950/30 sm:px-6">
              <h3 className="font-semibold text-slate-950 dark:text-white">{content.planNoticeTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.planNoticeBody}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.compareLabel}</p>
          <div className="mt-3 max-w-3xl">
            <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.compareTitle}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.compareBody}</p>
          </div>
          <div className="mt-10 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead className="bg-slate-100 dark:bg-slate-900">
                <tr>
                  {content.compareHeaders.map((header) => (
                    <th key={header} scope="col" className="border-b border-slate-200 px-5 py-4 text-xs font-semibold uppercase text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.comparison.map((row) => (
                  <tr key={row.requirement} className="border-b border-slate-200 last:border-b-0 dark:border-slate-800">
                    <th scope="row" className="w-[22%] px-5 py-4 text-sm font-semibold text-slate-950 dark:text-white">{row.requirement}</th>
                    <td className="w-[26%] px-5 py-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{row.freelance}</td>
                    <td className="w-[26%] bg-blue-50/60 px-5 py-4 text-sm font-medium leading-6 text-slate-800 dark:bg-blue-950/20 dark:text-slate-200">{row.professional}</td>
                    <td className="w-[26%] px-5 py-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.sizingLabel}</p>
            <div className="mt-3 max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.sizingTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.sizingBody}</p>
            </div>
            <div className="mt-10 grid border-y border-slate-200 md:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
              {content.sizingItems.map((item, index) => (
                <article
                  key={item.number}
                  className={`py-6 md:px-6 ${
                    index > 0
                      ? "border-t border-slate-200 md:border-t-0 md:[&:nth-child(2n+1)]:border-l-0 md:[&:nth-child(n+3)]:border-t lg:border-l lg:[&:nth-child(n+3)]:border-t-0 dark:border-slate-800"
                      : "md:pl-0"
                  }`}
                >
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{item.number}</p>
                  <h3 className="mt-3 font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
            <div>
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.processLabel}</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{content.processTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.processBody}</p>
            </div>
            <ol className="border-t border-slate-200 dark:border-slate-800">
              {content.process.map((step) => (
                <li key={step.number} className="grid gap-3 border-b border-slate-200 py-6 sm:grid-cols-[2rem_11rem_minmax(0,1fr)] sm:gap-5 dark:border-slate-800">
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{step.number}</p>
                  <h3 className="font-semibold text-slate-950 dark:text-white">{step.title}</h3>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.faqLabel}</p>
            <div className="mt-3 max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.faqTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.faqBody}</p>
            </div>
            <div className="mt-10 grid gap-x-10 lg:grid-cols-2">
              {content.faqs.map((faq) => (
                <details key={faq.question} className="group border-t border-slate-200 py-5 dark:border-slate-800">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-semibold text-slate-950 marker:content-none dark:text-white">
                    <span>{faq.question}</span>
                    <span aria-hidden="true" className="mt-0.5 text-xl font-normal leading-none text-blue-700 group-open:hidden dark:text-blue-400">+</span>
                    <span aria-hidden="true" className="mt-0.5 hidden text-xl font-normal leading-none text-blue-700 group-open:inline dark:text-blue-400">-</span>
                  </summary>
                  <p className="mt-4 pr-8 text-sm leading-6 text-slate-600 dark:text-slate-300">{faq.answer}</p>
                </details>
              ))}
            </div>
            <nav aria-label={content.faqLabel} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <Link href="/security" className="text-blue-700 hover:underline dark:text-blue-400">{content.relatedSecurity}</Link>
              <Link href="/privacy" className="text-blue-700 hover:underline dark:text-blue-400">{content.relatedPrivacy}</Link>
              <Link href="/terms" className="text-blue-700 hover:underline dark:text-blue-400">{content.relatedTerms}</Link>
            </nav>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="rounded-lg border border-blue-700 bg-blue-700 px-6 py-8 text-white dark:border-blue-600 dark:bg-blue-800 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div>
                <h2 className="text-2xl font-semibold">{content.ctaTitle}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-blue-100">{content.ctaBody}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {content.ctaPrimary}
                </Link>
                <Link
                  href="/register"
                  className="inline-flex min-h-11 items-center rounded-md border border-blue-300 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {content.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

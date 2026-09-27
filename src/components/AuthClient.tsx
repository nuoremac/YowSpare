"use client";

import Image from "next/image";
import Link from "next/link";

import MarketingBrowserFrame from "@/components/MarketingBrowserFrame";
import MarketingPageHero from "@/components/MarketingPageHero";
import MarketingReveal from "@/components/MarketingReveal";
import MarketingShell from "@/components/MarketingShell";
import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";

type Language = "en" | "fr";

const copy = {
  en: {
    heroTitle: "Inventory operations, from request to exact location.",
    heroBody:
      "Connect requests, approvals, purchasing, receipts, locations, and traceability in one accountable flow.",
    heroPrimary: "Explore the product",
    heroSecondary: "Book a product tour",
    heroAlt: "YowSpare inventory operations dashboard",
    signals: ["Organization-aware", "Role-governed", "Traceable by design"],
    ecosystemAria: "Connected Yowyob services",
    brandKsm: "Identity and organizations",
    brandYowyob: "Digital ecosystem",
    statementLabel: "A better inventory record",
    statementTitle: "A quantity is useful only when the business can explain it.",
    statementBody:
      "YowSpare keeps the need, decision, supplier document, receipt, actor, and physical position connected to the resulting balance.",
    flow: [
      { number: "01", title: "Request" },
      { number: "02", title: "Approve" },
      { number: "03", title: "Procure" },
      { number: "04", title: "Receive" },
      { number: "05", title: "Locate" },
    ],
    catalogLabel: "Catalog and controls",
    catalogTitle: "Standardize every item before it reaches stock.",
    catalogBody:
      "Manage products, categories, images, units, cost information, and minimum or maximum thresholds from one controlled catalog.",
    catalogAlt: "YowSpare product catalog",
    governanceLabel: "Organization governance",
    governanceTitle: "Your structure defines how work moves.",
    governanceBody:
      "Owners configure organizations, agencies, departments, members, settings, and custom roles. Protected actions remain tied to explicit backend permissions.",
    governanceAlt: "YowSpare enterprise and organization settings",
    finalLabel: "Accountable inventory starts with connected context",
    finalTitle: "Make every stock movement answerable.",
    finalBody: "Bring your locations, roles, approval flow, and warehouse model into one operating system.",
    finalPrimary: "Start with YowSpare",
    finalSecondary: "Talk to the team",
  },
  fr: {
    heroTitle: "Les opérations de stock, de la demande à l'emplacement exact.",
    heroBody:
      "Reliez demandes, approbations, achats, réceptions, emplacements et traçabilité dans un flux responsable.",
    heroPrimary: "Découvrir le produit",
    heroSecondary: "Réserver une visite",
    heroAlt: "Tableau de bord des opérations de stock YowSpare",
    signals: ["Contexte organisationnel", "Rôles maîtrisés", "Traçabilité native"],
    ecosystemAria: "Services connectés de Yowyob",
    brandKsm: "Identité et organisations",
    brandYowyob: "Écosystème numérique",
    statementLabel: "Un meilleur registre de stock",
    statementTitle: "Une quantité n'est utile que si l'entreprise peut l'expliquer.",
    statementBody:
      "YowSpare conserve le besoin, la décision, le document fournisseur, la réception, l'acteur et la position physique avec le solde obtenu.",
    flow: [
      { number: "01", title: "Demander" },
      { number: "02", title: "Approuver" },
      { number: "03", title: "Acheter" },
      { number: "04", title: "Réceptionner" },
      { number: "05", title: "Localiser" },
    ],
    catalogLabel: "Catalogue et contrôles",
    catalogTitle: "Standardisez chaque article avant son entrée en stock.",
    catalogBody:
      "Gérez produits, catégories, images, unités, coûts et seuils minimum ou maximum depuis un catalogue maîtrisé.",
    catalogAlt: "Catalogue de produits YowSpare",
    governanceLabel: "Gouvernance de l'organisation",
    governanceTitle: "Votre structure définit la circulation du travail.",
    governanceBody:
      "Les propriétaires configurent organisations, agences, départements, membres, paramètres et rôles personnalisés. Les actions protégées restent liées aux permissions explicites du backend.",
    governanceAlt: "Paramètres d'entreprise et d'organisation YowSpare",
    finalLabel: "Un stock responsable commence par un contexte connecté",
    finalTitle: "Rendez chaque mouvement de stock explicable.",
    finalBody: "Réunissez vos sites, rôles, approbations et modèles d'entrepôt dans un même système opérationnel.",
    finalPrimary: "Commencer avec YowSpare",
    finalSecondary: "Échanger avec l'équipe",
  },
} as const;

const primaryButton =
  "inline-flex min-h-12 items-center rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-700";
const secondaryButton =
  "inline-flex min-h-12 items-center rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-950 dark:text-white";

export default function AuthClient() {
  const { lang } = useT();
  const language: Language = lang === "fr" ? "fr" : "en";
  const content = copy[language];

  return (
    <MarketingShell>
      <MarketingPageHero
        title={content.heroTitle}
        body={content.heroBody}
        actions={
          <>
            <Link href="/demo#yowspare-demo" className={primaryButton}>
              {content.heroPrimary}<span className="ml-2" aria-hidden="true">→</span>
            </Link>
            <Link href="/contact" className={secondaryButton}>{content.heroSecondary}</Link>
          </>
        }
        visual={
          <MarketingReveal className="mx-auto max-w-6xl">
            <MarketingBrowserFrame
              src="/images/marketing/dashboard.png"
              alt={content.heroAlt}
              priority
            />
          </MarketingReveal>
        }
        footer={
          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-7 gap-y-3 text-xs font-semibold text-slate-600 sm:text-sm dark:text-slate-300">
            {content.signals.map((signal) => (
              <span key={signal} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
                {signal}
              </span>
            ))}
          </div>
        }
      />

      <section
        aria-label={content.ecosystemAria}
        className="overflow-hidden border-b border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-3xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="ecosystem-marquee flex">
            {[0, 1].map((group) => (
              <div
                key={group}
                aria-hidden={group === 1 ? true : undefined}
                className="flex min-w-full shrink-0 items-center justify-around gap-12 px-8"
              >
                <Brand src="/icons/KsmIcon.png" alt="KSM" name="KSM" role={content.brandKsm} contain />
                <Brand src="/images/marketing/yowyob.png" alt="Yowyob" name="Yowyob" role={content.brandYowyob} wide />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 dark:bg-slate-950 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <MarketingReveal className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] lg:items-end">
            <div>
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.statementLabel}</p>
              <h2 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl dark:text-white">
                {content.statementTitle}
              </h2>
            </div>
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">{content.statementBody}</p>
          </MarketingReveal>

          <MarketingReveal className="mt-16">
            <InventoryFlow3D steps={content.flow} />
          </MarketingReveal>
        </div>
      </section>

      <section className="bg-white py-24 dark:bg-slate-950 lg:py-32">
        <div className="mx-auto max-w-7xl space-y-24 px-6 lg:space-y-32 lg:px-8">
          <Feature
            label={content.catalogLabel}
            title={content.catalogTitle}
            body={content.catalogBody}
            src="/images/marketing/catalog.png"
            alt={content.catalogAlt}
          />
          <Feature
            label={content.governanceLabel}
            title={content.governanceTitle}
            body={content.governanceBody}
            src="/images/marketing/enterprise.png"
            alt={content.governanceAlt}
            reverse
          />
        </div>
      </section>

      <section className="bg-white py-24 dark:bg-slate-950 lg:py-32">
        <MarketingReveal className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.finalLabel}</p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl dark:text-white">{content.finalTitle}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{content.finalBody}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/register" className={primaryButton}>{content.finalPrimary}</Link>
            <Link href="/contact" className={secondaryButton}>{content.finalSecondary}</Link>
          </div>
        </MarketingReveal>
      </section>
    </MarketingShell>
  );
}

function Brand({
  src,
  alt,
  name,
  role,
  contain = false,
  wide = false,
}: {
  src: string;
  alt: string;
  name: string;
  role: string;
  contain?: boolean;
  wide?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src={withAppBasePath(src)}
        alt={alt}
        width={wide ? 72 : 44}
        height={44}
        className={wide ? "h-11 w-[72px] object-contain" : `h-11 w-11 ${contain ? "object-contain" : "rounded-full object-cover"}`}
      />
      <div>
        <p className="font-bold text-slate-950 dark:text-white">{name}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{role}</p>
      </div>
    </div>
  );
}

function InventoryFlow3D({
  steps,
}: {
  steps: ReadonlyArray<{ readonly number: string; readonly title: string }>;
}) {
  return (
    <div data-testid="inventory-flow-3d" className="relative overflow-hidden rounded-2xl bg-slate-950 px-6 py-12 shadow-[0_28px_80px_rgba(15,23,42,0.2)] sm:px-8 lg:px-10">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(59,130,246,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.2)_1px,transparent_1px)] [background-size:32px_32px]"
      />
      <ol className="relative grid gap-11 md:grid-cols-5 md:gap-8" style={{ perspective: "1200px" }}>
        {steps.map((step, index) => (
          <li key={step.number} className="relative flex flex-col items-center">
            <div className="relative w-full max-w-44">
              <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-xl bg-blue-950" />
              <div
                className="relative flex min-h-32 flex-col justify-between rounded-xl border border-blue-300/50 bg-gradient-to-br from-blue-500 to-blue-800 p-5 text-white shadow-[0_18px_35px_rgba(37,99,235,0.3)]"
                style={{
                  transform: `rotateX(8deg) rotateY(${index % 2 === 0 ? "-7deg" : "7deg"})`,
                  transformStyle: "preserve-3d",
                }}
              >
                <span className="text-sm font-bold text-orange-300">{step.number}</span>
                <span className="mt-6 text-xl font-bold tracking-tight">{step.title}</span>
              </div>
            </div>
            {index < steps.length - 1 ? (
              <>
                <span
                  aria-hidden="true"
                  className="absolute -right-7 top-10 hidden text-4xl font-black text-orange-400 md:block"
                >
                  ➜
                </span>
                <span aria-hidden="true" className="mt-5 text-3xl font-black text-orange-400 md:hidden">
                  ↓
                </span>
              </>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Feature({
  label,
  title,
  body,
  src,
  alt,
  reverse = false,
}: {
  label: string;
  title: string;
  body: string;
  src: string;
  alt: string;
  reverse?: boolean;
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)] lg:items-center">
      <MarketingReveal className={reverse ? "lg:order-2" : ""}>
        <MarketingBrowserFrame src={src} alt={alt} imageClassName="object-cover object-left sm:object-contain" />
      </MarketingReveal>
      <MarketingReveal className={reverse ? "lg:order-1" : ""} delay={100}>
        <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{label}</p>
        <h2 className="mt-4 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl dark:text-white">{title}</h2>
        <p className="mt-6 text-base leading-7 text-slate-600 dark:text-slate-300">{body}</p>
      </MarketingReveal>
    </div>
  );
}

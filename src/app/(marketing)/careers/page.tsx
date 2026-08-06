"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";

type Language = "en" | "fr";
type LocalizedText = Record<Language, string>;

type TalentTeam = {
  id: string;
  name: LocalizedText;
};

type TalentProfile = {
  id: string;
  teamId: string;
  title: LocalizedText;
  summary: LocalizedText;
  expertise: Record<Language, string[]>;
  outcomes: Record<Language, string[]>;
  fit: Record<Language, string[]>;
};

const teams: TalentTeam[] = [
  { id: "engineering", name: { en: "Engineering", fr: "Ingénierie" } },
  { id: "customer", name: { en: "Customer operations", fr: "Opérations client" } },
  { id: "growth", name: { en: "Growth and partnerships", fr: "Croissance et partenariats" } },
];

const talentProfiles: TalentProfile[] = [
  {
    id: "product-engineer",
    teamId: "engineering",
    title: { en: "Product Engineer, Web Platform", fr: "Ingénieur produit, plateforme web" },
    summary: {
      en: "Build dependable inventory workflows across the YowSpare web experience and its offline-capable application layer.",
      fr: "Construire des workflows de stock fiables dans l'expérience web YowSpare et sa couche applicative capable de fonctionner hors ligne.",
    },
    expertise: {
      en: ["React", "Next.js", "TypeScript", "Accessible UI", "Offline web applications"],
      fr: ["React", "Next.js", "TypeScript", "Interfaces accessibles", "Applications web hors ligne"],
    },
    outcomes: {
      en: [
        "Turn complex warehouse, procurement, and administration requirements into clear product workflows.",
        "Improve frontend reliability, loading performance, responsive behavior, and offline synchronization feedback.",
        "Maintain consistent access-control behavior across navigation, pages, and write actions.",
      ],
      fr: [
        "Transformer des besoins complexes d'entrepôt, d'achat et d'administration en workflows produit clairs.",
        "Améliorer la fiabilité du frontend, les temps de chargement, l'adaptation mobile et le retour de synchronisation hors ligne.",
        "Maintenir un contrôle d'accès cohérent entre la navigation, les pages et les actions d'écriture.",
      ],
    },
    fit: {
      en: [
        "You reason from user workflows and observable system behavior, not only from component requirements.",
        "You can diagnose API, state, rendering, and browser-storage issues across a modern React application.",
        "You write maintainable TypeScript and test high-risk user paths.",
      ],
      fr: [
        "Vous raisonnez à partir des workflows utilisateur et du comportement observable du système, pas uniquement des composants.",
        "Vous savez diagnostiquer les API, l'état, le rendu et le stockage navigateur d'une application React moderne.",
        "Vous écrivez un TypeScript maintenable et testez les parcours utilisateur à risque.",
      ],
    },
  },
  {
    id: "backend-engineer",
    teamId: "engineering",
    title: { en: "Backend and Integration Engineer", fr: "Ingénieur backend et intégration" },
    summary: {
      en: "Strengthen the service boundary between YowSpare workflows and the shared enterprise core-services platform.",
      fr: "Renforcer la frontière de service entre les workflows YowSpare et la plateforme partagée de services d'entreprise.",
    },
    expertise: {
      en: ["Java", "Spring", "Hexagonal architecture", "PostgreSQL", "API integration"],
      fr: ["Java", "Spring", "Architecture hexagonale", "PostgreSQL", "Intégration API"],
    },
    outcomes: {
      en: [
        "Design and maintain domain-focused services for stock, receipts, warehouse allocation, requests, and approvals.",
        "Preserve tenant, organization, agency, and authorization context across service calls.",
        "Improve observability, error contracts, migration safety, and integration test coverage.",
      ],
      fr: [
        "Concevoir et maintenir des services métier pour le stock, les réceptions, l'affectation en entrepôt, les demandes et approbations.",
        "Préserver le contexte tenant, organisation, agence et autorisation entre les appels de services.",
        "Améliorer l'observabilité, les contrats d'erreur, la sécurité des migrations et les tests d'intégration.",
      ],
    },
    fit: {
      en: [
        "You can defend domain boundaries and API contracts with clear technical reasoning.",
        "You understand authentication, multi-tenant authorization, relational data, and failure handling.",
        "You value focused tests, operational diagnostics, and backward-compatible change management.",
      ],
      fr: [
        "Vous savez défendre les frontières métier et les contrats API avec un raisonnement technique clair.",
        "Vous maîtrisez l'authentification, l'autorisation multi-tenant, les données relationnelles et la gestion des échecs.",
        "Vous accordez de l'importance aux tests ciblés, au diagnostic opérationnel et aux évolutions compatibles.",
      ],
    },
  },
  {
    id: "implementation-specialist",
    teamId: "customer",
    title: { en: "Customer Implementation Specialist", fr: "Spécialiste du déploiement client" },
    summary: {
      en: "Help organizations translate real stock processes into a controlled YowSpare configuration and adoption plan.",
      fr: "Aider les organisations à traduire leurs processus de stock en configuration YowSpare maîtrisée et en plan d'adoption.",
    },
    expertise: {
      en: ["Customer onboarding", "Inventory operations", "Process mapping", "Training", "Technical support"],
      fr: ["Onboarding client", "Opérations de stock", "Cartographie des processus", "Formation", "Support technique"],
    },
    outcomes: {
      en: [
        "Map agencies, departments, roles, warehouses, approval paths, and data-import requirements.",
        "Guide customers through pilot validation, user training, launch readiness, and adoption reviews.",
        "Turn recurring customer questions into reproducible documentation and product feedback.",
      ],
      fr: [
        "Cartographier les agences, départements, rôles, entrepôts, circuits d'approbation et besoins d'import de données.",
        "Accompagner la validation pilote, la formation, la préparation au lancement et le suivi de l'adoption.",
        "Transformer les questions récurrentes en documentation reproductible et en retours produit.",
      ],
    },
    fit: {
      en: [
        "You can facilitate a structured conversation with administrators, warehouse users, and decision-makers.",
        "You understand inventory records well enough to identify process and data-quality risks.",
        "You communicate technical limitations precisely and follow issues through resolution.",
      ],
      fr: [
        "Vous savez conduire un échange structuré avec des administrateurs, magasiniers et décideurs.",
        "Vous comprenez suffisamment les données de stock pour identifier les risques de processus et de qualité.",
        "Vous expliquez précisément les limites techniques et suivez les incidents jusqu'à leur résolution.",
      ],
    },
  },
  {
    id: "partnerships-lead",
    teamId: "growth",
    title: { en: "B2B Partnerships and Growth Lead", fr: "Responsable croissance et partenariats B2B" },
    summary: {
      en: "Develop a disciplined commercial pipeline for organizations that need accountable inventory operations.",
      fr: "Développer un pipeline commercial rigoureux auprès des organisations qui recherchent une gestion de stock responsable.",
    },
    expertise: {
      en: ["B2B discovery", "Enterprise sales", "Partnerships", "Commercial operations", "French and English"],
      fr: ["Découverte B2B", "Vente entreprise", "Partenariats", "Opérations commerciales", "Français et anglais"],
    },
    outcomes: {
      en: [
        "Qualify customer problems, buying processes, deployment constraints, and measurable success criteria.",
        "Build partnerships with implementation, technology, and industry stakeholders without overpromising product capability.",
        "Maintain reliable pipeline data and transfer complete commercial context to product and customer teams.",
      ],
      fr: [
        "Qualifier les problèmes clients, processus d'achat, contraintes de déploiement et critères de réussite mesurables.",
        "Construire des partenariats avec des acteurs de l'intégration, de la technologie et des secteurs clients sans surpromettre le produit.",
        "Maintenir des données commerciales fiables et transmettre un contexte complet aux équipes produit et client.",
      ],
    },
    fit: {
      en: [
        "You sell through diagnosis, evidence, and operational value rather than generic software claims.",
        "You can work across international markets with strong written follow-through.",
        "You are comfortable documenting uncertainty and aligning commitments before contracts are signed.",
      ],
      fr: [
        "Vous vendez par le diagnostic, la preuve et la valeur opérationnelle plutôt que par des promesses génériques.",
        "Vous pouvez travailler sur des marchés internationaux avec un suivi écrit rigoureux.",
        "Vous savez documenter les incertitudes et aligner les engagements avant la signature des contrats.",
      ],
    },
  },
];

const copy = {
  en: {
    heroLabel: "Careers at YowSpare",
    heroTitle: "Build software that makes inventory work dependable",
    heroBody:
      "YowSpare brings stock, procurement, warehouse, and approval workflows into one accountable operating system for organizations working across real network and device constraints.",
    heroImageAlt: "A digitally coordinated warehouse and inventory operation",
    explore: "Explore opportunities",
    processLink: "How we hire",
    missionTitle: "Work on problems that matter in daily operations",
    missionBody:
      "The quality of an inventory system is measured on the warehouse floor: whether quantities are trusted, responsibilities are clear, and teams can complete work despite connectivity and operational pressure.",
    missionItems: [
      {
        number: "01",
        title: "Operational reliability",
        body: "Design workflows that preserve stock accuracy and make failure states understandable and recoverable.",
      },
      {
        number: "02",
        title: "Resilient access",
        body: "Make web and mobile work useful under constrained networks without hiding synchronization risk.",
      },
      {
        number: "03",
        title: "Enterprise accountability",
        body: "Connect identity, roles, approvals, records, and audit context across an organization.",
      },
      {
        number: "04",
        title: "Practical product craft",
        body: "Reduce complex business operations to clear interfaces, defensible rules, and maintainable systems.",
      },
    ],
    principlesTitle: "How we work",
    principlesBody:
      "These principles describe the standard we are building toward. Team-specific working arrangements are confirmed for each opportunity.",
    principles: [
      {
        title: "Start with evidence",
        body: "Understand the user, data, constraints, and current system before proposing a solution.",
      },
      {
        title: "Own the complete outcome",
        body: "Carry work through implementation, verification, documentation, and operational follow-up.",
      },
      {
        title: "Write decisions down",
        body: "Make assumptions, tradeoffs, responsibilities, and unresolved risk visible to the team.",
      },
      {
        title: "Protect customer trust",
        body: "Treat access, inventory records, credentials, and commercial promises as serious responsibilities.",
      },
    ],
    opportunitiesLabel: "Opportunities",
    opportunitiesTitle: "Join the YowSpare talent network",
    opportunitiesBody:
      "We are accepting expressions of interest for the capability profiles below. They describe areas we expect to strengthen; they are not a representation that every profile is an active vacancy.",
    statusLabel: "Current status",
    statusValue: "Expressions of interest open",
    statusNote:
      "An active opening will separately state contract type, location, compensation, benefits, start date, and application deadline.",
    allTeams: "All teams",
    teamFilter: "Filter by team",
    profileCount: "profiles",
    profileCountSingle: "profile",
    expertise: "Relevant expertise",
    outcomes: "What you would help deliver",
    fit: "Signals of a strong fit",
    expressInterest: "Express interest",
    processTitle: "A focused, respectful hiring process",
    processBody:
      "The exact sequence may vary by role and seniority. We communicate material changes before asking candidates to invest additional time.",
    process: [
      {
        number: "1",
        title: "Application review",
        body: "We review relevant work, context, availability, and alignment with the profile rather than relying on credentials alone.",
      },
      {
        number: "2",
        title: "Working conversation",
        body: "A structured discussion covers your experience, our operating problems, and mutual expectations.",
      },
      {
        number: "3",
        title: "Practical assessment",
        body: "Where useful, we discuss a work sample or a bounded exercise. We do not use unpaid candidate work in production.",
      },
      {
        number: "4",
        title: "Final alignment",
        body: "Leadership confirms scope, working arrangement, compensation, start conditions, and a written decision.",
      },
    ],
    candidateTitle: "Candidate commitments",
    candidateItems: [
      "We assess candidates on role-relevant capability, judgment, communication, and demonstrated work.",
      "We welcome reasonable accommodation requests during the selection process.",
      "We handle candidate information according to the Privacy Policy and retain it only as reasonably necessary.",
      "YowSpare does not charge application, interview, equipment-release, or onboarding fees.",
    ],
    safetyTitle: "Recruitment safety",
    safetyBody:
      "Never send a password, MFA code, access token, API key, banking PIN, or payment to apply. Verify unexpected recruitment messages through the official contact page.",
    applyTitle: "Bring us a problem you know how to solve",
    applyBody:
      "Send a concise introduction, the profile that interests you, your location and availability, and links to relevant work. A CV is useful, but evidence of judgment and execution matters more.",
    applyAction: "Submit an expression of interest",
    contactAction: "Ask a careers question",
    privacyAction: "Candidate privacy",
  },
  fr: {
    heroLabel: "Carrières chez YowSpare",
    heroTitle: "Construisez un logiciel qui fiabilise la gestion du stock",
    heroBody:
      "YowSpare réunit le stock, les achats, l'entrepôt et les approbations dans un système d'exploitation responsable, adapté aux contraintes réelles de réseau et d'équipement des organisations.",
    heroImageAlt: "Un entrepôt et ses opérations de stock coordonnés numériquement",
    explore: "Explorer les opportunités",
    processLink: "Notre recrutement",
    missionTitle: "Travaillez sur des problèmes qui comptent au quotidien",
    missionBody:
      "La qualité d'un système de stock se mesure sur le terrain : les quantités sont-elles fiables, les responsabilités sont-elles claires et les équipes peuvent-elles travailler malgré les contraintes de réseau et d'exploitation ?",
    missionItems: [
      {
        number: "01",
        title: "Fiabilité opérationnelle",
        body: "Concevoir des workflows qui préservent l'exactitude du stock et rendent les échecs compréhensibles et récupérables.",
      },
      {
        number: "02",
        title: "Accès résilient",
        body: "Rendre le web et le mobile utiles avec un réseau contraint, sans masquer les risques de synchronisation.",
      },
      {
        number: "03",
        title: "Responsabilité d'entreprise",
        body: "Relier identité, rôles, approbations, documents et contexte d'audit dans toute l'organisation.",
      },
      {
        number: "04",
        title: "Conception produit pragmatique",
        body: "Transformer des opérations complexes en interfaces claires, règles défendables et systèmes maintenables.",
      },
    ],
    principlesTitle: "Notre manière de travailler",
    principlesBody:
      "Ces principes décrivent le niveau d'exigence que nous construisons. Les modalités propres à chaque équipe sont confirmées pour chaque opportunité.",
    principles: [
      {
        title: "Commencer par les faits",
        body: "Comprendre l'utilisateur, les données, les contraintes et le système actuel avant de proposer une solution.",
      },
      {
        title: "Assumer le résultat complet",
        body: "Mener le travail jusqu'à l'implémentation, la vérification, la documentation et le suivi opérationnel.",
      },
      {
        title: "Écrire les décisions",
        body: "Rendre visibles les hypothèses, compromis, responsabilités et risques non résolus.",
      },
      {
        title: "Protéger la confiance client",
        body: "Traiter les accès, données de stock, identifiants et promesses commerciales avec rigueur.",
      },
    ],
    opportunitiesLabel: "Opportunités",
    opportunitiesTitle: "Rejoignez le réseau de talents YowSpare",
    opportunitiesBody:
      "Nous acceptons les manifestations d'intérêt pour les profils de compétences ci-dessous. Ils décrivent les domaines que nous prévoyons de renforcer, sans signifier que chaque profil correspond actuellement à un poste vacant.",
    statusLabel: "Statut actuel",
    statusValue: "Manifestations d'intérêt ouvertes",
    statusNote:
      "Toute offre active précisera séparément le contrat, le lieu, la rémunération, les avantages, la date de début et la date limite de candidature.",
    allTeams: "Toutes les équipes",
    teamFilter: "Filtrer par équipe",
    profileCount: "profils",
    profileCountSingle: "profil",
    expertise: "Expertises pertinentes",
    outcomes: "Ce que vous contribueriez à livrer",
    fit: "Signaux d'une bonne adéquation",
    expressInterest: "Manifester son intérêt",
    processTitle: "Un recrutement ciblé et respectueux",
    processBody:
      "La séquence exacte peut varier selon le rôle et le niveau. Nous communiquons toute modification importante avant de demander davantage de temps aux candidats.",
    process: [
      {
        number: "1",
        title: "Étude de candidature",
        body: "Nous examinons les travaux pertinents, le contexte, la disponibilité et l'adéquation au profil, sans nous limiter aux diplômes.",
      },
      {
        number: "2",
        title: "Échange de travail",
        body: "Une discussion structurée couvre votre expérience, nos problèmes opérationnels et les attentes mutuelles.",
      },
      {
        number: "3",
        title: "Évaluation pratique",
        body: "Si nécessaire, nous discutons d'un travail existant ou d'un exercice limité. Aucun travail candidat non rémunéré n'est utilisé en production.",
      },
      {
        number: "4",
        title: "Alignement final",
        body: "La direction confirme le périmètre, les modalités de travail, la rémunération, les conditions de début et une décision écrite.",
      },
    ],
    candidateTitle: "Nos engagements envers les candidats",
    candidateItems: [
      "Nous évaluons les compétences pertinentes, le jugement, la communication et les réalisations démontrées.",
      "Nous accueillons les demandes d'aménagement raisonnable pendant le processus de sélection.",
      "Nous traitons les informations des candidats selon la Politique de confidentialité et uniquement pendant la durée raisonnablement nécessaire.",
      "YowSpare ne facture aucun frais de candidature, d'entretien, de remise d'équipement ou d'onboarding.",
    ],
    safetyTitle: "Sécurité du recrutement",
    safetyBody:
      "N'envoyez jamais de mot de passe, code MFA, jeton d'accès, clé API, code bancaire ou paiement pour candidater. Vérifiez les messages inattendus depuis la page de contact officielle.",
    applyTitle: "Présentez-nous un problème que vous savez résoudre",
    applyBody:
      "Envoyez une courte présentation, le profil visé, votre localisation, votre disponibilité et des liens vers des travaux pertinents. Un CV est utile, mais les preuves de jugement et d'exécution comptent davantage.",
    applyAction: "Envoyer une manifestation d'intérêt",
    contactAction: "Poser une question carrière",
    privacyAction: "Confidentialité des candidats",
  },
} satisfies Record<Language, Record<string, unknown>>;

export default function CareersPage() {
  const { lang } = useT();
  const language: Language = lang === "fr" ? "fr" : "en";
  const content = copy[language];
  const [activeTeam, setActiveTeam] = useState("all");
  const visibleProfiles = talentProfiles.filter(
    (profile) => activeTeam === "all" || profile.teamId === activeTeam,
  );

  return (
    <div className="w-full bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="relative isolate flex min-h-[min(68svh,620px)] items-end overflow-hidden border-b border-slate-800 bg-slate-950 text-white">
        <Image
          src={withAppBasePath("/icons/yowspare_3d_hero.png")}
          alt={content.heroImageAlt as string}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/72" />
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-18 lg:px-8">
          <p className="text-sm font-semibold text-blue-300">{content.heroLabel as string}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold sm:text-5xl lg:text-6xl">
            {content.heroTitle as string}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            {content.heroBody as string}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#opportunities"
              className="inline-flex min-h-11 items-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {content.explore as string}
            </a>
            <a
              href="#hiring-process"
              className="inline-flex min-h-11 items-center rounded-md border border-white/60 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {content.processLink as string}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.missionTitle as string}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.missionBody as string}</p>
          </div>
          <div className="mt-10 grid border-y border-slate-200 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            {(content.missionItems as Array<{ number: string; title: string; body: string }>).map((item, index) => (
              <article
                key={item.number}
                className={`py-6 sm:px-6 ${index > 0 ? "border-t border-slate-200 sm:border-t-0 sm:[&:nth-child(2n+1)]:border-l-0 sm:[&:nth-child(n+3)]:border-t lg:border-l lg:[&:nth-child(n+3)]:border-t-0 dark:border-slate-800" : "sm:pl-0"}`}
              >
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{item.number}</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
              <div>
                <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.principlesTitle as string}</h2>
                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.principlesBody as string}</p>
              </div>
              <div className="border-t border-slate-200 dark:border-slate-800">
                {(content.principles as Array<{ title: string; body: string }>).map((principle) => (
                  <article key={principle.title} className="grid gap-2 border-b border-slate-200 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6 dark:border-slate-800">
                    <h3 className="font-semibold text-slate-950 dark:text-white">{principle.title}</h3>
                    <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{principle.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="opportunities" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.opportunitiesLabel as string}</p>
          <div className="mt-3 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.opportunitiesTitle as string}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.opportunitiesBody as string}</p>
            </div>
            <aside className="rounded-lg border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/30">
              <p className="text-xs font-semibold uppercase text-blue-700 dark:text-blue-400">{content.statusLabel as string}</p>
              <p className="mt-2 font-semibold text-slate-950 dark:text-white">{content.statusValue as string}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.statusNote as string}</p>
            </aside>
          </div>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-5 border-b border-slate-200 pb-5 dark:border-slate-800">
            <div>
              <label htmlFor="careers-team" className="text-sm font-semibold text-slate-900 dark:text-white">
                {content.teamFilter as string}
              </label>
              <select
                id="careers-team"
                value={activeTeam}
                onChange={(event) => setActiveTeam(event.target.value)}
                className="mt-2 min-h-11 w-full min-w-56 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="all">{content.allTeams as string}</option>
                {teams.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name[language]}
                  </option>
                ))}
              </select>
            </div>
            <p aria-live="polite" className="text-sm text-slate-500 dark:text-slate-400">
              {visibleProfiles.length} {visibleProfiles.length === 1 ? (content.profileCountSingle as string) : (content.profileCount as string)}
            </p>
          </div>

          <div className="border-b border-slate-200 dark:border-slate-800">
            {visibleProfiles.map((profile) => {
              const team = teams.find((item) => item.id === profile.teamId);
              const subject = encodeURIComponent(`YowSpare talent network: ${profile.title[language]}`);

              return (
                <details key={profile.id} className="border-b border-slate-200 last:border-b-0 dark:border-slate-800">
                  <summary className="cursor-pointer py-7 text-slate-950 marker:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-white">
                    <span className="ml-2 inline-flex max-w-[calc(100%_-_2rem)] flex-col align-top">
                      <span className="text-xs font-semibold uppercase text-blue-700 dark:text-blue-400">{team?.name[language]}</span>
                      <span className="mt-1 text-xl font-semibold leading-8">{profile.title[language]}</span>
                      <span className="mt-2 max-w-3xl text-sm font-normal leading-6 text-slate-500 dark:text-slate-400">
                        {profile.summary[language]}
                      </span>
                      <span className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                        {profile.expertise[language].join(" · ")}
                      </span>
                    </span>
                  </summary>

                  <div className="grid gap-8 pb-8 pl-7 pr-2 md:grid-cols-2 sm:pl-9">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{content.outcomes as string}</h3>
                      <ul className="mt-4 space-y-3 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {profile.outcomes[language].map((outcome) => (
                          <li key={outcome} className="list-disc pl-1 marker:text-blue-600">{outcome}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{content.fit as string}</h3>
                      <ul className="mt-4 space-y-3 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {profile.fit[language].map((signal) => (
                          <li key={signal} className="list-disc pl-1 marker:text-blue-600">{signal}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">{content.expertise as string}</p>
                      <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{profile.expertise[language].join(", ")}</p>
                      <a
                        href={`mailto:tdjotio@gmail.com?subject=${subject}`}
                        className="mt-5 inline-flex min-h-11 items-center rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        {content.expressInterest as string}
                      </a>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </section>

        <section id="hiring-process" className="scroll-mt-20 border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.processTitle as string}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.processBody as string}</p>
            </div>
            <ol className="mt-10 grid border-y border-slate-200 md:grid-cols-4 dark:border-slate-800">
              {(content.process as Array<{ number: string; title: string; body: string }>).map((step, index) => (
                <li key={step.number} className={`py-6 md:px-6 ${index > 0 ? "border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800" : "md:pl-0"}`}>
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{step.number}</p>
                  <h3 className="mt-3 font-semibold text-slate-950 dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]">
            <div>
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{content.candidateTitle as string}</h2>
              <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {(content.candidateItems as string[]).map((item) => (
                  <li key={item} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="rounded-lg border border-slate-200 p-6 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{content.safetyTitle as string}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.safetyBody as string}</p>
              <Link href="/privacy" className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400">
                {content.privacyAction as string}
              </Link>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16 lg:px-8 lg:pb-20">
          <div className="rounded-lg border border-blue-700 bg-blue-700 px-6 py-8 text-white dark:border-blue-600 dark:bg-blue-800 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div>
                <h2 className="text-2xl font-semibold">{content.applyTitle as string}</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">{content.applyBody as string}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:tdjotio@gmail.com?subject=YowSpare%20talent%20network"
                  className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {content.applyAction as string}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center rounded-md border border-blue-300 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {content.contactAction as string}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

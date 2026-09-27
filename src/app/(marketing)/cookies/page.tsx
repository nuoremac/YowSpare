"use client";

import LegalDocumentHero from "@/components/LegalDocumentHero";
import MarketingReveal from "@/components/MarketingReveal";
import { useT } from "@/components/i18n/useT";

type NoticeSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type TechnologyCategory = {
  category: string;
  purpose: string;
  examples: string;
  status: string;
};

type NoticeCopy = {
  label: string;
  title: string;
  introduction: string;
  overviewTitle: string;
  overviewBody: string;
  highlights: string[];
  contents: string;
  categoriesTitle: string;
  categoriesIntroduction: string;
  categoryHeader: string;
  purposeHeader: string;
  examplesHeader: string;
  statusHeader: string;
  categories: TechnologyCategory[];
  sections: NoticeSection[];
};

const copy: Record<"en" | "fr", NoticeCopy> = {
  en: {
    label: "Legal",
    title: "Cookies & Advertising Notice",
    introduction:
      "This Notice explains how YowSpare uses cookies, browser storage, PWA caches, device technologies, technical logs, and any future advertising or campaign-measurement tools.",
    overviewTitle: "Our current position",
    overviewBody:
      "YowSpare currently uses technologies required for authentication, preferences, organization context, security, performance, and selected offline workflows. It does not currently use third-party advertising cookies or behavioral advertising in the application.",
    highlights: [
      "Necessary storage supports secure sessions and core product operation.",
      "Language, theme, organization, and agency choices may be remembered.",
      "PWA and offline features can retain application files and selected records on the device.",
      "Advertising or non-essential tracking will require updated notice and controls before activation where required.",
    ],
    contents: "Contents",
    categoriesTitle: "Technology categories",
    categoriesIntroduction:
      "The technologies present in a particular session depend on the device, browser, selected features, organization configuration, and deployment environment.",
    categoryHeader: "Category",
    purposeHeader: "Purpose",
    examplesHeader: "Typical examples",
    statusHeader: "Current status",
    categories: [
      {
        category: "Strictly necessary",
        purpose: "Operate accounts, protect requests, maintain authorized sessions, and deliver core functionality.",
        examples: "Authentication state, security tokens, tenant or organization context, request identifiers.",
        status: "Used where required",
      },
      {
        category: "Preferences",
        purpose: "Remember choices made by the user and reduce repetitive configuration.",
        examples: "Language, light or dark theme, active organization, agency, and interface preferences.",
        status: "Used according to choices",
      },
      {
        category: "Offline and performance",
        purpose: "Improve responsiveness and support selected workflows during limited connectivity.",
        examples: "Service worker caches, PWA assets, IndexedDB, local drafts, synchronization metadata.",
        status: "Used for supported features",
      },
      {
        category: "Analytics and diagnostics",
        purpose: "Understand reliability, investigate errors, protect the service, and improve performance.",
        examples: "Technical logs, error context, timestamps, browser and device signals, API request records.",
        status: "Limited to operational needs",
      },
      {
        category: "Advertising and measurement",
        purpose: "Display or measure advertisements, sponsored content, campaigns, attribution, or conversions.",
        examples: "Advertising identifiers, pixels, campaign IDs, impressions, clicks, and frequency controls.",
        status: "Not currently used",
      },
    ],
    sections: [
      {
        id: "scope",
        title: "1. Scope and relationship with other policies",
        paragraphs: [
          "This Notice applies to YowSpare sites, applications, progressive applications, and related services that link to it. It supplements the Privacy Policy and Terms of Service. The Privacy Policy controls the broader processing of personal data, while this Notice focuses on technologies stored on or associated with a browser, device, application, or network request.",
          "The YowSpare contracting entity identified in the applicable Order Form, subscription confirmation, or invoice is responsible for the technologies it deploys for its own purposes. Customer organizations remain responsible for technologies they independently add to their websites, devices, integrations, or environments.",
        ],
      },
      {
        id: "technologies",
        title: "2. Cookies and similar technologies",
        paragraphs: [
          "Cookies are small text records that a website can place on a browser. Similar technologies include local storage, session storage, IndexedDB, service workers, PWA caches, software development kit identifiers, device permissions, pixels, tags, application events, and server-side technical logs.",
          "YowSpare may use these technologies to keep a user signed in, remember preferences, preserve organization context, protect accounts, improve loading performance, support selected offline operations, diagnose incidents, and maintain evidence needed for security and audit.",
        ],
      },
      {
        id: "necessary",
        title: "4. Strictly necessary technologies",
        paragraphs: [
          "Technologies that are essential to provide, secure, or stabilize the Service may operate without optional consent where applicable law permits. Disabling them can prevent authentication, tenant isolation, organization selection, protected requests, synchronization, or other core functions.",
          "Necessary technologies are not used to build advertising profiles. Their data is limited to what is reasonably required for the relevant operational or security purpose.",
        ],
      },
      {
        id: "offline",
        title: "5. Local storage, PWA caches, and offline operation",
        paragraphs: [
          "The application can store session and business-context information in the browser, including authentication state, tenant, organization and agency identifiers, language, theme, and selected workflow data. It can cache application resources, while supported offline functions may use IndexedDB or comparable device storage for drafts, pending actions, synchronization metadata, and locally available records.",
          "Local records can remain on a device until YowSpare replaces them, the browser evicts them, the user clears site data, or the application is removed. Logging out does not necessarily erase every browser cache or offline draft. Users should avoid shared devices for sensitive work and clear site data before transferring or disposing of a device.",
        ],
      },
      {
        id: "advertising",
        title: "6. Advertising, sponsored content, and campaign measurement",
        paragraphs: [
          "YowSpare does not currently use third-party advertising cookies or sensitive inventory data for external behavioral advertising. Product announcements, plan information, or service communications shown inside YowSpare are not necessarily personalized advertising and may be required to administer the customer relationship.",
          "If YowSpare later introduces advertising, sponsored content, conversion measurement, cross-site tracking, or non-essential campaign technologies, it will update this Notice and provide the consent or preference controls required by applicable law before activation. Refusing personalized advertising would not necessarily prevent contextual messages or essential service communications.",
        ],
        bullets: [
          "Customer stock, employee, supplier, approval, and financial records will not be used for external behavioral advertising without an explicit lawful basis and appropriate protection.",
          "Campaign reports should use aggregated or statistical information unless identifiable information is authorized by law, contract, and any required consent.",
          "Advertisers and partners are responsible for the accuracy, legality, pricing, claims, images, and rights associated with content they provide.",
        ],
      },
      {
        id: "third-parties",
        title: "7. Providers, integrations, and customer-added technologies",
        paragraphs: [
          "YowSpare may rely on infrastructure, identity, file storage, payment, support, notification, mapping, security, or error-diagnostic providers. Those providers may process technical information under their own contracts and applicable privacy terms. Material providers are addressed through the Privacy Policy, contractual documentation, or information available on request.",
          "A Customer may connect APIs, webhooks, analytics, scripts, plugins, scanners, external applications, or other services. Unless YowSpare expressly agrees otherwise in writing, the Customer is responsible for reviewing those technologies, providing required notices, obtaining consent, protecting credentials, and controlling resulting transfers.",
        ],
      },
      {
        id: "outside",
        title: "8. Data stored outside the YowSpare service",
        paragraphs: [
          "Browser caches, offline records, downloads, CSV or PDF exports, printouts, screenshots, email attachments, device backups, shared drives, external servers, and connected applications can create copies outside YowSpare-controlled infrastructure.",
          "The Customer controls and is responsible for the security, retention, sharing, and deletion of copies created in its devices, browsers, networks, or third-party tools. Organization administrators should define rules for authorized devices, exports, browser profiles, cache clearing, backups, and employee access.",
        ],
      },
      {
        id: "choices",
        title: "9. Your choices and controls",
        paragraphs: [
          "Available controls vary by browser, operating system, device, deployment, and law. Changing a setting applies prospectively and does not automatically delete records already retained for a lawful security, contractual, or compliance purpose.",
        ],
        bullets: [
          "Use browser settings to inspect, block, or delete cookies and site data.",
          "Clear local storage, IndexedDB, cached files, and service worker data through the browser's site controls.",
          "Manage application permissions, background data, and advertising identifiers through device settings.",
          "Use YowSpare preference controls when non-essential technology choices are offered.",
          "Contact the privacy team for questions or rights described in the Privacy Policy.",
        ],
      },
      {
        id: "blocking",
        title: "10. Effects of blocking or deletion",
        paragraphs: [
          "Blocking non-essential technologies should not prevent access to core stock functions where technically possible. Blocking or deleting necessary session, security, organization-context, local-storage, or cache data can sign the user out, reset preferences, remove offline records, interrupt synchronization, or prevent parts of the Service from working.",
          "Before clearing offline data, users should confirm that pending actions have synchronized. YowSpare cannot restore local-only records that were never transmitted to the deployed service.",
        ],
      },
      {
        id: "retention",
        title: "11. Retention",
        paragraphs: [
          "Session technologies may expire when the browser closes, when the user signs out, or after a security timeout. Preferences and local application data may persist until replaced, expired, evicted, or cleared. Cache duration depends on application updates, browser storage policy, and available device capacity.",
          "Server-side security, API, audit, and diagnostic logs may be retained for the operational, evidential, contractual, and legal periods described in the Privacy Policy or applicable customer agreement.",
        ],
      },
      {
        id: "signals",
        title: "12. Do Not Track and similar signals",
        paragraphs: [
          "Some browsers send Do Not Track, Global Privacy Control, or comparable signals. Their legal effect and technical interpretation vary by jurisdiction. YowSpare will honor signals where required and technically applicable, while prioritizing explicit consent controls, documented preferences, and applicable legal obligations.",
        ],
      },
      {
        id: "security",
        title: "13. Security",
        paragraphs: [
          "YowSpare uses reasonable safeguards for session tokens, browser requests, service infrastructure, and similar technologies under its control. Security remains shared: users and Customers must protect devices, browser profiles, passwords, MFA methods, exports, extensions, integrations, and local networks.",
          "Do not send passwords, API keys, access tokens, or sensitive stock records when first contacting support. Suspected compromise should be reported promptly through the official contact channel.",
        ],
      },
      {
        id: "changes",
        title: "14. Changes and contact",
        paragraphs: [
          "YowSpare may update this Notice when product capabilities, storage methods, providers, advertising practices, or legal requirements change. Material changes will be communicated through the Service, email, or another appropriate channel when required.",
          "Questions about cookies, advertising, local storage, or privacy choices can be sent to tdjotio@gmail.com. Applicable privacy and electronic-communications laws, including the GDPR where relevant, may affect the rights and controls available to a particular person.",
        ],
      },
    ],
  },
  fr: {
    label: "Juridique",
    title: "Notice Cookies et Publicité",
    introduction:
      "Cette Notice explique comment YowSpare utilise les cookies, le stockage du navigateur, les caches PWA, les technologies de l'appareil, les journaux techniques et tout futur outil de publicité ou de mesure de campagne.",
    overviewTitle: "Notre position actuelle",
    overviewBody:
      "YowSpare utilise actuellement les technologies nécessaires à l'authentification, aux préférences, au contexte d'organisation, à la sécurité, aux performances et à certains flux hors ligne. L'application n'utilise actuellement ni cookies publicitaires tiers ni publicité comportementale.",
    highlights: [
      "Le stockage nécessaire assure les sessions sécurisées et le fonctionnement essentiel du produit.",
      "La langue, le thème, l'organisation et l'agence peuvent être mémorisés.",
      "La PWA et les fonctions hors ligne peuvent conserver des fichiers et certains enregistrements sur l'appareil.",
      "Toute publicité ou tout suivi non essentiel nécessitera une notice et des contrôles actualisés avant activation lorsque la loi l'exige.",
    ],
    contents: "Sommaire",
    categoriesTitle: "Catégories de technologies",
    categoriesIntroduction:
      "Les technologies présentes pendant une session dépendent de l'appareil, du navigateur, des fonctions utilisées, de la configuration de l'organisation et de l'environnement de déploiement.",
    categoryHeader: "Catégorie",
    purposeHeader: "Finalité",
    examplesHeader: "Exemples courants",
    statusHeader: "Statut actuel",
    categories: [
      {
        category: "Strictement nécessaires",
        purpose: "Exploiter les comptes, protéger les requêtes, maintenir les sessions autorisées et fournir les fonctions essentielles.",
        examples: "État d'authentification, jetons de sécurité, contexte tenant ou organisation, identifiants de requête.",
        status: "Utilisés lorsque nécessaire",
      },
      {
        category: "Préférences",
        purpose: "Mémoriser les choix de l'utilisateur et éviter des configurations répétitives.",
        examples: "Langue, thème clair ou sombre, organisation active, agence et préférences d'interface.",
        status: "Utilisés selon les choix",
      },
      {
        category: "Hors ligne et performance",
        purpose: "Améliorer la réactivité et prendre en charge certains flux lorsque la connexion est limitée.",
        examples: "Caches du service worker, ressources PWA, IndexedDB, brouillons locaux, métadonnées de synchronisation.",
        status: "Utilisés pour les fonctions compatibles",
      },
      {
        category: "Analytique et diagnostic",
        purpose: "Comprendre la fiabilité, analyser les erreurs, protéger le service et améliorer les performances.",
        examples: "Journaux techniques, contexte d'erreur, horodatage, signaux du navigateur et de l'appareil, requêtes API.",
        status: "Limités aux besoins opérationnels",
      },
      {
        category: "Publicité et mesure",
        purpose: "Afficher ou mesurer des annonces, contenus sponsorisés, campagnes, attributions ou conversions.",
        examples: "Identifiants publicitaires, pixels, campagnes, impressions, clics et limitation de fréquence.",
        status: "Non utilisés actuellement",
      },
    ],
    sections: [
      {
        id: "scope",
        title: "1. Périmètre et articulation avec les autres politiques",
        paragraphs: [
          "Cette Notice s'applique aux sites, applications, applications progressives et services connexes YowSpare qui y renvoient. Elle complète la Politique de confidentialité et les Conditions Générales d'Utilisation. La Politique de confidentialité encadre le traitement général des données personnelles, tandis que cette Notice traite des technologies enregistrées sur un navigateur ou un appareil, associées à une application ou à une requête réseau.",
          "L'entité contractante YowSpare identifiée dans le Bon de commande, la confirmation d'abonnement ou la facture applicable est responsable des technologies qu'elle déploie pour ses propres finalités. Les organisations clientes restent responsables des technologies qu'elles ajoutent indépendamment à leurs sites, appareils, intégrations ou environnements.",
        ],
      },
      {
        id: "technologies",
        title: "2. Cookies et technologies similaires",
        paragraphs: [
          "Les cookies sont de petits enregistrements texte qu'un site peut déposer dans un navigateur. Les technologies similaires comprennent le stockage local, le stockage de session, IndexedDB, les service workers, les caches PWA, les identifiants SDK, les permissions de l'appareil, les pixels, les balises, les événements applicatifs et les journaux techniques côté serveur.",
          "YowSpare peut les utiliser pour maintenir la connexion, mémoriser les préférences, préserver le contexte d'organisation, protéger les comptes, accélérer le chargement, prendre en charge certaines opérations hors ligne, diagnostiquer les incidents et conserver les éléments nécessaires à la sécurité et à l'audit.",
        ],
      },
      {
        id: "necessary",
        title: "4. Technologies strictement nécessaires",
        paragraphs: [
          "Les technologies indispensables à la fourniture, à la sécurité ou à la stabilité du Service peuvent fonctionner sans consentement optionnel lorsque la loi applicable le permet. Leur désactivation peut empêcher l'authentification, l'isolation des tenants, la sélection de l'organisation, les requêtes protégées, la synchronisation ou d'autres fonctions essentielles.",
          "Les technologies nécessaires ne servent pas à créer des profils publicitaires. Leurs données sont limitées à ce qui est raisonnablement requis pour la finalité opérationnelle ou de sécurité concernée.",
        ],
      },
      {
        id: "offline",
        title: "5. Stockage local, caches PWA et fonctionnement hors ligne",
        paragraphs: [
          "L'application peut enregistrer dans le navigateur des informations de session et de contexte métier, notamment l'état d'authentification, les identifiants de tenant, d'organisation et d'agence, la langue, le thème et certaines données de workflow. Elle peut mettre en cache des ressources, tandis que les fonctions hors ligne compatibles peuvent utiliser IndexedDB ou un stockage comparable pour les brouillons, actions en attente, métadonnées de synchronisation et enregistrements disponibles localement.",
          "Les données locales peuvent rester sur l'appareil jusqu'à leur remplacement par YowSpare, leur éviction par le navigateur, l'effacement des données du site ou la suppression de l'application. La déconnexion n'efface pas nécessairement tous les caches ou brouillons hors ligne. Il convient d'éviter les appareils partagés pour les opérations sensibles et d'effacer les données avant de céder un appareil.",
        ],
      },
      {
        id: "advertising",
        title: "6. Publicité, contenus sponsorisés et mesure de campagne",
        paragraphs: [
          "YowSpare n'utilise actuellement ni cookies publicitaires tiers ni données sensibles de stock pour la publicité comportementale externe. Les annonces produit, informations d'offre ou communications de service affichées dans YowSpare ne constituent pas nécessairement de la publicité personnalisée et peuvent être nécessaires à la gestion de la relation client.",
          "Si YowSpare introduit ultérieurement de la publicité, des contenus sponsorisés, une mesure de conversion, un suivi intersite ou des technologies de campagne non essentielles, la présente Notice sera mise à jour et les contrôles de consentement ou de préférences exigés par la loi seront proposés avant activation. Refuser la publicité personnalisée n'empêcherait pas nécessairement les messages contextuels ou communications essentielles.",
        ],
        bullets: [
          "Les données de stock, d'employés, de fournisseurs, d'approbations et les données financières du Client ne seront pas utilisées pour la publicité comportementale externe sans base légale explicite et protection appropriée.",
          "Les rapports de campagne devraient utiliser des données agrégées ou statistiques, sauf si des informations identifiables sont autorisées par la loi, le contrat et tout consentement requis.",
          "Les annonceurs et partenaires sont responsables de l'exactitude, de la légalité, des prix, allégations, images et droits associés aux contenus qu'ils fournissent.",
        ],
      },
      {
        id: "third-parties",
        title: "7. Prestataires, intégrations et technologies ajoutées par le Client",
        paragraphs: [
          "YowSpare peut s'appuyer sur des prestataires d'infrastructure, d'identité, de stockage de fichiers, de paiement, d'assistance, de notification, de cartographie, de sécurité ou de diagnostic d'erreur. Ces prestataires peuvent traiter des informations techniques selon leurs contrats et conditions de confidentialité. Les prestataires importants sont présentés dans la Politique de confidentialité, la documentation contractuelle ou sur demande.",
          "Un Client peut connecter des API, webhooks, outils analytiques, scripts, plugins, scanners, applications externes ou autres services. Sauf accord écrit contraire de YowSpare, le Client doit examiner ces technologies, fournir les informations requises, obtenir les consentements, protéger les identifiants et contrôler les transferts qui en résultent.",
        ],
      },
      {
        id: "outside",
        title: "8. Données stockées hors du service YowSpare",
        paragraphs: [
          "Les caches du navigateur, enregistrements hors ligne, téléchargements, exports CSV ou PDF, impressions, captures d'écran, pièces jointes, sauvegardes d'appareil, disques partagés, serveurs externes et applications connectées peuvent créer des copies hors de l'infrastructure contrôlée par YowSpare.",
          "Le Client contrôle et assume la sécurité, la conservation, le partage et la suppression des copies créées sur ses appareils, navigateurs, réseaux ou outils tiers. Les administrateurs doivent définir des règles sur les appareils autorisés, les exports, les profils de navigateur, le nettoyage des caches, les sauvegardes et l'accès des employés.",
        ],
      },
      {
        id: "choices",
        title: "9. Vos choix et contrôles",
        paragraphs: [
          "Les contrôles disponibles varient selon le navigateur, le système d'exploitation, l'appareil, le déploiement et la loi. La modification d'un paramètre s'applique pour l'avenir et ne supprime pas automatiquement les enregistrements déjà conservés pour une finalité légale, de sécurité, contractuelle ou de conformité.",
        ],
        bullets: [
          "Utilisez les paramètres du navigateur pour consulter, bloquer ou supprimer les cookies et données du site.",
          "Effacez le stockage local, IndexedDB, les fichiers en cache et les données du service worker depuis les contrôles du site.",
          "Gérez les permissions, les données en arrière-plan et les identifiants publicitaires depuis les paramètres de l'appareil.",
          "Utilisez les contrôles de préférences YowSpare lorsque des choix de technologies non essentielles sont proposés.",
          "Contactez l'équipe confidentialité pour les questions ou droits prévus par la Politique de confidentialité.",
        ],
      },
      {
        id: "blocking",
        title: "10. Effets du blocage ou de la suppression",
        paragraphs: [
          "Le blocage des technologies non essentielles ne devrait pas empêcher l'accès aux fonctions principales de stock lorsque cela est techniquement possible. Bloquer ou supprimer les données nécessaires de session, sécurité, contexte d'organisation, stockage local ou cache peut déconnecter l'utilisateur, réinitialiser ses préférences, supprimer des données hors ligne, interrompre la synchronisation ou empêcher certaines fonctions.",
          "Avant d'effacer les données hors ligne, l'utilisateur doit vérifier que les actions en attente ont été synchronisées. YowSpare ne peut pas restaurer les enregistrements uniquement locaux qui n'ont jamais été transmis au service déployé.",
        ],
      },
      {
        id: "retention",
        title: "11. Conservation",
        paragraphs: [
          "Les technologies de session peuvent expirer à la fermeture du navigateur, à la déconnexion ou après un délai de sécurité. Les préférences et données applicatives locales peuvent persister jusqu'à leur remplacement, expiration, éviction ou suppression. La durée des caches dépend des mises à jour, de la politique du navigateur et de la capacité de l'appareil.",
          "Les journaux côté serveur relatifs à la sécurité, aux API, à l'audit et au diagnostic peuvent être conservés pendant les durées opérationnelles, probatoires, contractuelles et légales décrites dans la Politique de confidentialité ou l'accord applicable au Client.",
        ],
      },
      {
        id: "signals",
        title: "12. Do Not Track et signaux similaires",
        paragraphs: [
          "Certains navigateurs transmettent des signaux Do Not Track, Global Privacy Control ou comparables. Leur effet juridique et leur interprétation technique varient selon les juridictions. YowSpare respectera ces signaux lorsqu'ils sont obligatoires et techniquement applicables, tout en privilégiant les contrôles de consentement explicites, les préférences documentées et les obligations légales.",
        ],
      },
      {
        id: "security",
        title: "13. Sécurité",
        paragraphs: [
          "YowSpare applique des mesures raisonnables aux jetons de session, requêtes navigateur, infrastructures du service et technologies similaires sous son contrôle. La sécurité reste partagée : les utilisateurs et Clients doivent protéger leurs appareils, profils de navigateur, mots de passe, moyens MFA, exports, extensions, intégrations et réseaux locaux.",
          "Ne transmettez pas de mot de passe, clé API, jeton d'accès ou donnée de stock sensible lors du premier contact avec l'assistance. Toute suspicion de compromission doit être signalée rapidement par le canal officiel.",
        ],
      },
      {
        id: "changes",
        title: "14. Modifications et contact",
        paragraphs: [
          "YowSpare peut mettre cette Notice à jour lorsque les fonctions, méthodes de stockage, prestataires, pratiques publicitaires ou obligations légales évoluent. Les changements importants seront communiqués dans le Service, par email ou par un autre canal adapté lorsque cela est requis.",
          "Les questions sur les cookies, la publicité, le stockage local ou les choix de confidentialité peuvent être envoyées à tdjotio@gmail.com. Les lois applicables en matière de confidentialité et de communications électroniques, notamment le RGPD lorsqu'il est pertinent, peuvent déterminer les droits disponibles pour une personne.",
        ],
      },
    ],
  },
};

export default function CookiesPage() {
  const { lang } = useT();
  const content = copy[lang === "fr" ? "fr" : "en"];
  const navigationSections = [
    ...content.sections.slice(0, 2),
    { id: "categories", title: content.categoriesTitle },
    ...content.sections.slice(2),
  ];

  return (
    <div className="w-full bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <LegalDocumentHero
        eyebrow={content.label}
        title={content.title}
        introduction={content.introduction}
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <aside>
            <nav aria-label={content.contents} className="lg:sticky lg:top-24">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{content.contents}</h2>
              <ol className="mt-5 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
                {navigationSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block py-1.5 leading-5 text-slate-500 transition hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <main className="min-w-0">
            <MarketingReveal className="border-y border-slate-200 py-8 dark:border-slate-800">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{content.overviewTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.overviewBody}</p>
              <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-700 sm:grid-cols-2 dark:text-slate-200">
                {content.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </MarketingReveal>

            {content.sections.slice(0, 2).map((section) => (
              <NoticeSectionBlock key={section.id} section={section} />
            ))}

            <section id="categories" className="scroll-mt-24 py-10">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                3. {content.categoriesTitle}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-slate-600 dark:text-slate-300">
                {content.categoriesIntroduction}
              </p>
              <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2">
                {content.categories.map((item) => (
                  <article key={item.category} className="border-t border-slate-200 pt-6 dark:border-slate-800">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{item.category}</h3>
                      <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">{item.status}</span>
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase text-blue-700 dark:text-blue-400">{content.purposeHeader}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.purpose}</p>
                    <p className="mt-5 text-xs font-semibold uppercase text-blue-700 dark:text-blue-400">{content.examplesHeader}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.examples}</p>
                  </article>
                ))}
              </div>
            </section>

            {content.sections.slice(2).map((section) => (
              <NoticeSectionBlock key={section.id} section={section} />
            ))}

          </main>
        </div>
      </div>
    </div>
  );
}

function NoticeSectionBlock({ section }: { section: NoticeSection }) {
  return (
    <section id={section.id} className="scroll-mt-24 py-10">
      <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{section.title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-7 text-slate-600 dark:text-slate-300">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {section.bullets ? (
          <ul className="space-y-2 pl-5">
            {section.bullets.map((bullet) => (
              <li key={bullet} className="list-disc pl-1 marker:text-blue-600">
                {bullet}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

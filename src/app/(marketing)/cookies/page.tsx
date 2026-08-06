"use client";

import Link from "next/link";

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
  updatedLabel: string;
  updatedValue: string;
  versionLabel: string;
  versionValue: string;
  scopeLabel: string;
  scopeValue: string;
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
  relatedTitle: string;
  relatedBody: string;
  privacy: string;
  terms: string;
  security: string;
  contactTitle: string;
  contactBody: string;
  contactAction: string;
};

const copy: Record<"en" | "fr", NoticeCopy> = {
  en: {
    label: "Legal",
    title: "Cookies & Advertising Notice",
    introduction:
      "This Notice explains how YowSpare uses cookies, browser storage, PWA caches, device technologies, technical logs, and any future advertising or campaign-measurement tools across its web and mobile inventory services.",
    updatedLabel: "Last updated",
    updatedValue: "July 27, 2026",
    versionLabel: "Document version",
    versionValue: "1.0",
    scopeLabel: "Product scope",
    scopeValue: "Web, PWA and mobile",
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
          "This Notice applies to YowSpare websites, web applications, progressive web applications, mobile applications, and related services that link to it. It supplements the Privacy Policy and Terms of Service. The Privacy Policy controls the broader processing of personal data, while this Notice focuses on technologies stored on or associated with a browser, device, application, or network request.",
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
          "The web application can store session and business-context information in the browser, including authentication state, tenant, organization and agency identifiers, language, theme, and selected workflow data. The PWA can cache application resources, while supported offline functions may use IndexedDB or comparable device storage for drafts, pending actions, synchronization metadata, and locally available records.",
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
          "Browser caches, offline records, downloads, CSV or PDF exports, printouts, screenshots, email attachments, mobile backups, shared drives, external servers, and connected applications can create copies outside YowSpare-controlled infrastructure.",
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
          "Manage application permissions, background data, and advertising identifiers through mobile-device settings.",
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
    relatedTitle: "Related documents",
    relatedBody:
      "Read these documents together for the complete contractual, privacy, and security framework.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    security: "Security",
    contactTitle: "Cookies and privacy questions",
    contactBody:
      "Contact the YowSpare privacy team to ask about browser storage, offline data, future advertising controls, or the technologies used in your deployment.",
    contactAction: "Contact privacy",
  },
  fr: {
    label: "Juridique",
    title: "Notice Cookies et Publicité",
    introduction:
      "Cette Notice explique comment YowSpare utilise les cookies, le stockage du navigateur, les caches PWA, les technologies de l'appareil, les journaux techniques et tout futur outil de publicité ou de mesure de campagne dans ses services web et mobiles de gestion de stock.",
    updatedLabel: "Dernière mise à jour",
    updatedValue: "27 juillet 2026",
    versionLabel: "Version du document",
    versionValue: "1.0",
    scopeLabel: "Périmètre produit",
    scopeValue: "Web, PWA et mobile",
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
          "Cette Notice s'applique aux sites, applications web, applications web progressives, applications mobiles et services connexes YowSpare qui y renvoient. Elle complète la Politique de confidentialité et les Conditions Générales d'Utilisation. La Politique de confidentialité encadre le traitement général des données personnelles, tandis que cette Notice traite des technologies enregistrées sur un navigateur ou un appareil, associées à une application ou à une requête réseau.",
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
          "L'application web peut enregistrer dans le navigateur des informations de session et de contexte métier, notamment l'état d'authentification, les identifiants de tenant, d'organisation et d'agence, la langue, le thème et certaines données de workflow. La PWA peut mettre en cache des ressources, tandis que les fonctions hors ligne compatibles peuvent utiliser IndexedDB ou un stockage comparable pour les brouillons, actions en attente, métadonnées de synchronisation et enregistrements disponibles localement.",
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
          "Les caches du navigateur, enregistrements hors ligne, téléchargements, exports CSV ou PDF, impressions, captures d'écran, pièces jointes, sauvegardes mobiles, disques partagés, serveurs externes et applications connectées peuvent créer des copies hors de l'infrastructure contrôlée par YowSpare.",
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
          "Gérez les permissions, les données en arrière-plan et les identifiants publicitaires depuis les paramètres de l'appareil mobile.",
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
    relatedTitle: "Documents associés",
    relatedBody:
      "Consultez ces documents ensemble pour comprendre le cadre contractuel, de confidentialité et de sécurité.",
    privacy: "Politique de confidentialité",
    terms: "Conditions Générales d'Utilisation",
    security: "Sécurité",
    contactTitle: "Questions sur les cookies et la confidentialité",
    contactBody:
      "Contactez l'équipe confidentialité YowSpare pour toute question sur le stockage navigateur, les données hors ligne, les futurs contrôles publicitaires ou les technologies utilisées dans votre déploiement.",
    contactAction: "Contacter la confidentialité",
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
      <header className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-18 lg:px-8">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.label}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold sm:text-5xl">{content.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
            {content.introduction}
          </p>

          <dl className="mt-10 grid border-y border-slate-200 sm:grid-cols-3 dark:border-slate-800">
            {[
              [content.updatedLabel, content.updatedValue],
              [content.versionLabel, content.versionValue],
              [content.scopeLabel, content.scopeValue],
            ].map(([label, value], index) => (
              <div
                key={label}
                className={`py-4 sm:px-5 ${index > 0 ? "border-t border-slate-200 sm:border-l sm:border-t-0 dark:border-slate-800" : "sm:pl-0"}`}
              >
                <dt className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <aside>
            <nav aria-label={content.contents} className="lg:sticky lg:top-24">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{content.contents}</h2>
              <ol className="mt-4 grid gap-1 border-l border-slate-200 pl-4 text-sm dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-1">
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
            <section className="rounded-lg border border-blue-200 bg-blue-50 p-6 dark:border-blue-900 dark:bg-blue-950/30">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{content.overviewTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.overviewBody}</p>
              <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-700 sm:grid-cols-2 dark:text-slate-200">
                {content.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            {content.sections.slice(0, 2).map((section) => (
              <NoticeSectionBlock key={section.id} section={section} />
            ))}

            <section id="categories" className="scroll-mt-24 border-b border-slate-200 py-9 dark:border-slate-800">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                3. {content.categoriesTitle}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-slate-600 dark:text-slate-300">
                {content.categoriesIntroduction}
              </p>
              <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full min-w-[900px] border-collapse text-left text-sm">
                  <thead className="bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    <tr>
                      {[content.categoryHeader, content.purposeHeader, content.examplesHeader, content.statusHeader].map(
                        (heading, index) => (
                          <th
                            key={heading}
                            className={`border-b border-slate-200 px-4 py-3 font-semibold dark:border-slate-800 ${
                              index < 3 ? "border-r dark:border-slate-800" : ""
                            }`}
                          >
                            {heading}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {content.categories.map((item) => (
                      <tr key={item.category} className="align-top">
                        <th className="border-b border-r border-slate-200 px-4 py-4 font-semibold text-slate-900 dark:border-slate-800 dark:text-white">
                          {item.category}
                        </th>
                        <td className="border-b border-r border-slate-200 px-4 py-4 leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                          {item.purpose}
                        </td>
                        <td className="border-b border-r border-slate-200 px-4 py-4 leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                          {item.examples}
                        </td>
                        <td className="border-b border-slate-200 px-4 py-4 font-medium leading-6 text-slate-700 dark:border-slate-800 dark:text-slate-200">
                          {item.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {content.sections.slice(2).map((section) => (
              <NoticeSectionBlock key={section.id} section={section} />
            ))}

            <section className="mt-6 border-y border-slate-200 py-8 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{content.relatedTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.relatedBody}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                <Link href="/privacy" className="text-blue-700 hover:underline dark:text-blue-400">
                  {content.privacy}
                </Link>
                <Link href="/terms" className="text-blue-700 hover:underline dark:text-blue-400">
                  {content.terms}
                </Link>
                <Link href="/security" className="text-blue-700 hover:underline dark:text-blue-400">
                  {content.security}
                </Link>
              </div>
            </section>

            <section className="mt-10 rounded-lg border border-blue-700 bg-blue-700 px-6 py-8 text-white dark:border-blue-600 dark:bg-blue-800">
              <h2 className="text-xl font-semibold">{content.contactTitle}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">{content.contactBody}</p>
              <a
                href="mailto:tdjotio@gmail.com"
                className="mt-6 inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {content.contactAction}
              </a>
              <p className="mt-3 text-sm text-blue-100">tdjotio@gmail.com</p>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

function NoticeSectionBlock({ section }: { section: NoticeSection }) {
  return (
    <section id={section.id} className="scroll-mt-24 border-b border-slate-200 py-9 dark:border-slate-800">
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

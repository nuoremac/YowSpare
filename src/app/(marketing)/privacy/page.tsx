"use client";

import Link from "next/link";

import { useT } from "@/components/i18n/useT";

type PrivacySection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type DataCategory = {
  category: string;
  examples: string;
  use: string;
};

type PrivacyCopy = {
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
  dataTitle: string;
  dataIntroduction: string;
  categoryHeader: string;
  examplesHeader: string;
  useHeader: string;
  categories: DataCategory[];
  sections: PrivacySection[];
  relatedTitle: string;
  relatedBody: string;
  terms: string;
  security: string;
  cookies: string;
  contact: string;
  contactTitle: string;
  contactBody: string;
  contactAction: string;
};

const copy: Record<"en" | "fr", PrivacyCopy> = {
  en: {
    label: "Privacy",
    title: "Privacy Policy",
    introduction:
      "This Policy explains how personal data is collected, used, stored, disclosed, and protected when people visit YowSpare or use its web and mobile inventory management services. It is designed to give customers, users, and business partners a practical account of YowSpare's data practices.",
    updatedLabel: "Last updated",
    updatedValue: "July 18, 2026",
    versionLabel: "Document version",
    versionValue: "2.0",
    scopeLabel: "Product scope",
    scopeValue: "Web and mobile",
    overviewTitle: "Privacy at a glance",
    overviewBody:
      "These principles summarize our approach. The complete Policy below provides the details and qualifications.",
    highlights: [
      "Customer organizations retain control of the business data they submit.",
      "We do not sell Customer Data or personal data for monetary consideration.",
      "Role-based permissions determine who can access data within an organization.",
      "Offline and session data can remain on a user's device until it is cleared.",
    ],
    contents: "Contents",
    dataTitle: "3. Personal data we process",
    dataIntroduction:
      "The data processed depends on the features used, the Customer's configuration, and the person's relationship with YowSpare. We aim to collect only data reasonably necessary for the purposes described in this Policy.",
    categoryHeader: "Category",
    examplesHeader: "Typical examples",
    useHeader: "Primary use",
    categories: [
      {
        category: "Account and identity",
        examples: "Name, business email, phone number, account identifiers, password and authentication records, verification and MFA status.",
        use: "Create accounts, authenticate users, recover access, prevent fraud, and communicate service information.",
      },
      {
        category: "Organization and workforce",
        examples: "Organization, agency, department, job information, memberships, invitations, roles, permissions, and administrator actions.",
        use: "Maintain tenant context, administer access, support approvals, and enforce organization policies.",
      },
      {
        category: "Inventory and operations",
        examples: "Products, images, suppliers and contacts, stock levels, warehouses, bins, receipts, requests, approvals, work orders, quotations, and movement history.",
        use: "Deliver inventory workflows, trace operations, generate reports, and synchronize authorized records.",
      },
      {
        category: "Files and communications",
        examples: "Profile photos, organization logos, product images, attachments, support messages, and feedback.",
        use: "Display requested content, resolve support issues, and maintain business records supplied by users.",
      },
      {
        category: "Commercial information",
        examples: "Plan, billing contact, order details, invoices, payment status, and tax information when paid services are enabled.",
        use: "Administer subscriptions, process payments through providers, maintain accounts, and meet financial obligations.",
      },
      {
        category: "Device and usage",
        examples: "IP address, browser or device information, language, timestamps, request identifiers, application events, errors, and security logs.",
        use: "Operate, secure, diagnose, support, and improve the Service.",
      },
      {
        category: "Local and offline data",
        examples: "Session token, selected organization and agency, preferences, cached application files, drafts, notes, and locally available workflow records.",
        use: "Maintain the session and business context, support preferences, improve responsiveness, and enable selected offline workflows.",
      },
    ],
    sections: [
      {
        id: "scope",
        title: "1. Scope and responsible entity",
        paragraphs: [
          "This Policy applies to YowSpare websites, web applications, mobile applications, support channels, and related services that link to it (the \"Service\"). It does not govern a third-party product or website that publishes its own privacy notice.",
          "The YowSpare contracting entity identified in the applicable Order Form, subscription confirmation, or invoice is responsible for the personal data it processes for its own purposes. Questions about the identity of the responsible entity or this Policy can be sent to the privacy contact listed below.",
        ],
      },
      {
        id: "roles",
        title: "2. Our data-protection roles",
        paragraphs: [
          "For account administration, product security, contracting, billing, support, and operation of YowSpare's own websites, YowSpare generally determines why and how personal data is processed and acts as controller or an equivalent responsible party under applicable law.",
          "For employee, supplier, inventory, and operational data submitted and managed by a Customer organization, the Customer generally determines the purpose and means of processing. YowSpare processes that data on the Customer's instructions as a processor or service provider. The Customer is responsible for its notices, legal basis, role assignments, and responses to requests from people represented in Customer Data.",
        ],
      },
      {
        id: "sources",
        title: "4. Where data comes from",
        paragraphs: [
          "We receive data directly from users during registration, authentication, profile updates, uploads, forms, support exchanges, and day-to-day inventory operations. Organization owners and administrators may also provide information when they create an organization, invite a user, assign a role, configure a department, or import operational records.",
          "The Service automatically receives limited technical information from browsers, mobile devices, servers, and network requests. We may also receive data from the shared core-services platform, payment and identity providers, or integrations that the Customer chooses to enable.",
        ],
      },
      {
        id: "purposes",
        title: "5. Why we use personal data",
        paragraphs: [
          "We process personal data to provide and administer the Service, authenticate users, maintain organization context, execute inventory workflows, synchronize records, provide support, manage subscriptions, communicate operational notices, secure the platform, investigate incidents, comply with law, and improve reliability and usability.",
          "Depending on applicable law and context, processing is based on performance of a contract, steps requested before entering a contract, compliance with legal obligations, legitimate interests in operating and protecting a business service, consent where required, or the Customer's documented instructions. When consent is the basis, it may be withdrawn for future processing.",
        ],
      },
      {
        id: "organization-access",
        title: "6. Organization access and visibility",
        paragraphs: [
          "YowSpare is a multi-organization business service. Organization owners and authorized administrators can access and manage information associated with their organization, including user identity, membership, role, department, agency, activity, and operational records, according to configured permissions.",
          "A Customer may monitor, export, correct, retain, or delete business records as allowed by the Service and applicable law. Users should direct employment or organization-specific privacy questions to their organization first. YowSpare will assist the Customer where required by the applicable agreement and law.",
        ],
      },
      {
        id: "device-storage",
        title: "7. Device storage and offline use",
        paragraphs: [
          "The current web client uses browser local storage to retain an authentication token and selected tenant, organization, and agency identifiers so that the user's session and business context can continue. It may also store language and theme preferences, locally selected image references, settings, operational drafts, notes, quotations, planning records, workflow state, and similar feature data. The progressive web application may cache application resources for reliability.",
          "Locally stored data can remain on a device until the user signs out, the application replaces it, the browser evicts it, or the user clears application data. Some drafts and caches may remain after sign-out. Users should avoid shared or unmanaged devices, secure the device with an access code, install security updates, and clear site or application data before transferring a device. Mobile clients may use comparable device storage as described by their platform-specific disclosures.",
        ],
      },
      {
        id: "sharing",
        title: "8. How data is disclosed",
        paragraphs: [
          "We disclose personal data only where reasonably necessary to operate the Service, follow Customer instructions, complete a transaction, protect rights and security, or comply with law. We do not sell Customer Data or personal data for monetary consideration.",
        ],
        bullets: [
          "Within the Customer organization, to owners, administrators, and users authorized by role and context.",
          "To infrastructure, core-platform, file-storage, identity, email, support, and payment providers acting under contractual obligations.",
          "To integrations and external services enabled or requested by the Customer.",
          "To professional advisers, auditors, regulators, courts, or public authorities when reasonably necessary or legally required.",
          "In connection with financing, reorganization, merger, acquisition, or asset transfer, subject to appropriate confidentiality and data-protection measures.",
        ],
      },
      {
        id: "transfers",
        title: "9. International processing and data location",
        paragraphs: [
          "YowSpare and its providers may process data in countries where they or their infrastructure operate. Those countries may have different privacy laws. Where applicable law requires safeguards for an international transfer, we use contractual, organizational, or other recognized transfer mechanisms appropriate to the processing.",
          "A specific data-residency commitment applies only when it is stated in an Order Form or data processing agreement. Enterprise customers can request information about material subprocessors and available transfer arrangements through the privacy contact.",
        ],
      },
      {
        id: "retention",
        title: "10. Retention and deletion",
        paragraphs: [
          "We retain personal data only for as long as reasonably necessary for the purpose for which it was collected, to provide the Service, follow the Customer's instructions, protect the platform, resolve disputes, enforce agreements, and meet legal, tax, accounting, or audit obligations. Retention depends on the type of record, plan, Customer configuration, contractual commitments, and applicable law.",
          "When data is no longer required, it is deleted, anonymized, or isolated from routine use. Deletion from backups and distributed systems may occur on a delayed cycle. Local browser or mobile data is controlled from the user's device and may need to be cleared separately. Contractual export and deletion arrangements for Customer Data are described in the applicable Order Form or data processing agreement.",
        ],
      },
      {
        id: "security",
        title: "11. Data security",
        paragraphs: [
          "YowSpare uses technical and organizational measures designed to protect personal data against unauthorized access, disclosure, alteration, loss, and destruction. Measures are selected according to the nature of the data and risk and may include access controls, tenant and organization context, authentication safeguards, logging, backups, secure development practices, and incident response procedures.",
          "No service or transmission method is completely secure. Customers and users share responsibility for strong credentials, multi-factor authentication when available, accurate role assignments, secure endpoints, careful exports, and prompt reporting of suspicious activity. If an incident triggers a legal notification duty, YowSpare will notify affected parties in accordance with applicable law and contractual obligations.",
        ],
      },
      {
        id: "rights",
        title: "12. Privacy rights and requests",
        paragraphs: [
          "Subject to applicable law, a person may have rights to request access, correction, deletion, restriction, objection, or portability of personal data, to withdraw consent, and to lodge a complaint with a competent authority. These rights can be limited where another person's rights, security, legal privilege, recordkeeping duties, or other lawful exceptions apply.",
          "Requests about Customer-controlled organization data should normally be sent first to the relevant organization administrator. Requests about YowSpare-controlled data can be sent to tdjotio@gmail.com. We may verify identity and authority before acting. Authorized agents must provide evidence of their mandate.",
        ],
      },
      {
        id: "cookies",
        title: "13. Cookies, local storage, and analytics",
        paragraphs: [
          "YowSpare may use cookies and equivalent technologies that are necessary for security, request handling, language, display preferences, and application functionality. The current web application primarily uses local storage for session and product context as described above and uses application caches to support progressive web and offline behavior.",
          "YowSpare does not currently use third-party advertising cookies in the application. If non-essential analytics, advertising, or cross-site tracking technologies are introduced, this Policy and any required consent controls will be updated before they are used where consent is required.",
        ],
      },
      {
        id: "decisions-children",
        title: "14. Automated recommendations and children",
        paragraphs: [
          "The Service may generate operational indicators or recommendations, such as stock or reorder insights. These features support human decisions and are not intended to make solely automated decisions that produce legal or similarly significant effects about a person. Customers remain responsible for reviewing recommendations before acting.",
          "YowSpare is a business service and is not directed to children. A Customer must not create accounts for minors or submit children's personal data unless it has a lawful, documented reason and has configured appropriate protections. Contact us if you believe a child's data was submitted without proper authorization.",
        ],
      },
      {
        id: "changes",
        title: "15. Policy changes and contact",
        paragraphs: [
          "We may update this Policy as the Service, providers, or legal requirements change. The date and version at the top identify the current notice. For a material change, we will provide reasonable notice through the Service, by email, or by another appropriate channel before the change takes effect when required.",
          "Applicable privacy and cybersecurity laws depend on the contracting entity, the deployment, and the locations of affected individuals. These may include the GDPR and other national or regional frameworks. Questions, rights requests, and privacy complaints can be sent to the contact below.",
        ],
      },
    ],
    relatedTitle: "Related documents",
    relatedBody:
      "Read the contractual terms governing the Service and the overview of YowSpare's security approach.",
    terms: "Terms of Service",
    security: "Security",
    cookies: "Cookies & Advertising",
    contact: "Contact",
    contactTitle: "Privacy questions and requests",
    contactBody:
      "Contact us to exercise a privacy right, ask about processing, request subprocessor information, or report a concern. Please do not include passwords or sensitive inventory records in your first message.",
    contactAction: "Contact privacy",
  },
  fr: {
    label: "Vie privée",
    title: "Politique de confidentialité",
    introduction:
      "La présente Politique explique comment les données personnelles sont collectées, utilisées, conservées, communiquées et protégées lorsque des personnes visitent YowSpare ou utilisent ses services web et mobiles de gestion de stock. Elle fournit aux clients, utilisateurs et partenaires une présentation concrète des pratiques de YowSpare.",
    updatedLabel: "Dernière mise à jour",
    updatedValue: "18 juillet 2026",
    versionLabel: "Version du document",
    versionValue: "2.0",
    scopeLabel: "Périmètre produit",
    scopeValue: "Web et mobile",
    overviewTitle: "La confidentialité en bref",
    overviewBody:
      "Ces principes résument notre démarche. La Politique complète ci-dessous en précise les détails et les limites.",
    highlights: [
      "Les organisations clientes gardent le contrôle des données métier qu'elles transmettent.",
      "Nous ne vendons ni les Données Client ni les données personnelles contre rémunération.",
      "Les permissions fondées sur les rôles déterminent les accès au sein d'une organisation.",
      "Les données hors ligne et de session peuvent rester sur l'appareil jusqu'à leur suppression.",
    ],
    contents: "Sommaire",
    dataTitle: "3. Données personnelles traitées",
    dataIntroduction:
      "Les données traitées dépendent des fonctionnalités utilisées, de la configuration du Client et de la relation de la personne avec YowSpare. Nous cherchons à ne collecter que les données raisonnablement nécessaires aux finalités décrites dans cette Politique.",
    categoryHeader: "Catégorie",
    examplesHeader: "Exemples courants",
    useHeader: "Utilisation principale",
    categories: [
      {
        category: "Compte et identité",
        examples: "Nom, adresse électronique professionnelle, téléphone, identifiants de compte, mot de passe et traces d'authentification, statut de vérification et d'authentification multifacteur.",
        use: "Créer les comptes, authentifier les utilisateurs, restaurer l'accès, prévenir la fraude et transmettre les informations de service.",
      },
      {
        category: "Organisation et personnel",
        examples: "Organisation, agence, département, fonction, adhésions, invitations, rôles, permissions et actions d'administration.",
        use: "Maintenir le contexte organisationnel, administrer les accès, gérer les approbations et appliquer les politiques de l'organisation.",
      },
      {
        category: "Stock et opérations",
        examples: "Produits, images, fournisseurs et contacts, quantités, entrepôts, emplacements, réceptions, demandes, approbations, ordres de travail, devis et historique des mouvements.",
        use: "Exécuter les flux de stock, tracer les opérations, produire des rapports et synchroniser les enregistrements autorisés.",
      },
      {
        category: "Fichiers et communications",
        examples: "Photos de profil, logos d'organisation, images produit, pièces jointes, messages d'assistance et retours.",
        use: "Afficher le contenu demandé, résoudre les incidents d'assistance et conserver les documents métier fournis par les utilisateurs.",
      },
      {
        category: "Informations commerciales",
        examples: "Offre, contact de facturation, commande, facture, statut de paiement et informations fiscales lorsque les services payants sont activés.",
        use: "Administrer les abonnements, traiter les paiements par des prestataires, tenir les comptes et respecter les obligations financières.",
      },
      {
        category: "Appareil et utilisation",
        examples: "Adresse IP, navigateur ou appareil, langue, horodatage, identifiant de requête, événements applicatifs, erreurs et journaux de sécurité.",
        use: "Exploiter, sécuriser, diagnostiquer, assister et améliorer le Service.",
      },
      {
        category: "Données locales et hors ligne",
        examples: "Jeton de session, organisation et agence sélectionnées, préférences, fichiers d'application en cache, brouillons, notes et enregistrements de workflow disponibles localement.",
        use: "Maintenir la session et le contexte métier, conserver les préférences, améliorer la réactivité et permettre certains flux hors ligne.",
      },
    ],
    sections: [
      {
        id: "scope",
        title: "1. Périmètre et entité responsable",
        paragraphs: [
          "Cette Politique s'applique aux sites, applications web, applications mobiles, canaux d'assistance et services connexes YowSpare qui y renvoient (le « Service »). Elle ne régit pas les produits ou sites tiers qui publient leur propre politique de confidentialité.",
          "L'entité contractante YowSpare identifiée dans le Bon de commande, la confirmation d'abonnement ou la facture applicable est responsable des données personnelles qu'elle traite pour ses propres finalités. Toute question sur l'identité de l'entité responsable ou sur cette Politique peut être adressée au contact indiqué ci-dessous.",
        ],
      },
      {
        id: "roles",
        title: "2. Nos rôles en matière de protection des données",
        paragraphs: [
          "Pour l'administration des comptes, la sécurité du produit, les contrats, la facturation, l'assistance et l'exploitation de ses propres sites, YowSpare détermine généralement les finalités et moyens du traitement et agit comme responsable de traitement ou partie responsable équivalente au sens de la loi applicable.",
          "Pour les données relatives aux employés, fournisseurs, stocks et opérations transmises et gérées par une organisation cliente, le Client détermine généralement les finalités et moyens du traitement. YowSpare traite alors ces données sur instruction du Client en qualité de sous-traitant ou prestataire. Le Client est responsable de ses informations, de sa base légale, de ses rôles et des réponses aux demandes des personnes représentées dans les Données Client.",
        ],
      },
      {
        id: "sources",
        title: "4. Origine des données",
        paragraphs: [
          "Nous recevons les données directement des utilisateurs lors de l'inscription, de l'authentification, des mises à jour du profil, des imports, des formulaires, des échanges avec l'assistance et des opérations quotidiennes de stock. Les propriétaires et administrateurs peuvent aussi fournir des informations lorsqu'ils créent une organisation, invitent un utilisateur, attribuent un rôle, configurent un département ou importent des données opérationnelles.",
          "Le Service reçoit automatiquement des informations techniques limitées provenant des navigateurs, appareils mobiles, serveurs et requêtes réseau. Nous pouvons aussi recevoir des données de la plateforme partagée de services principaux, des prestataires de paiement et d'identité ou des intégrations activées par le Client.",
        ],
      },
      {
        id: "purposes",
        title: "5. Finalités du traitement",
        paragraphs: [
          "Nous traitons les données personnelles pour fournir et administrer le Service, authentifier les utilisateurs, maintenir le contexte d'organisation, exécuter les flux de stock, synchroniser les données, assurer l'assistance, gérer les abonnements, envoyer les communications opérationnelles, sécuriser la plateforme, enquêter sur les incidents, respecter la loi et améliorer la fiabilité et l'ergonomie.",
          "Selon la loi et le contexte, le traitement repose sur l'exécution d'un contrat, des mesures précontractuelles demandées, une obligation légale, l'intérêt légitime à exploiter et protéger un service professionnel, le consentement lorsqu'il est requis ou les instructions documentées du Client. Lorsque le consentement constitue la base, il peut être retiré pour l'avenir.",
        ],
      },
      {
        id: "organization-access",
        title: "6. Accès et visibilité dans l'organisation",
        paragraphs: [
          "YowSpare est un service professionnel multi-organisation. Les propriétaires et administrateurs autorisés peuvent accéder aux informations de leur organisation et les gérer, notamment l'identité, l'adhésion, le rôle, le département, l'agence, l'activité et les données opérationnelles des utilisateurs, selon les permissions configurées.",
          "Un Client peut surveiller, exporter, corriger, conserver ou supprimer les documents métier selon les fonctions du Service et la loi applicable. Les utilisateurs doivent d'abord adresser les questions liées à leur emploi ou à leur organisation à cette dernière. YowSpare assistera le Client lorsque l'accord applicable et la loi l'exigent.",
        ],
      },
      {
        id: "device-storage",
        title: "7. Stockage sur l'appareil et utilisation hors ligne",
        paragraphs: [
          "Le client web actuel utilise le stockage local du navigateur pour conserver un jeton d'authentification ainsi que les identifiants du tenant, de l'organisation et de l'agence sélectionnés, afin de maintenir la session et le contexte métier. Il peut aussi conserver la langue, le thème, des références d'images locales, des paramètres, brouillons opérationnels, notes, devis, données de planification, états de workflow et informations similaires. L'application web progressive peut mettre en cache des ressources pour améliorer sa fiabilité.",
          "Les données locales peuvent rester sur un appareil jusqu'à la déconnexion, leur remplacement par l'application, leur éviction par le navigateur ou la suppression des données par l'utilisateur. Certains brouillons et caches peuvent subsister après la déconnexion. Il convient d'éviter les appareils partagés ou non administrés, de sécuriser l'appareil, d'installer les mises à jour et d'effacer les données du site avant de céder un appareil. Les clients mobiles peuvent utiliser un stockage comparable décrit dans leurs informations propres à la plateforme.",
        ],
      },
      {
        id: "sharing",
        title: "8. Communication des données",
        paragraphs: [
          "Nous communiquons les données personnelles uniquement lorsque cela est raisonnablement nécessaire pour exploiter le Service, suivre les instructions du Client, réaliser une transaction, protéger les droits et la sécurité ou respecter la loi. Nous ne vendons ni les Données Client ni les données personnelles contre rémunération.",
        ],
        bullets: [
          "Au sein de l'organisation cliente, aux propriétaires, administrateurs et utilisateurs autorisés par leur rôle et leur contexte.",
          "Aux prestataires d'infrastructure, de plateforme principale, de stockage de fichiers, d'identité, de messagerie, d'assistance et de paiement soumis à des obligations contractuelles.",
          "Aux intégrations et services externes activés ou demandés par le Client.",
          "Aux conseils professionnels, auditeurs, régulateurs, juridictions ou autorités publiques lorsque cela est raisonnablement nécessaire ou imposé par la loi.",
          "Dans le cadre d'un financement, d'une réorganisation, d'une fusion, d'une acquisition ou d'un transfert d'actifs, sous réserve de mesures appropriées de confidentialité et de protection des données.",
        ],
      },
      {
        id: "transfers",
        title: "9. Traitement international et localisation",
        paragraphs: [
          "YowSpare et ses prestataires peuvent traiter des données dans les pays où ils exercent ou exploitent leur infrastructure. Ces pays peuvent appliquer des règles de confidentialité différentes. Lorsque la loi exige des garanties pour un transfert international, nous utilisons les mécanismes contractuels, organisationnels ou reconnus adaptés au traitement.",
          "Un engagement particulier de résidence des données ne s'applique que s'il figure dans un Bon de commande ou un accord de traitement des données. Les clients Enterprise peuvent demander des informations sur les sous-traitants importants et les mécanismes de transfert disponibles auprès du contact chargé de la confidentialité.",
        ],
      },
      {
        id: "retention",
        title: "10. Conservation et suppression",
        paragraphs: [
          "Nous conservons les données personnelles uniquement pendant la durée raisonnablement nécessaire à leur finalité, à la fourniture du Service, aux instructions du Client, à la protection de la plateforme, au règlement des litiges, à l'application des accords et au respect des obligations légales, fiscales, comptables ou d'audit. La durée dépend du type de document, de l'offre, de la configuration du Client, des engagements contractuels et de la loi.",
          "Lorsque les données ne sont plus nécessaires, elles sont supprimées, anonymisées ou isolées de l'utilisation courante. La suppression des sauvegardes et systèmes distribués peut suivre un cycle différé. Les données du navigateur ou de l'application mobile sont contrôlées depuis l'appareil et peuvent devoir être effacées séparément. Les modalités contractuelles d'export et de suppression figurent dans le Bon de commande ou l'accord de traitement des données applicable.",
        ],
      },
      {
        id: "security",
        title: "11. Sécurité des données",
        paragraphs: [
          "YowSpare applique des mesures techniques et organisationnelles destinées à protéger les données personnelles contre l'accès, la divulgation, la modification, la perte et la destruction non autorisés. Ces mesures sont choisies selon la nature des données et les risques et peuvent inclure des contrôles d'accès, le contexte tenant et organisation, des protections d'authentification, la journalisation, des sauvegardes, des pratiques de développement sécurisé et des procédures de réponse aux incidents.",
          "Aucun service ni mode de transmission n'est totalement sécurisé. Les Clients et utilisateurs partagent la responsabilité des identifiants robustes, de l'authentification multifacteur lorsqu'elle est disponible, de l'exactitude des rôles, de la sécurité des terminaux, de la prudence lors des exports et du signalement rapide des activités suspectes. Si un incident déclenche une obligation de notification, YowSpare informera les parties concernées conformément à la loi et aux engagements contractuels.",
        ],
      },
      {
        id: "rights",
        title: "12. Droits et demandes",
        paragraphs: [
          "Sous réserve de la loi applicable, une personne peut disposer de droits d'accès, de rectification, de suppression, de limitation, d'opposition ou de portabilité, du droit de retirer son consentement et de saisir une autorité compétente. Ces droits peuvent être limités par les droits d'autrui, la sécurité, le secret professionnel, les obligations d'archivage ou d'autres exceptions légales.",
          "Les demandes relatives aux données contrôlées par une organisation cliente doivent normalement être adressées d'abord à son administrateur. Les demandes relatives aux données contrôlées par YowSpare peuvent être envoyées à tdjotio@gmail.com. Nous pouvons vérifier l'identité et le pouvoir du demandeur avant d'agir. Les mandataires doivent justifier leur mandat.",
        ],
      },
      {
        id: "cookies",
        title: "13. Cookies, stockage local et mesures d'audience",
        paragraphs: [
          "YowSpare peut utiliser des cookies et technologies équivalentes nécessaires à la sécurité, au traitement des requêtes, à la langue, aux préférences d'affichage et au fonctionnement de l'application. L'application web actuelle utilise principalement le stockage local pour la session et le contexte produit, comme décrit ci-dessus, ainsi que des caches applicatifs pour les fonctions web progressives et hors ligne.",
          "YowSpare n'utilise actuellement pas de cookies publicitaires tiers dans l'application. Si des technologies non essentielles de mesure d'audience, de publicité ou de suivi intersite sont ajoutées, cette Politique et les contrôles de consentement requis seront mis à jour avant leur utilisation lorsque le consentement est nécessaire.",
        ],
      },
      {
        id: "decisions-children",
        title: "14. Recommandations automatisées et mineurs",
        paragraphs: [
          "Le Service peut produire des indicateurs ou recommandations opérationnelles, notamment sur le stock ou le réapprovisionnement. Ces fonctions assistent la décision humaine et ne sont pas destinées à prendre seules des décisions produisant des effets juridiques ou comparables sur une personne. Le Client reste responsable de vérifier les recommandations avant d'agir.",
          "YowSpare est un service professionnel qui ne s'adresse pas aux enfants. Un Client ne doit pas créer de compte pour un mineur ni transmettre ses données sans motif légal documenté et protections adaptées. Contactez-nous si vous pensez que les données d'un enfant ont été transmises sans autorisation appropriée.",
        ],
      },
      {
        id: "changes",
        title: "15. Évolutions de la Politique et contact",
        paragraphs: [
          "Nous pouvons mettre cette Politique à jour lorsque le Service, les prestataires ou les exigences légales évoluent. La date et la version en haut de page identifient la politique actuelle. En cas de modification importante, nous fournirons un préavis raisonnable dans le Service, par courrier électronique ou par un autre canal approprié avant son entrée en vigueur lorsque la loi l'exige.",
          "Les lois applicables en matière de confidentialité et de cybersécurité dépendent de l'entité contractante, du déploiement et de la localisation des personnes concernées. Elles peuvent inclure le RGPD ainsi que d'autres cadres nationaux ou régionaux. Les questions, demandes de droits et réclamations peuvent être envoyées au contact ci-dessous.",
        ],
      },
    ],
    relatedTitle: "Documents associés",
    relatedBody:
      "Consultez les conditions contractuelles du Service et la présentation de l'approche de sécurité de YowSpare.",
    terms: "Conditions Générales d'Utilisation",
    security: "Sécurité",
    cookies: "Cookies et publicité",
    contact: "Contact",
    contactTitle: "Questions et demandes relatives à la vie privée",
    contactBody:
      "Contactez-nous pour exercer un droit, poser une question sur un traitement, demander des informations sur les sous-traitants ou signaler une préoccupation. N'incluez pas de mot de passe ni de données de stock sensibles dans votre premier message.",
    contactAction: "Contacter le service confidentialité",
  },
};

export default function PrivacyPage() {
  const { lang } = useT();
  const content = copy[lang === "fr" ? "fr" : "en"];
  const navigationSections = [
    ...content.sections.slice(0, 2),
    { id: "data", title: content.dataTitle, paragraphs: [] },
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
              <PrivacySectionBlock key={section.id} section={section} />
            ))}

            <section id="data" className="scroll-mt-24 border-b border-slate-200 py-9 dark:border-slate-800">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{content.dataTitle}</h2>
              <p className="mt-4 text-[15px] leading-7 text-slate-600 dark:text-slate-300">
                {content.dataIntroduction}
              </p>
              <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="min-w-[760px] w-full border-collapse text-left text-sm">
                  <thead className="bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    <tr>
                      <th className="w-[21%] border-b border-r border-slate-200 px-4 py-3 font-semibold dark:border-slate-800">
                        {content.categoryHeader}
                      </th>
                      <th className="w-[42%] border-b border-r border-slate-200 px-4 py-3 font-semibold dark:border-slate-800">
                        {content.examplesHeader}
                      </th>
                      <th className="border-b border-slate-200 px-4 py-3 font-semibold dark:border-slate-800">
                        {content.useHeader}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {content.categories.map((item) => (
                      <tr key={item.category} className="align-top">
                        <th className="border-r border-slate-200 px-4 py-4 font-semibold text-slate-900 dark:border-slate-800 dark:text-white">
                          {item.category}
                        </th>
                        <td className="border-r border-slate-200 px-4 py-4 leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                          {item.examples}
                        </td>
                        <td className="px-4 py-4 leading-6 text-slate-600 dark:text-slate-300">{item.use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {content.sections.slice(2).map((section) => (
              <PrivacySectionBlock key={section.id} section={section} />
            ))}

            <section className="mt-6 border-y border-slate-200 py-8 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{content.relatedTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.relatedBody}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                <Link href="/terms" className="text-blue-700 hover:underline dark:text-blue-400">
                  {content.terms}
                </Link>
                <Link href="/security" className="text-blue-700 hover:underline dark:text-blue-400">
                  {content.security}
                </Link>
                <Link href="/cookies" className="text-blue-700 hover:underline dark:text-blue-400">
                  {content.cookies}
                </Link>
                <Link href="/contact" className="text-blue-700 hover:underline dark:text-blue-400">
                  {content.contact}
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

function PrivacySectionBlock({ section }: { section: PrivacySection }) {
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

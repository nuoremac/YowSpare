"use client";

import Link from "next/link";

import { useT } from "@/components/i18n/useT";

type TermsSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type TermsCopy = {
  label: string;
  title: string;
  introduction: string;
  acceptance: string;
  effectiveLabel: string;
  effectiveValue: string;
  versionLabel: string;
  versionValue: string;
  jurisdictionLabel: string;
  jurisdictionValue: string;
  overviewTitle: string;
  overviewBody: string;
  highlights: string[];
  contents: string;
  sections: TermsSection[];
  relatedTitle: string;
  relatedBody: string;
  privacy: string;
  security: string;
  cookies: string;
  contact: string;
  contactTitle: string;
  contactBody: string;
  contactAction: string;
};

const copy: Record<"en" | "fr", TermsCopy> = {
  en: {
    label: "Legal",
    title: "Terms of Service",
    introduction:
      "These Terms establish the rules for accessing and using YowSpare's web, mobile, and related inventory management services. They are written for organizations that need a clear, accountable framework for running business-critical stock operations.",
    acceptance:
      "By creating an account, accepting an Order Form, or using the Service, you agree to these Terms. If you act for an organization, you confirm that you have authority to bind that organization.",
    effectiveLabel: "Effective date",
    effectiveValue: "July 27, 2026",
    versionLabel: "Document version",
    versionValue: "2.2",
    jurisdictionLabel: "Governing framework",
    jurisdictionValue: "Defined in the applicable Order Form",
    overviewTitle: "Agreement at a glance",
    overviewBody:
      "This summary helps you navigate the agreement. It does not replace the complete terms below.",
    highlights: [
      "Your organization retains ownership of Customer Data.",
      "Organization administrators control users, roles, permissions, and operational approvals.",
      "Commercial commitments are defined by the applicable plan or Order Form.",
      "Offline records must synchronize before they are treated as the final system state.",
      "Customers control and protect copies exported or stored outside the Service.",
    ],
    contents: "Contents",
    sections: [
      {
        id: "agreement",
        title: "1. Agreement and contract hierarchy",
        paragraphs: [
          "These Terms form a binding agreement between the person or organization using the Service (the \"Customer\") and the YowSpare contracting entity identified in the applicable Order Form, subscription confirmation, or invoice (\"YowSpare\", \"we\", or \"us\").",
          "The agreement may also include an Order Form, a data processing agreement, a service-level agreement, and policies expressly incorporated by reference. If documents conflict, the Order Form controls commercial terms, the data processing agreement controls personal-data processing, and these Terms control all other matters, unless the parties agree otherwise in writing.",
        ],
      },
      {
        id: "service",
        title: "2. The Service",
        paragraphs: [
          "YowSpare provides web and mobile tools for managing enterprise inventory, including products, categories, suppliers, warehouses, bins, receipts, stock movements, requests, approvals, work orders, reports, and organization administration. Features available to a Customer depend on its plan, configuration, permissions, and deployment environment.",
          "Subject to this agreement and payment of applicable fees, YowSpare grants the Customer a limited, non-exclusive, non-transferable right to access and use the Service for its internal business operations during the subscription term.",
        ],
      },
      {
        id: "accounts",
        title: "3. Accounts and organization administration",
        paragraphs: [
          "The Customer must provide accurate account information and keep it current. Each account is personal to its authorized user. Credentials may not be shared, and the Customer must promptly report suspected unauthorized access.",
          "The organization owner and designated administrators are responsible for inviting users, assigning roles, configuring permissions, selecting agencies and departments, and approving access to Customer Data. Actions performed through an administrator account are treated as authorized by the Customer unless YowSpare has been notified of a compromise.",
        ],
      },
      {
        id: "acceptable-use",
        title: "4. Acceptable use",
        paragraphs: [
          "The Customer and its users must use the Service lawfully, follow documented operating limits, and avoid conduct that could compromise the Service or other customers.",
        ],
        bullets: [
          "Do not attempt to bypass authentication, tenant isolation, role permissions, or usage limits.",
          "Do not upload malicious code, unlawfully collected data, or content that infringes third-party rights.",
          "Do not reverse engineer, resell, sublicense, or use the Service to build a competing product, except where applicable law expressly permits it.",
          "Do not disrupt infrastructure, probe vulnerabilities without written authorization, or use automated access that materially degrades the Service.",
        ],
      },
      {
        id: "customer-responsibilities",
        title: "5. Customer responsibilities",
        paragraphs: [
          "The Customer is responsible for its inventory policies, source records, approvals, physical stock controls, and the accuracy of data entered by its users. YowSpare supports operational decisions but does not replace physical verification, accounting controls, safety procedures, or professional judgment.",
          "The Customer must configure role-based access according to least-privilege principles, review access regularly, and ensure that users are trained for the operations they perform. The Customer is also responsible for compatible devices, network access, and any internal system connected to the Service.",
          "The Customer controls and is responsible for Customer Data copied outside the Service through browser storage, offline records, downloads, exports, printouts, screenshots, email, backups, shared drives, personal devices, or third-party tools. It must define appropriate access, retention, encryption, sharing, and deletion rules for those copies.",
        ],
      },
      {
        id: "offline",
        title: "6. Offline operation and synchronization",
        paragraphs: [
          "Some YowSpare clients may allow authorized users to view or record selected data while connectivity is unavailable. Offline data can be incomplete, outdated, or affected by operations performed on another device. A locally recorded action is not the final shared system state until synchronization succeeds and server-side validation is complete.",
          "The Customer must review synchronization warnings and conflicts before relying on quantities, reservations, approvals, or stock locations for irreversible operations. Availability of offline features varies by device, operating system, browser, plan, and configuration.",
        ],
      },
      {
        id: "fees",
        title: "7. Plans, fees, and taxes",
        paragraphs: [
          "Plans, usage allowances, subscription periods, prices, and payment terms are stated on the applicable Order Form or at checkout. Unless that document states otherwise, fees are non-refundable, due in the invoiced currency, and exclusive of taxes, duties, and bank charges for which the Customer is responsible.",
          "Renewal and price-change terms are governed by the Order Form or subscription confirmation. YowSpare will provide notice of material pricing changes before they apply to a renewal period. Failure to pay undisputed fees may result in restricted access or suspension after reasonable notice.",
        ],
      },
      {
        id: "data",
        title: "8. Customer Data and privacy",
        paragraphs: [
          "The Customer retains all rights in data, files, images, records, and content submitted to the Service by or for the Customer (\"Customer Data\"). The Customer grants YowSpare the limited rights necessary to host, process, transmit, back up, and display Customer Data solely to provide, secure, support, and improve the Service.",
          "The Customer is responsible for having a lawful basis to collect and process Customer Data and for providing required notices to its users, employees, suppliers, and other data subjects. Personal data is handled under the Privacy Policy and, where applicable, a signed data processing agreement.",
          "Cookies, browser storage, PWA caches, device technologies, and any advertising or campaign-measurement tools are governed by the Cookies & Advertising Notice. That notice forms part of the Service's privacy and transparency framework.",
        ],
      },
      {
        id: "security",
        title: "9. Security and incident cooperation",
        paragraphs: [
          "YowSpare maintains technical and organizational safeguards designed to protect the confidentiality, integrity, and availability of the Service. Security is a shared responsibility: the Customer must protect credentials, endpoints, integrations, exports, and administrator access under its control.",
          "Each party will promptly notify the other of a confirmed security incident that materially affects the other party's systems or data and will reasonably cooperate with investigation, containment, and legally required notifications. Current security information is available on the Security page.",
        ],
      },
      {
        id: "third-parties",
        title: "10. Third-party services and integrations",
        paragraphs: [
          "The Service may interoperate with hosting providers, identity services, payment providers, application stores, email services, APIs, or Customer-selected integrations. Third-party products are governed by their own terms and are not controlled by YowSpare.",
          "YowSpare is not responsible for a third party's availability, changes, or handling of data outside YowSpare's control. The Customer authorizes data exchange requested through integrations it enables and is responsible for reviewing the provider's terms before activation.",
          "The Customer must protect API keys, webhook secrets, access tokens, endpoint configurations, mappings, retries, logs, and connected systems under its control. YowSpare may restrict an integration when reasonably necessary to address abuse, excessive load, non-payment, legal non-compliance, or a material security risk.",
        ],
      },
      {
        id: "intellectual-property",
        title: "11. Intellectual property and feedback",
        paragraphs: [
          "YowSpare and its licensors retain all rights in the Service, software, design, documentation, trademarks, and related technology. Except for the access right expressly granted in these Terms, no intellectual-property rights are transferred to the Customer.",
          "If the Customer provides suggestions or feedback, YowSpare may use them without restriction or payment, provided that doing so does not identify the Customer or disclose its Confidential Information. YowSpare will not use Customer Data to train a public or third-party artificial-intelligence model unless the Customer expressly agrees in writing.",
        ],
      },
      {
        id: "confidentiality",
        title: "12. Confidentiality",
        paragraphs: [
          "Each party may receive non-public business, technical, financial, or security information from the other (\"Confidential Information\"). The receiving party will use it only to perform this agreement, protect it with reasonable care, and disclose it only to personnel and providers who need it and are bound by confidentiality obligations.",
          "Confidential Information excludes information that becomes public without breach, was lawfully known without restriction, is received lawfully from another source, or is independently developed. Legally compelled disclosure is permitted after notice where the law allows it.",
        ],
      },
      {
        id: "availability",
        title: "13. Availability, support, and changes",
        paragraphs: [
          "YowSpare works to provide a reliable Service, but availability targets, support response times, maintenance windows, and service credits apply only when expressly stated in an Order Form or service-level agreement. Preview, beta, and evaluation features are provided without production commitments and may change or end at any time.",
          "YowSpare may update the Service to improve security, performance, usability, or legal compliance. We will provide reasonable advance notice when a material change is expected to substantially reduce core functionality purchased for an active subscription, except when urgent security, legal, or third-party changes require faster action.",
        ],
      },
      {
        id: "termination",
        title: "14. Suspension, termination, and data return",
        paragraphs: [
          "Either party may terminate as provided in the Order Form. A party may also terminate for a material breach that remains uncured after reasonable written notice, or immediately when continued performance would violate law. YowSpare may suspend access when reasonably necessary to address a security risk, unlawful use, material service disruption, or overdue undisputed fees.",
          "On termination, the Customer's access ends and outstanding fees become due. Subject to technical and legal constraints, YowSpare will provide a reasonable opportunity to export Customer Data as stated in the applicable plan or Order Form. After that period, data may be deleted or anonymized, except where retention is legally required.",
        ],
      },
      {
        id: "warranties",
        title: "15. Warranties and disclaimers",
        paragraphs: [
          "Each party warrants that it has authority to enter into this agreement. YowSpare warrants that the Service will perform materially in accordance with its applicable documentation under normal authorized use. The Customer's exclusive remedy for a verified breach of this warranty is correction, re-performance, or termination and refund of prepaid fees for the affected unused period, at YowSpare's reasonable option.",
          "To the maximum extent permitted by law, the Service is otherwise provided without implied warranties, including merchantability, fitness for a particular purpose, uninterrupted operation, or error-free results. YowSpare does not guarantee that digital records always match physical inventory without proper Customer controls and reconciliation.",
        ],
      },
      {
        id: "liability",
        title: "16. Limitation of liability",
        paragraphs: [
          "To the maximum extent permitted by law, neither party will be liable for indirect, incidental, special, exemplary, or consequential damages, or for lost profits, revenue, goodwill, or business interruption arising from this agreement, even if advised that such loss was possible.",
          "Except for payment obligations, fraud, willful misconduct, infringement or misappropriation of intellectual-property rights, breach of confidentiality, or liability that cannot legally be limited, each party's aggregate liability arising from the Service will not exceed the fees paid or payable by the Customer for the Service during the twelve months preceding the event giving rise to the claim.",
        ],
      },
      {
        id: "law",
        title: "17. Governing law and disputes",
        paragraphs: [
          "This agreement is governed by the law and jurisdiction identified in the applicable Order Form or subscription confirmation. If no governing law is specified, the law and competent courts associated with the YowSpare contracting entity identified on the Customer's invoice apply, subject to mandatory law. Before filing formal proceedings, the parties will attempt in good faith to resolve a dispute through written notice and management-level discussion for at least thirty days.",
          "Any valid arbitration or jurisdiction clause in the applicable Order Form takes priority for the relevant engagement. Nothing prevents either party from seeking urgent protective or injunctive relief where legally available.",
        ],
      },
      {
        id: "general",
        title: "18. General terms and notices",
        paragraphs: [
          "Neither party may assign this agreement without the other's consent, except to an affiliate or in connection with a merger, reorganization, or sale of substantially all relevant assets, provided the assignee accepts these obligations. Neither party is liable for delay caused by events beyond its reasonable control, except for payment obligations.",
          "If any provision is unenforceable, it will be limited to the minimum extent necessary and the remaining provisions will continue. A failure to enforce a provision is not a waiver. These Terms and incorporated documents are the entire agreement concerning the Service. Legal notices must be sent through the contact details below and to the Customer account or billing contact on record.",
        ],
      },
    ],
    relatedTitle: "Related policies",
    relatedBody:
      "These documents explain how YowSpare protects data and operates its security program.",
    privacy: "Privacy Policy",
    security: "Security",
    cookies: "Cookies & Advertising",
    contact: "Contact",
    contactTitle: "Legal and contracting questions",
    contactBody:
      "For contract notices, enterprise terms, data-processing requests, or questions about this agreement, contact the YowSpare team.",
    contactAction: "Contact legal",
  },
  fr: {
    label: "Juridique",
    title: "Conditions Générales d'Utilisation",
    introduction:
      "Les présentes Conditions définissent les règles d'accès et d'utilisation des services web, mobiles et connexes de gestion de stock YowSpare. Elles offrent aux organisations un cadre clair et responsable pour piloter des opérations de stock essentielles à leur activité.",
    acceptance:
      "En créant un compte, en acceptant un Bon de commande ou en utilisant le Service, vous acceptez les présentes Conditions. Si vous agissez pour une organisation, vous confirmez disposer du pouvoir nécessaire pour l'engager.",
    effectiveLabel: "Date d'entrée en vigueur",
    effectiveValue: "27 juillet 2026",
    versionLabel: "Version du document",
    versionValue: "2.2",
    jurisdictionLabel: "Cadre juridique",
    jurisdictionValue: "Défini dans le Bon de commande applicable",
    overviewTitle: "L'accord en un coup d'œil",
    overviewBody:
      "Ce résumé facilite la lecture de l'accord. Il ne remplace pas les conditions complètes ci-dessous.",
    highlights: [
      "Votre organisation conserve la propriété de ses Données Client.",
      "Les administrateurs contrôlent les utilisateurs, les rôles, les permissions et les approbations.",
      "Les engagements commerciaux sont définis par l'offre ou le Bon de commande applicable.",
      "Les opérations hors ligne doivent être synchronisées avant de constituer l'état définitif du système.",
      "Le Client contrôle et protège les copies exportées ou stockées hors du Service.",
    ],
    contents: "Sommaire",
    sections: [
      {
        id: "agreement",
        title: "1. Accord et hiérarchie contractuelle",
        paragraphs: [
          "Les présentes Conditions constituent un accord contraignant entre la personne ou l'organisation qui utilise le Service (le « Client ») et l'entité contractante YowSpare identifiée dans le Bon de commande, la confirmation d'abonnement ou la facture applicable (« YowSpare », « nous » ou « notre »).",
          "L'accord peut également comprendre un Bon de commande, un accord de traitement des données, un accord de niveau de service et les politiques expressément incorporées par référence. En cas de contradiction, le Bon de commande prévaut pour les conditions commerciales, l'accord de traitement des données pour les données personnelles et les présentes Conditions pour les autres sujets, sauf accord écrit contraire.",
        ],
      },
      {
        id: "service",
        title: "2. Le Service",
        paragraphs: [
          "YowSpare fournit des outils web et mobiles pour gérer le stock d'une entreprise, notamment les produits, catégories, fournisseurs, entrepôts, emplacements, réceptions, mouvements de stock, demandes, approbations, ordres de travail, rapports et paramètres d'organisation. Les fonctionnalités disponibles dépendent de l'offre, de la configuration, des permissions et de l'environnement de déploiement du Client.",
          "Sous réserve du respect du présent accord et du paiement des frais applicables, YowSpare accorde au Client un droit limité, non exclusif et non transférable d'accéder au Service et de l'utiliser pour ses besoins professionnels internes pendant la durée de l'abonnement.",
        ],
      },
      {
        id: "accounts",
        title: "3. Comptes et administration de l'organisation",
        paragraphs: [
          "Le Client doit fournir des informations exactes et les maintenir à jour. Chaque compte est personnel à son utilisateur autorisé. Les identifiants ne doivent pas être partagés et toute suspicion d'accès non autorisé doit être signalée rapidement.",
          "Le propriétaire de l'organisation et les administrateurs désignés sont responsables des invitations, des rôles, des permissions, des agences, des départements et des autorisations d'accès aux Données Client. Les actions réalisées depuis un compte administrateur sont réputées autorisées par le Client tant que YowSpare n'a pas été informé d'une compromission.",
        ],
      },
      {
        id: "acceptable-use",
        title: "4. Utilisation acceptable",
        paragraphs: [
          "Le Client et ses utilisateurs doivent employer le Service conformément à la loi, respecter les limites d'exploitation documentées et éviter tout comportement susceptible de compromettre le Service ou les autres clients.",
        ],
        bullets: [
          "Ne pas contourner l'authentification, l'isolation des organisations, les permissions ou les limites d'utilisation.",
          "Ne pas charger de code malveillant, de données collectées illégalement ou de contenu portant atteinte aux droits de tiers.",
          "Ne pas désassembler, revendre, concéder en sous-licence ou utiliser le Service pour créer un produit concurrent, sauf autorisation expresse de la loi.",
          "Ne pas perturber l'infrastructure, tester des vulnérabilités sans autorisation écrite ou utiliser des accès automatisés qui dégradent sensiblement le Service.",
        ],
      },
      {
        id: "customer-responsibilities",
        title: "5. Responsabilités du Client",
        paragraphs: [
          "Le Client demeure responsable de ses politiques de stock, documents sources, approbations, contrôles physiques et de l'exactitude des données saisies par ses utilisateurs. YowSpare aide à la prise de décision opérationnelle, mais ne remplace ni la vérification physique, ni les contrôles comptables, ni les procédures de sécurité, ni le jugement professionnel.",
          "Le Client doit configurer les accès selon le principe du moindre privilège, les réexaminer régulièrement et former les utilisateurs aux opérations qu'ils réalisent. Il est également responsable des appareils compatibles, de la connectivité et des systèmes internes connectés au Service.",
          "Le Client contrôle et assume la responsabilité des Données Client copiées hors du Service au moyen du stockage navigateur, des enregistrements hors ligne, téléchargements, exports, impressions, captures d'écran, emails, sauvegardes, disques partagés, appareils personnels ou outils tiers. Il doit définir les règles adaptées d'accès, conservation, chiffrement, partage et suppression de ces copies.",
        ],
      },
      {
        id: "offline",
        title: "6. Fonctionnement hors ligne et synchronisation",
        paragraphs: [
          "Certains clients YowSpare peuvent permettre aux utilisateurs autorisés de consulter ou d'enregistrer des données sélectionnées sans connexion. Les données hors ligne peuvent être incomplètes, obsolètes ou affectées par des opérations réalisées sur un autre appareil. Une action enregistrée localement ne constitue pas l'état partagé définitif tant que la synchronisation et la validation côté serveur n'ont pas abouti.",
          "Le Client doit examiner les avertissements et conflits de synchronisation avant de s'appuyer sur les quantités, réservations, approbations ou emplacements pour une opération irréversible. Les fonctions hors ligne varient selon l'appareil, le système d'exploitation, le navigateur, l'offre et la configuration.",
        ],
      },
      {
        id: "fees",
        title: "7. Offres, frais et taxes",
        paragraphs: [
          "Les offres, quotas, périodes d'abonnement, prix et modalités de paiement figurent dans le Bon de commande ou lors de la souscription. Sauf indication contraire, les frais ne sont pas remboursables, sont dus dans la devise facturée et n'incluent pas les taxes, droits et frais bancaires à la charge du Client.",
          "Le renouvellement et les changements de prix sont régis par le Bon de commande ou la confirmation d'abonnement. YowSpare informera le Client de toute modification tarifaire importante avant son application à une période de renouvellement. Le non-paiement de sommes non contestées peut entraîner une restriction ou une suspension après un préavis raisonnable.",
        ],
      },
      {
        id: "data",
        title: "8. Données Client et vie privée",
        paragraphs: [
          "Le Client conserve tous ses droits sur les données, fichiers, images, enregistrements et contenus transmis au Service par lui ou pour son compte (les « Données Client »). Il accorde à YowSpare les droits limités nécessaires pour héberger, traiter, transmettre, sauvegarder et afficher ces données afin de fournir, sécuriser, assister et améliorer le Service.",
          "Le Client est responsable de disposer d'une base légale pour collecter et traiter les Données Client et d'informer ses utilisateurs, employés, fournisseurs et autres personnes concernées. Les données personnelles sont traitées conformément à la Politique de confidentialité et, le cas échéant, à un accord de traitement des données signé.",
          "Les cookies, le stockage navigateur, les caches PWA, les technologies de l'appareil et tout outil de publicité ou de mesure de campagne sont régis par la Notice Cookies et Publicité. Cette Notice fait partie du cadre de confidentialité et de transparence du Service.",
        ],
      },
      {
        id: "security",
        title: "9. Sécurité et coopération en cas d'incident",
        paragraphs: [
          "YowSpare maintient des mesures techniques et organisationnelles destinées à protéger la confidentialité, l'intégrité et la disponibilité du Service. La sécurité est une responsabilité partagée : le Client doit protéger les identifiants, terminaux, intégrations, exports et accès administrateur qui relèvent de son contrôle.",
          "Chaque partie informera rapidement l'autre d'un incident de sécurité confirmé qui affecte sensiblement ses systèmes ou ses données et coopérera raisonnablement à l'enquête, au confinement et aux notifications imposées par la loi. Les informations de sécurité actuelles figurent sur la page Sécurité.",
        ],
      },
      {
        id: "third-parties",
        title: "10. Services tiers et intégrations",
        paragraphs: [
          "Le Service peut interagir avec des hébergeurs, services d'identité, prestataires de paiement, boutiques d'applications, services de messagerie, API ou intégrations choisies par le Client. Les produits tiers sont régis par leurs propres conditions et ne sont pas contrôlés par YowSpare.",
          "YowSpare n'est pas responsable de la disponibilité, des changements ou du traitement des données effectué par un tiers hors de son contrôle. Le Client autorise les échanges de données demandés par les intégrations qu'il active et doit examiner les conditions du fournisseur avant leur activation.",
          "Le Client doit protéger les clés API, secrets de webhook, jetons d'accès, configurations d'endpoint, mappings, tentatives de relance, journaux et systèmes connectés sous son contrôle. YowSpare peut restreindre une intégration lorsque cela est raisonnablement nécessaire pour traiter un abus, une charge excessive, un non-paiement, une non-conformité légale ou un risque de sécurité important.",
        ],
      },
      {
        id: "intellectual-property",
        title: "11. Propriété intellectuelle et retours",
        paragraphs: [
          "YowSpare et ses concédants conservent tous les droits sur le Service, le logiciel, la conception, la documentation, les marques et les technologies associées. À l'exception du droit d'accès expressément accordé, aucun droit de propriété intellectuelle n'est transféré au Client.",
          "Si le Client formule des suggestions, YowSpare peut les utiliser sans restriction ni paiement, à condition de ne pas identifier le Client ni révéler ses Informations confidentielles. YowSpare n'utilisera pas les Données Client pour entraîner un modèle public ou tiers d'intelligence artificielle sans l'accord écrit exprès du Client.",
        ],
      },
      {
        id: "confidentiality",
        title: "12. Confidentialité",
        paragraphs: [
          "Chaque partie peut recevoir de l'autre des informations commerciales, techniques, financières ou de sécurité non publiques (les « Informations confidentielles »). La partie destinataire les utilisera uniquement pour exécuter l'accord, les protégera avec un niveau de soin raisonnable et ne les communiquera qu'aux personnes et prestataires qui doivent en connaître et sont soumis à une obligation de confidentialité.",
          "Les Informations confidentielles n'incluent pas celles devenues publiques sans violation, déjà connues licitement sans restriction, reçues licitement d'une autre source ou développées indépendamment. Une divulgation imposée par la loi est permise après notification lorsque celle-ci est légalement possible.",
        ],
      },
      {
        id: "availability",
        title: "13. Disponibilité, assistance et évolutions",
        paragraphs: [
          "YowSpare s'efforce de fournir un Service fiable. Toutefois, les objectifs de disponibilité, délais d'assistance, fenêtres de maintenance et crédits de service ne s'appliquent que lorsqu'ils figurent expressément dans un Bon de commande ou un accord de niveau de service. Les fonctions d'essai, bêta ou d'évaluation sont fournies sans engagement de production et peuvent évoluer ou prendre fin à tout moment.",
          "YowSpare peut mettre à jour le Service afin d'améliorer sa sécurité, ses performances, son ergonomie ou sa conformité. Nous donnerons un préavis raisonnable lorsqu'une modification importante risque de réduire sensiblement une fonction principale achetée pendant un abonnement actif, sauf urgence de sécurité, obligation légale ou changement imposé par un tiers.",
        ],
      },
      {
        id: "termination",
        title: "14. Suspension, résiliation et restitution des données",
        paragraphs: [
          "Chaque partie peut résilier dans les conditions du Bon de commande. Une partie peut également résilier en cas de manquement substantiel non corrigé après un préavis écrit raisonnable, ou immédiatement lorsque la poursuite de l'exécution enfreindrait la loi. YowSpare peut suspendre l'accès pour traiter un risque de sécurité, un usage illégal, une perturbation importante ou des frais non contestés échus.",
          "À la résiliation, l'accès du Client prend fin et les sommes dues deviennent exigibles. Sous réserve des contraintes techniques et légales, YowSpare offrira une possibilité raisonnable d'exporter les Données Client conformément à l'offre ou au Bon de commande. Passé ce délai, les données peuvent être supprimées ou anonymisées, sauf obligation légale de conservation.",
        ],
      },
      {
        id: "warranties",
        title: "15. Garanties et exclusions",
        paragraphs: [
          "Chaque partie garantit disposer du pouvoir de conclure le présent accord. YowSpare garantit que, dans des conditions normales d'utilisation autorisée, le Service fonctionnera substantiellement conformément à la documentation applicable. En cas de manquement vérifié, le recours exclusif du Client consiste en la correction, la nouvelle exécution ou la résiliation avec remboursement des frais prépayés pour la période affectée non utilisée, au choix raisonnable de YowSpare.",
          "Dans les limites permises par la loi, le Service est autrement fourni sans garantie implicite, notamment de qualité marchande, d'adéquation à un besoin particulier, de fonctionnement ininterrompu ou d'absence d'erreur. YowSpare ne garantit pas que les enregistrements numériques correspondent toujours au stock physique sans contrôles et rapprochements appropriés du Client.",
        ],
      },
      {
        id: "liability",
        title: "16. Limitation de responsabilité",
        paragraphs: [
          "Dans les limites permises par la loi, aucune partie ne sera responsable des dommages indirects, accessoires, spéciaux, exemplaires ou consécutifs, ni des pertes de bénéfices, de revenus, de réputation ou d'exploitation résultant du présent accord, même si elle a été informée de la possibilité de tels dommages.",
          "À l'exception des obligations de paiement, de la fraude, de la faute intentionnelle, de l'atteinte aux droits de propriété intellectuelle, de la violation de confidentialité ou des responsabilités qui ne peuvent être légalement limitées, la responsabilité totale de chaque partie ne dépassera pas les frais payés ou dus par le Client pour le Service au cours des douze mois précédant l'événement à l'origine de la réclamation.",
        ],
      },
      {
        id: "law",
        title: "17. Droit applicable et litiges",
        paragraphs: [
          "Le présent accord est régi par le droit et la juridiction indiqués dans le Bon de commande ou la confirmation d'abonnement applicable. Si aucun droit applicable n'est précisé, le droit et les juridictions compétentes associés à l'entité contractante YowSpare identifiée sur la facture du Client s'appliquent, sous réserve des règles impératives. Avant toute procédure, les parties tenteront de résoudre le différend de bonne foi par une notification écrite et une discussion entre responsables pendant au moins trente jours.",
          "Toute clause valable d'arbitrage ou de juridiction prévue dans le Bon de commande applicable prévaut pour l'engagement concerné. Aucune disposition n'empêche une partie de demander une mesure conservatoire ou urgente lorsqu'elle est légalement disponible.",
        ],
      },
      {
        id: "general",
        title: "18. Dispositions générales et notifications",
        paragraphs: [
          "Aucune partie ne peut céder l'accord sans le consentement de l'autre, sauf à une société affiliée ou dans le cadre d'une fusion, d'une réorganisation ou de la cession de la quasi-totalité des actifs concernés, si le cessionnaire accepte ces obligations. Aucune partie n'est responsable d'un retard causé par un événement hors de son contrôle raisonnable, à l'exception des obligations de paiement.",
          "Si une disposition est inapplicable, elle sera limitée au strict nécessaire et les autres dispositions resteront en vigueur. L'absence d'application d'une disposition ne constitue pas une renonciation. Les présentes Conditions et les documents incorporés constituent l'intégralité de l'accord relatif au Service. Les notifications juridiques doivent être envoyées aux coordonnées ci-dessous et au contact de compte ou de facturation du Client.",
        ],
      },
    ],
    relatedTitle: "Politiques associées",
    relatedBody:
      "Ces documents expliquent comment YowSpare protège les données et organise son programme de sécurité.",
    privacy: "Politique de confidentialité",
    security: "Sécurité",
    cookies: "Cookies et publicité",
    contact: "Contact",
    contactTitle: "Questions juridiques et contractuelles",
    contactBody:
      "Pour une notification contractuelle, des conditions Enterprise, une demande relative au traitement des données ou une question sur cet accord, contactez l'équipe YowSpare.",
    contactAction: "Contacter le service juridique",
  },
};

export default function TermsPage() {
  const { lang } = useT();
  const content = copy[lang === "fr" ? "fr" : "en"];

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
              [content.effectiveLabel, content.effectiveValue],
              [content.versionLabel, content.versionValue],
              [content.jurisdictionLabel, content.jurisdictionValue],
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
                {content.sections.map((section) => (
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

            <p className="mt-8 border-l-2 border-slate-300 pl-5 text-sm font-medium leading-6 text-slate-700 dark:border-slate-700 dark:text-slate-200">
              {content.acceptance}
            </p>

            <div className="mt-4">
              {content.sections.map((section) => (
                <section
                  id={section.id}
                  key={section.id}
                  className="scroll-mt-24 border-b border-slate-200 py-9 last:border-b-0 dark:border-slate-800"
                >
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
              ))}
            </div>

            <section className="mt-6 border-y border-slate-200 py-8 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{content.relatedTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.relatedBody}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                <Link href="/privacy" className="text-blue-700 hover:underline dark:text-blue-400">
                  {content.privacy}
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

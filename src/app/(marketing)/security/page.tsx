"use client";

import Image from "next/image";
import Link from "next/link";

import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";

type Language = "en" | "fr";

const copy = {
  en: {
    heroLabel: "Trust Center",
    heroTitle: "Security at YowSpare",
    heroBody:
      "YowSpare treats security as an operating discipline across identity, organization context, permissions, service integration, deployment, and customer-controlled devices. This page separates controls visible in the current system from deployment responsibilities and future assurance work.",
    heroImageAlt: "A digitally coordinated inventory operation",
    reportAction: "Report a security concern",
    reviewAction: "Review our approach",
    postureLabel: "Security posture",
    postureTitle: "Evidence before assurance claims",
    postureBody:
      "The statements below are based on controls present in the YowSpare frontend, its backend-for-frontend layer, and the connected enterprise core-services platform. Availability, retention, encryption at rest, backup, and certification commitments apply only when confirmed for a deployment or in a signed agreement.",
    metadata: [
      { label: "Last reviewed", value: "July 27, 2026" },
      { label: "Product scope", value: "Web, mobile, and BFF" },
      { label: "Certification status", value: "No certification claimed" },
    ],
    controlsLabel: "Implemented controls",
    controlsTitle: "Controls visible in the current architecture",
    controlsBody:
      "These safeguards reduce risk, but none removes the need for secure deployment, correct customer configuration, monitoring, and disciplined user behavior.",
    controls: [
      {
        number: "01",
        title: "Server-side client credentials",
        body: "The BFF reads the KernelCore client identifier and API key from server environment variables and adds them upstream. They are not exposed as public browser configuration.",
      },
      {
        number: "02",
        title: "Authenticated service boundary",
        body: "KernelCore API routes require authenticated requests and apply client-application and organization-service entitlement filters before protected operations proceed.",
      },
      {
        number: "03",
        title: "Context-aware authorization",
        body: "Tenant, organization, and agency context accompany business requests. Backend policies evaluate user context and permissions for protected administrative and operational actions.",
      },
      {
        number: "04",
        title: "Role and permission controls",
        body: "YowSpare distinguishes read and write authorities in the interface while backend permission policies remain the authoritative security boundary.",
      },
      {
        number: "05",
        title: "MFA-capable authentication",
        body: "The sign-in flow supports MFA challenges and enrollment where required by the account or privileged-user policy. Availability depends on backend and tenant configuration.",
      },
      {
        number: "06",
        title: "Restricted management surface",
        body: "Public health and information checks are separated from protected management endpoints, which require dedicated management authority and a configured strong key.",
      },
      {
        number: "07",
        title: "Controlled browser origins",
        body: "The backend provides a configurable CORS allowlist and credential policy. Production deployments must restrict allowed origins to approved YowSpare domains.",
      },
      {
        number: "08",
        title: "Request-level diagnostics",
        body: "The service exposes request identifiers for troubleshooting, and the BFF avoids caching upstream API responses by default to reduce stale sensitive responses.",
      },
    ],
    matrixLabel: "Control matrix",
    matrixTitle: "Current boundaries and ownership",
    matrixBody:
      "Security depends on application code, deployment configuration, customer administration, and endpoint hygiene. The matrix makes those boundaries explicit.",
    matrixHeaders: ["Area", "Current position", "Primary owner"],
    matrix: [
      {
        area: "Identity and MFA",
        position: "Password authentication and MFA flows are supported. Enforcement and recovery behavior depend on account and backend configuration.",
        owner: "YowSpare and core platform",
      },
      {
        area: "Authorization",
        position: "Read and write permissions, administrative policies, and service entitlements are evaluated using authenticated business context.",
        owner: "YowSpare, core platform, and customer admin",
      },
      {
        area: "Client application secrets",
        position: "Client credentials are held by the server-side BFF. Secure environment injection and rotation remain deployment responsibilities.",
        owner: "YowSpare operations and deployment owner",
      },
      {
        area: "Transport security",
        position: "The deployed API uses HTTPS and the gateway supports TLS when configured. Certificates, allowed protocols, and termination must be verified per environment.",
        owner: "Deployment owner",
      },
      {
        area: "Browser and offline data",
        position: "The web client currently stores the session token, selected business context, preferences, drafts, and caches locally. Device compromise can expose local data.",
        owner: "YowSpare and customer endpoint owner",
      },
      {
        area: "Data at rest and backups",
        position: "Database encryption, volume protection, backup frequency, retention, restoration, and regional redundancy depend on the deployed infrastructure and contract.",
        owner: "Deployment owner",
      },
      {
        area: "Logging and audit",
        position: "Application and business audit capabilities exist, but immutability, export coverage, and retention must be validated for the selected services and plan.",
        owner: "YowSpare, core platform, and customer",
      },
      {
        area: "Assurance and certification",
        position: "YowSpare does not currently claim ISO 27001, SOC 2 Type II, or another independent security certification on this page.",
        owner: "YowSpare leadership",
      },
    ],
    responsibilityLabel: "Shared responsibility",
    responsibilityTitle: "Security requires coordinated ownership",
    responsibilityBody:
      "The platform can enforce only the controls that are correctly deployed, configured, and used. Customers should define internal ownership before production rollout.",
    responsibilities: [
      {
        title: "YowSpare product",
        items: [
          "Maintain application security boundaries and minimize unnecessary data exposure.",
          "Apply authentication and authorization context consistently across supported workflows.",
          "Correct verified product vulnerabilities according to severity and available remediation paths.",
          "Communicate material security-relevant product changes through appropriate channels.",
        ],
      },
      {
        title: "Deployment owner",
        items: [
          "Configure HTTPS, certificates, secrets, CORS origins, private networks, and production environment variables.",
          "Restrict infrastructure access and rotate application, management, database, and integration credentials.",
          "Operate monitoring, backups, restoration tests, patching, capacity controls, and incident runbooks.",
          "Validate deployment-specific availability, encryption, residency, and retention commitments.",
        ],
      },
      {
        title: "Customer organization",
        items: [
          "Apply least privilege to owners, administrators, roles, agencies, and departments.",
          "Review user access after transfers, role changes, suspensions, and departures.",
          "Secure managed devices, browser profiles, exports, local files, and connected integrations.",
          "Reconcile digital records with physical inventory and report suspicious activity promptly.",
        ],
      },
    ],
    baselineLabel: "Deployment baseline",
    baselineTitle: "Minimum controls before production use",
    baselineBody:
      "A production deployment should not be approved solely because the application builds successfully. The operating environment must meet a documented baseline.",
    baseline: [
      "Use trusted HTTPS certificates and restrict production traffic to approved gateway endpoints.",
      "Store client, management, database, mail, and integration secrets outside source control and rotate them on a defined schedule.",
      "Restrict CORS origins, management endpoints, database ports, caches, search services, and message brokers to required networks and identities.",
      "Require MFA for privileged accounts where available and maintain an accountable access-review process.",
      "Monitor authentication failures, authorization denials, service health, unusual request volume, and security-relevant changes.",
      "Create encrypted backups where required, test restoration, and document recovery objectives before relying on the system.",
      "Patch application dependencies, runtime images, operating systems, and infrastructure services through a controlled release process.",
      "Exercise incident response, customer notification, evidence preservation, and credential-revocation procedures.",
    ],
    localTitle: "Local and offline security boundary",
    localBody:
      "The current web application stores its bearer session token and selected tenant, organization, and agency identifiers in browser local storage. It can also retain operational drafts and cached resources for selected offline and progressive-web behavior. This improves continuity but increases the importance of endpoint security.",
    localActions: [
      "Use managed devices with a strong screen lock, current browser, and supported operating system.",
      "Do not share browser profiles between users with different roles.",
      "Sign out after work and clear application data before transferring or disposing of a device.",
      "Treat exported files and screenshots as customer-controlled copies of potentially sensitive records.",
      "Report a lost device or exposed session so administrators can review access and revoke credentials where supported.",
    ],
    assuranceLabel: "Assurance",
    assuranceTitle: "What we claim, and what we do not",
    assuranceBody:
      "Security language must remain verifiable. YowSpare will publish certification, penetration-test, uptime, backup, and recovery claims only after the relevant scope, evidence, ownership, and renewal process are established.",
    assuranceItems: [
      {
        title: "No implied certification",
        body: "Designing toward recognized practices is not the same as holding ISO 27001, SOC 2, or another independent attestation.",
      },
      {
        title: "No universal SLA",
        body: "Availability, support, maintenance, and service-credit commitments apply only when stated in an Order Form or service-level agreement.",
      },
      {
        title: "No absolute isolation claim",
        body: "Tenant and organization controls reduce cross-context access risk, but security depends on implementation, configuration, testing, and operations.",
      },
      {
        title: "No fixed retention claim",
        body: "Audit, backup, and customer-data retention vary by service, legal need, customer configuration, and contractual commitment.",
      },
    ],
    roadmapTitle: "Security maturity priorities",
    roadmapBody:
      "The following areas are priorities for structured hardening and assurance. They are not presented as completed controls.",
    roadmap: [
      "Evaluate hardened session storage for the web client and secure storage for mobile clients.",
      "Formalize dependency, container, and secret scanning with documented remediation ownership.",
      "Maintain an inventory of subprocessors, data flows, assets, privileged access, and deployed environments.",
      "Define measurable incident, recovery, patching, logging, and access-review procedures.",
      "Commission independent testing and pursue formal attestations only when scope and evidence are ready.",
    ],
    incidentLabel: "Incident response",
    incidentTitle: "A defined path from detection to recovery",
    incidentBody:
      "A security signal becomes actionable only when ownership, evidence, containment, recovery, and communication are coordinated. Deployment-specific response times and notification commitments apply only when documented in the applicable agreement.",
    incidentSteps: [
      {
        title: "Detect and assess",
        body: "Validate the signal, determine affected services and organizations, classify severity, and preserve relevant request, access, and system evidence.",
      },
      {
        title: "Contain and revoke",
        body: "Limit exposure, isolate affected components, revoke compromised credentials or sessions, and restrict integrations when reasonably necessary.",
      },
      {
        title: "Correct and recover",
        body: "Remove the cause, deploy verified remediation, restore trusted operation, reconcile affected records, and monitor for recurrence.",
      },
      {
        title: "Notify and improve",
        body: "Inform affected parties where law or contract requires it, document decisions and impact, and convert lessons into tracked control improvements.",
      },
    ],
    disclosureLabel: "Responsible disclosure",
    disclosureTitle: "Report a security concern responsibly",
    disclosureBody:
      "Send a concise description of the affected component, reproduction steps, potential impact, timestamp, and request ID. Remove personal data, credentials, and confidential customer records from the report whenever possible.",
    disclosureRules: [
      "Do not access, alter, retain, or disclose another customer's data.",
      "Do not perform denial-of-service, destructive testing, social engineering, or automated scanning that disrupts production.",
      "Allow reasonable time for investigation and remediation before public disclosure.",
      "A reward or safe-harbor commitment exists only when YowSpare confirms it in writing for the specific report.",
    ],
    emailAction: "Email security report",
    contactAction: "Contact the team",
    disclosureEmail: "tdjotio@gmail.com",
    relatedTitle: "Related trust documents",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    cookies: "Cookies & Advertising",
    help: "Help Center",
  },
  fr: {
    heroLabel: "Centre de confiance",
    heroTitle: "La sécurité chez YowSpare",
    heroBody:
      "YowSpare traite la sécurité comme une discipline opérationnelle couvrant l'identité, le contexte d'organisation, les permissions, l'intégration des services, le déploiement et les appareils contrôlés par les clients. Cette page distingue les contrôles visibles dans le système actuel des responsabilités de déploiement et des travaux d'assurance à venir.",
    heroImageAlt: "Une opération de stock coordonnée numériquement",
    reportAction: "Signaler un problème de sécurité",
    reviewAction: "Consulter notre approche",
    postureLabel: "Posture de sécurité",
    postureTitle: "Les preuves avant les promesses",
    postureBody:
      "Les déclarations ci-dessous reposent sur les contrôles présents dans le frontend YowSpare, sa couche backend-for-frontend et la plateforme connectée de services d'entreprise. Les engagements de disponibilité, conservation, chiffrement au repos, sauvegarde et certification ne s'appliquent que s'ils sont confirmés pour un déploiement ou dans un accord signé.",
    metadata: [
      { label: "Dernière révision", value: "27 juillet 2026" },
      { label: "Périmètre produit", value: "Web, mobile et BFF" },
      { label: "Statut de certification", value: "Aucune certification revendiquée" },
    ],
    controlsLabel: "Contrôles implémentés",
    controlsTitle: "Contrôles visibles dans l'architecture actuelle",
    controlsBody:
      "Ces mesures réduisent le risque, mais ne remplacent ni un déploiement sécurisé, ni une configuration client correcte, ni la supervision, ni un comportement utilisateur rigoureux.",
    controls: [
      {
        number: "01",
        title: "Identifiants client côté serveur",
        body: "Le BFF lit l'identifiant client et la clé API KernelCore depuis les variables d'environnement du serveur et les ajoute aux requêtes en amont. Ils ne sont pas exposés comme configuration publique du navigateur.",
      },
      {
        number: "02",
        title: "Frontière de service authentifiée",
        body: "Les routes API KernelCore exigent une requête authentifiée et appliquent les filtres d'habilitation de l'application cliente et des services d'organisation avant les opérations protégées.",
      },
      {
        number: "03",
        title: "Autorisation selon le contexte",
        body: "Le contexte tenant, organisation et agence accompagne les requêtes métier. Les politiques backend évaluent l'utilisateur et ses permissions pour les opérations administratives et métier protégées.",
      },
      {
        number: "04",
        title: "Contrôles par rôle et permission",
        body: "YowSpare distingue les autorités de lecture et d'écriture dans l'interface, tandis que les politiques backend restent la frontière de sécurité faisant autorité.",
      },
      {
        number: "05",
        title: "Authentification compatible MFA",
        body: "Le parcours de connexion prend en charge les défis et l'activation MFA lorsque le compte ou la politique des utilisateurs privilégiés l'exige. La disponibilité dépend de la configuration backend et du tenant.",
      },
      {
        number: "06",
        title: "Surface de gestion restreinte",
        body: "Les vérifications publiques de santé et d'information sont séparées des endpoints de gestion protégés, qui exigent une autorité dédiée et une clé forte configurée.",
      },
      {
        number: "07",
        title: "Origines navigateur contrôlées",
        body: "Le backend propose une liste d'origines CORS et une politique d'identifiants configurables. Les déploiements de production doivent les limiter aux domaines YowSpare approuvés.",
      },
      {
        number: "08",
        title: "Diagnostic par requête",
        body: "Le service expose des identifiants de requête pour le diagnostic, et le BFF évite par défaut la mise en cache des réponses API en amont afin de réduire les réponses sensibles obsolètes.",
      },
    ],
    matrixLabel: "Matrice de contrôle",
    matrixTitle: "Frontières et responsabilités actuelles",
    matrixBody:
      "La sécurité dépend du code applicatif, de la configuration du déploiement, de l'administration client et de l'hygiène des terminaux. Cette matrice rend ces frontières explicites.",
    matrixHeaders: ["Domaine", "Position actuelle", "Responsable principal"],
    matrix: [
      {
        area: "Identité et MFA",
        position: "L'authentification par mot de passe et les parcours MFA sont pris en charge. L'application et la récupération dépendent du compte et de la configuration backend.",
        owner: "YowSpare et plateforme principale",
      },
      {
        area: "Autorisation",
        position: "Les permissions de lecture et d'écriture, politiques administratives et habilitations de service sont évaluées dans le contexte métier authentifié.",
        owner: "YowSpare, plateforme principale et administrateur client",
      },
      {
        area: "Secrets de l'application cliente",
        position: "Les identifiants client sont conservés par le BFF côté serveur. L'injection sécurisée et la rotation restent des responsabilités de déploiement.",
        owner: "Opérations YowSpare et responsable du déploiement",
      },
      {
        area: "Sécurité du transport",
        position: "L'API déployée utilise HTTPS et la passerelle prend en charge TLS lorsqu'elle est configurée. Les certificats, protocoles et la terminaison doivent être vérifiés par environnement.",
        owner: "Responsable du déploiement",
      },
      {
        area: "Données navigateur et hors ligne",
        position: "Le client web conserve actuellement le jeton de session, le contexte métier sélectionné, les préférences, brouillons et caches en local. La compromission de l'appareil peut exposer ces données.",
        owner: "YowSpare et responsable des terminaux client",
      },
      {
        area: "Données au repos et sauvegardes",
        position: "Le chiffrement de la base, la protection des volumes, la fréquence des sauvegardes, la conservation, la restauration et la redondance régionale dépendent de l'infrastructure et du contrat.",
        owner: "Responsable du déploiement",
      },
      {
        area: "Journalisation et audit",
        position: "Des fonctions applicatives et métier d'audit existent, mais l'immutabilité, l'étendue des exports et la conservation doivent être validées selon les services et l'offre.",
        owner: "YowSpare, plateforme principale et client",
      },
      {
        area: "Assurance et certification",
        position: "YowSpare ne revendique actuellement ni ISO 27001, ni SOC 2 Type II, ni une autre certification de sécurité indépendante sur cette page.",
        owner: "Direction YowSpare",
      },
    ],
    responsibilityLabel: "Responsabilité partagée",
    responsibilityTitle: "La sécurité exige une responsabilité coordonnée",
    responsibilityBody:
      "La plateforme ne peut appliquer que les contrôles correctement déployés, configurés et utilisés. Les clients doivent définir les responsabilités internes avant la mise en production.",
    responsibilities: [
      {
        title: "Produit YowSpare",
        items: [
          "Maintenir les frontières de sécurité applicatives et réduire les expositions de données inutiles.",
          "Appliquer le contexte d'authentification et d'autorisation de manière cohérente dans les workflows pris en charge.",
          "Corriger les vulnérabilités produit vérifiées selon leur sévérité et les voies de remédiation disponibles.",
          "Communiquer les changements produit importants pour la sécurité par les canaux appropriés.",
        ],
      },
      {
        title: "Responsable du déploiement",
        items: [
          "Configurer HTTPS, certificats, secrets, origines CORS, réseaux privés et variables de production.",
          "Restreindre l'accès à l'infrastructure et renouveler les identifiants applicatifs, de gestion, de base et d'intégration.",
          "Exploiter la supervision, les sauvegardes, tests de restauration, correctifs, contrôles de capacité et procédures d'incident.",
          "Valider les engagements de disponibilité, chiffrement, résidence et conservation propres au déploiement.",
        ],
      },
      {
        title: "Organisation cliente",
        items: [
          "Appliquer le moindre privilège aux propriétaires, administrateurs, rôles, agences et départements.",
          "Réexaminer les accès après les mutations, changements de rôle, suspensions et départs.",
          "Sécuriser les appareils administrés, profils navigateur, exports, fichiers locaux et intégrations connectées.",
          "Rapprocher les enregistrements numériques du stock physique et signaler rapidement toute activité suspecte.",
        ],
      },
    ],
    baselineLabel: "Socle de déploiement",
    baselineTitle: "Contrôles minimum avant la production",
    baselineBody:
      "Un déploiement ne doit pas être approuvé pour la production au seul motif que l'application se compile. L'environnement d'exploitation doit respecter un socle documenté.",
    baseline: [
      "Utiliser des certificats HTTPS de confiance et limiter le trafic de production aux endpoints approuvés de la passerelle.",
      "Conserver les secrets client, de gestion, de base, de messagerie et d'intégration hors du code source et les renouveler selon un calendrier défini.",
      "Limiter les origines CORS, endpoints de gestion, ports de base, caches, services de recherche et brokers aux réseaux et identités nécessaires.",
      "Exiger la MFA pour les comptes privilégiés lorsqu'elle est disponible et maintenir un processus responsable de revue des accès.",
      "Superviser les échecs de connexion, refus d'autorisation, états de service, volumes inhabituels et changements importants pour la sécurité.",
      "Créer des sauvegardes chiffrées lorsque nécessaire, tester la restauration et documenter les objectifs de reprise avant de dépendre du système.",
      "Corriger les dépendances, images d'exécution, systèmes et services d'infrastructure dans un processus de publication contrôlé.",
      "Exercer les procédures de réponse, notification client, conservation des preuves et révocation des identifiants.",
    ],
    localTitle: "Frontière de sécurité locale et hors ligne",
    localBody:
      "L'application web actuelle conserve son jeton de session bearer et les identifiants du tenant, de l'organisation et de l'agence dans le stockage local du navigateur. Elle peut aussi conserver des brouillons opérationnels et ressources en cache pour certaines fonctions hors ligne et PWA. Cela améliore la continuité, mais renforce l'importance de la sécurité des terminaux.",
    localActions: [
      "Utiliser des appareils administrés avec un verrouillage robuste, un navigateur à jour et un système pris en charge.",
      "Ne pas partager un profil navigateur entre des utilisateurs ayant des rôles différents.",
      "Se déconnecter après le travail et effacer les données de l'application avant de transférer ou réformer un appareil.",
      "Considérer les exports et captures comme des copies contrôlées par le client de données potentiellement sensibles.",
      "Signaler un appareil perdu ou une session exposée afin que les administrateurs examinent les accès et révoquent les identifiants lorsque cela est possible.",
    ],
    assuranceLabel: "Assurance",
    assuranceTitle: "Ce que nous affirmons et ce que nous n'affirmons pas",
    assuranceBody:
      "Le discours de sécurité doit rester vérifiable. YowSpare ne publiera des déclarations de certification, test d'intrusion, disponibilité, sauvegarde et reprise qu'après avoir établi le périmètre, les preuves, les responsables et le processus de renouvellement.",
    assuranceItems: [
      {
        title: "Aucune certification implicite",
        body: "Concevoir selon des pratiques reconnues ne signifie pas détenir ISO 27001, SOC 2 ou une autre attestation indépendante.",
      },
      {
        title: "Aucun SLA universel",
        body: "La disponibilité, l'assistance, la maintenance et les crédits ne s'appliquent que s'ils figurent dans un Bon de commande ou accord de niveau de service.",
      },
      {
        title: "Aucune promesse d'isolation absolue",
        body: "Les contrôles tenant et organisation réduisent le risque d'accès croisé, mais la sécurité dépend de l'implémentation, la configuration, les tests et l'exploitation.",
      },
      {
        title: "Aucune conservation fixe",
        body: "La conservation des audits, sauvegardes et Données Client dépend du service, du besoin légal, de la configuration et du contrat.",
      },
    ],
    roadmapTitle: "Priorités de maturité sécurité",
    roadmapBody:
      "Les domaines suivants sont prioritaires pour un durcissement et une assurance structurés. Ils ne sont pas présentés comme des contrôles terminés.",
    roadmap: [
      "Évaluer un stockage de session renforcé pour le client web et un stockage sécurisé pour les clients mobiles.",
      "Formaliser l'analyse des dépendances, conteneurs et secrets avec une responsabilité de correction documentée.",
      "Maintenir un inventaire des sous-traitants, flux de données, actifs, accès privilégiés et environnements déployés.",
      "Définir des procédures mesurables d'incident, reprise, correction, journalisation et revue des accès.",
      "Commander des tests indépendants et poursuivre des attestations formelles uniquement lorsque le périmètre et les preuves sont prêts.",
    ],
    incidentLabel: "Réponse aux incidents",
    incidentTitle: "Un parcours défini, de la détection à la reprise",
    incidentBody:
      "Un signal de sécurité ne devient exploitable que lorsque la responsabilité, les preuves, le confinement, la reprise et la communication sont coordonnés. Les délais de réponse et engagements de notification propres au déploiement ne s'appliquent que lorsqu'ils sont documentés dans l'accord concerné.",
    incidentSteps: [
      {
        title: "Détecter et évaluer",
        body: "Valider le signal, déterminer les services et organisations concernés, classer la sévérité et préserver les preuves utiles de requête, d'accès et de système.",
      },
      {
        title: "Confiner et révoquer",
        body: "Limiter l'exposition, isoler les composants affectés, révoquer les identifiants ou sessions compromis et restreindre les intégrations lorsque cela est raisonnablement nécessaire.",
      },
      {
        title: "Corriger et rétablir",
        body: "Supprimer la cause, déployer une correction vérifiée, restaurer un fonctionnement fiable, rapprocher les enregistrements concernés et surveiller toute récidive.",
      },
      {
        title: "Notifier et améliorer",
        body: "Informer les parties concernées lorsque la loi ou le contrat l'exige, documenter les décisions et l'impact, puis transformer les enseignements en améliorations de contrôle suivies.",
      },
    ],
    disclosureLabel: "Divulgation responsable",
    disclosureTitle: "Signaler un problème de sécurité de manière responsable",
    disclosureBody:
      "Envoyez une description concise du composant affecté, des étapes de reproduction, de l'impact potentiel, de l'heure et de l'identifiant de requête. Retirez autant que possible les données personnelles, identifiants et documents confidentiels du rapport.",
    disclosureRules: [
      "Ne pas accéder, modifier, conserver ou divulguer les données d'un autre client.",
      "Ne pas effectuer de déni de service, test destructif, ingénierie sociale ou scan automatisé perturbant la production.",
      "Accorder un délai raisonnable d'investigation et de correction avant toute publication.",
      "Une récompense ou protection particulière n'existe que si YowSpare la confirme par écrit pour le rapport concerné.",
    ],
    emailAction: "Envoyer le rapport par e-mail",
    contactAction: "Contacter l'équipe",
    disclosureEmail: "tdjotio@gmail.com",
    relatedTitle: "Documents de confiance associés",
    privacy: "Politique de confidentialité",
    terms: "Conditions Générales d'Utilisation",
    cookies: "Cookies et publicité",
    help: "Centre d'aide",
  },
};

export default function SecurityPage() {
  const { lang } = useT();
  const language: Language = lang === "fr" ? "fr" : "en";
  const content = copy[language];

  return (
    <div className="w-full bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="relative isolate flex min-h-[min(68svh,620px)] items-end overflow-hidden border-b border-slate-800 bg-slate-950 text-white">
        <Image
          src={withAppBasePath("/icons/yowspare_3d_hero.png")}
          alt={content.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/78" />
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-18 lg:px-8">
          <p className="text-sm font-semibold text-blue-300">{content.heroLabel}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold sm:text-5xl lg:text-6xl">{content.heroTitle}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg">{content.heroBody}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#responsible-disclosure"
              className="inline-flex min-h-11 items-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {content.reportAction}
            </a>
            <a
              href="#security-posture"
              className="inline-flex min-h-11 items-center rounded-md border border-white/60 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {content.reviewAction}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="security-posture" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.postureLabel}</p>
          <div className="mt-3 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.postureTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.postureBody}</p>
            </div>
            <dl className="border-y border-slate-200 dark:border-slate-800">
              {content.metadata.map((item) => (
                <div key={item.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-5 border-b border-slate-200 py-4 last:border-b-0 dark:border-slate-800">
                  <dt className="text-sm text-slate-500 dark:text-slate-400">{item.label}</dt>
                  <dd className="text-right text-sm font-semibold text-slate-950 dark:text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.controlsLabel}</p>
            <div className="mt-3 max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.controlsTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.controlsBody}</p>
            </div>
            <div className="mt-10 grid border-y border-slate-200 md:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
              {content.controls.map((control, index) => (
                <article
                  key={control.number}
                  className={`py-6 md:px-6 ${index > 0 ? "border-t border-slate-200 md:border-t-0 md:[&:nth-child(2n+1)]:border-l-0 md:[&:nth-child(n+3)]:border-t lg:border-l lg:[&:nth-child(n+3)]:border-t-0 dark:border-slate-800" : "md:pl-0"}`}
                >
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{control.number}</p>
                  <h3 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">{control.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{control.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.matrixLabel}</p>
          <div className="mt-3 max-w-3xl">
            <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.matrixTitle}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.matrixBody}</p>
          </div>
          <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="min-w-[820px] w-full border-collapse text-left text-sm">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <tr>
                  {content.matrixHeaders.map((header, index) => (
                    <th
                      key={header}
                      className={`border-b border-slate-200 px-4 py-3 font-semibold dark:border-slate-800 ${index < 2 ? "border-r dark:border-slate-800" : ""} ${index === 0 ? "w-[21%]" : index === 1 ? "w-[52%]" : ""}`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {content.matrix.map((row) => (
                  <tr key={row.area} className="align-top">
                    <th className="border-r border-slate-200 px-4 py-4 font-semibold text-slate-950 dark:border-slate-800 dark:text-white">{row.area}</th>
                    <td className="border-r border-slate-200 px-4 py-4 leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">{row.position}</td>
                    <td className="px-4 py-4 leading-6 text-slate-600 dark:text-slate-300">{row.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.responsibilityLabel}</p>
            <div className="mt-3 max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.responsibilityTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.responsibilityBody}</p>
            </div>
            <div className="mt-10 grid border-y border-slate-200 lg:grid-cols-3 dark:border-slate-800">
              {content.responsibilities.map((responsibility, index) => (
                <article key={responsibility.title} className={`py-6 lg:px-7 ${index > 0 ? "border-t border-slate-200 lg:border-l lg:border-t-0 dark:border-slate-800" : "lg:pl-0"}`}>
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{responsibility.title}</h3>
                  <ul className="mt-5 space-y-3 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {responsibility.items.map((item) => (
                      <li key={item} className="list-disc pl-1 marker:text-blue-600">{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
            <div>
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.baselineLabel}</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{content.baselineTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.baselineBody}</p>
            </div>
            <ol className="border-t border-slate-200 dark:border-slate-800">
              {content.baseline.map((item, index) => (
                <li key={item} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-b border-slate-200 py-4 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <span className="font-semibold text-blue-700 dark:text-blue-400">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
            <div>
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{content.localTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.localBody}</p>
            </div>
            <ul className="border-t border-slate-200 dark:border-slate-800">
              {content.localActions.map((item) => (
                <li key={item} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-3 border-b border-slate-200 py-4 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.assuranceLabel}</p>
          <div className="mt-3 max-w-3xl">
            <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.assuranceTitle}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.assuranceBody}</p>
          </div>
          <div className="mt-10 grid border-y border-slate-200 md:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            {content.assuranceItems.map((item, index) => (
              <article key={item.title} className={`py-6 md:px-6 ${index > 0 ? "border-t border-slate-200 md:border-t-0 md:[&:nth-child(2n+1)]:border-l-0 md:[&:nth-child(n+3)]:border-t lg:border-l lg:[&:nth-child(n+3)]:border-t-0 dark:border-slate-800" : "md:pl-0"}`}>
                <h3 className="font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-10 border-t border-slate-200 pt-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] dark:border-slate-800">
            <div>
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{content.roadmapTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.roadmapBody}</p>
            </div>
            <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {content.roadmap.map((item) => (
                <li key={item} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="incident-response" className="scroll-mt-20 border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.incidentLabel}</p>
            <div className="mt-3 max-w-3xl">
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.incidentTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.incidentBody}</p>
            </div>
            <ol className="mt-10 grid border-y border-slate-200 md:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
              {content.incidentSteps.map((step, index) => (
                <li
                  key={step.title}
                  className={`py-6 md:px-6 ${
                    index > 0
                      ? "border-t border-slate-200 md:border-t-0 md:[&:nth-child(2n+1)]:border-l-0 md:[&:nth-child(n+3)]:border-t lg:border-l lg:[&:nth-child(n+3)]:border-t-0 dark:border-slate-800"
                      : "md:pl-0"
                  }`}
                >
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-semibold text-slate-950 dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="responsible-disclosure" className="scroll-mt-20 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.disclosureLabel}</p>
            <div className="mt-3 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
              <div>
                <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{content.disclosureTitle}</h2>
                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{content.disclosureBody}</p>
              </div>
              <ul className="border-t border-slate-200 dark:border-slate-800">
                {content.disclosureRules.map((rule) => (
                  <li key={rule} className="border-b border-slate-200 py-4 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">{rule}</li>
                ))}
              </ul>
            </div>

            <div className="mt-10 rounded-lg border border-blue-700 bg-blue-700 px-6 py-8 text-white dark:border-blue-600 dark:bg-blue-800 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="font-semibold">{content.disclosureEmail}</p>
                  <p className="mt-2 text-sm text-blue-100">{content.relatedTitle}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                    <Link href="/privacy" className="text-white hover:underline">{content.privacy}</Link>
                    <Link href="/terms" className="text-white hover:underline">{content.terms}</Link>
                    <Link href="/cookies" className="text-white hover:underline">{content.cookies}</Link>
                    <Link href="/help" className="text-white hover:underline">{content.help}</Link>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="mailto:tdjotio@gmail.com?subject=YowSpare%20security%20report"
                    className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {content.emailAction}
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center rounded-md border border-blue-300 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {content.contactAction}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

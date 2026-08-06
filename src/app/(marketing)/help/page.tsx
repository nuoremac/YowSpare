"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { useT } from "@/components/i18n/useT";

type Language = "en" | "fr";
type LocalizedText = Record<Language, string>;

type HelpCategory = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
};

type HelpArticle = {
  id: string;
  categoryId: string;
  title: LocalizedText;
  summary: LocalizedText;
  steps: Record<Language, string[]>;
  keywords: string;
};

const categories: HelpCategory[] = [
  {
    id: "getting-started",
    title: { en: "Getting started", fr: "Bien démarrer" },
    description: {
      en: "Organization setup and launch readiness.",
      fr: "Configuration de l'organisation et préparation au lancement.",
    },
  },
  {
    id: "access",
    title: { en: "People and access", fr: "Utilisateurs et accès" },
    description: {
      en: "Invitations, roles, permissions, and business context.",
      fr: "Invitations, rôles, permissions et contexte métier.",
    },
  },
  {
    id: "inventory",
    title: { en: "Inventory and warehouse", fr: "Stock et entrepôt" },
    description: {
      en: "Catalog, receipts, bins, stock, and warehouse layout.",
      fr: "Catalogue, réceptions, emplacements, stock et plan d'entrepôt.",
    },
  },
  {
    id: "procurement",
    title: { en: "Procurement and workflows", fr: "Achats et workflows" },
    description: {
      en: "Suppliers, quotations, orders, requests, and approvals.",
      fr: "Fournisseurs, devis, commandes, demandes et approbations.",
    },
  },
  {
    id: "offline",
    title: { en: "Offline and mobile", fr: "Hors ligne et mobile" },
    description: {
      en: "Local data, synchronization, and mobile connectivity.",
      fr: "Données locales, synchronisation et connectivité mobile.",
    },
  },
  {
    id: "troubleshooting",
    title: { en: "Troubleshooting", fr: "Dépannage" },
    description: {
      en: "Authentication, context, uploads, and support diagnostics.",
      fr: "Authentification, contexte, imports et diagnostic support.",
    },
  },
];

const articles: HelpArticle[] = [
  {
    id: "create-organization",
    categoryId: "getting-started",
    title: { en: "Create an organization and first agency", fr: "Créer une organisation et sa première agence" },
    summary: {
      en: "Establish the business workspace that owns users, permissions, and stock operations.",
      fr: "Mettre en place l'espace métier qui porte les utilisateurs, permissions et opérations de stock.",
    },
    steps: {
      en: [
        "Create the owner account and complete the required identity or MFA verification when prompted.",
        "Enter the organization's official name and operational information during onboarding.",
        "Open Enterprise settings to verify the organization profile, logo, and global configuration.",
        "Create the first agency before configuring departments, warehouses, or agency-specific stock.",
        "Confirm that the organization and agency selectors show the expected active context.",
      ],
      fr: [
        "Créez le compte propriétaire et terminez la vérification d'identité ou MFA lorsqu'elle est demandée.",
        "Renseignez le nom officiel et les informations opérationnelles de l'organisation pendant l'onboarding.",
        "Ouvrez les paramètres Entreprise pour vérifier le profil, le logo et la configuration globale.",
        "Créez la première agence avant les départements, entrepôts ou stocks propres à une agence.",
        "Vérifiez que les sélecteurs d'organisation et d'agence affichent le contexte actif attendu.",
      ],
    },
    keywords: "company enterprise tenant onboarding agency organisation entreprise agence propriétaire owner",
  },
  {
    id: "launch-checklist",
    categoryId: "getting-started",
    title: { en: "Prepare YowSpare for operational use", fr: "Préparer YowSpare pour l'exploitation" },
    summary: {
      en: "A practical sequence for moving from an empty workspace to controlled inventory operations.",
      fr: "Une séquence pratique pour passer d'un espace vide à des opérations de stock maîtrisées.",
    },
    steps: {
      en: [
        "Define agencies, departments, and organization settings.",
        "Create roles using the minimum read and write permissions required for each job.",
        "Invite users and verify their agency, department, role, and active status.",
        "Create product categories, products, suppliers, warehouses, racks, and bins.",
        "Test one complete flow from purchase or request through approval, receipt, and stock movement.",
        "Verify reports and exports before relying on the workspace for production records.",
      ],
      fr: [
        "Définissez les agences, départements et paramètres de l'organisation.",
        "Créez les rôles avec les permissions de lecture et d'écriture strictement nécessaires à chaque fonction.",
        "Invitez les utilisateurs et vérifiez leur agence, département, rôle et statut actif.",
        "Créez les catégories, produits, fournisseurs, entrepôts, racks et emplacements.",
        "Testez un flux complet, de l'achat ou de la demande jusqu'à l'approbation, à la réception et au mouvement de stock.",
        "Vérifiez les rapports et exports avant d'utiliser l'espace pour des données de production.",
      ],
    },
    keywords: "setup checklist production deploy rollout configuration démarrage lancement",
  },
  {
    id: "invite-users",
    categoryId: "access",
    title: { en: "Invite users and assign responsibilities", fr: "Inviter des utilisateurs et attribuer les responsabilités" },
    summary: {
      en: "Add employees without exposing internal identifiers or granting excessive access.",
      fr: "Ajouter des employés sans exposer d'identifiants techniques ni accorder des accès excessifs.",
    },
    steps: {
      en: [
        "Create or select the department, agency, and role that the employee needs.",
        "Open Users or the Admin console and start the invitation workflow.",
        "Enter the employee's business identity and email, then select assignments by their display names.",
        "Review read and write permissions before sending or saving the invitation.",
        "Ask the employee to complete account activation and sign in with the invited email.",
        "Verify the employee record shows user, role, agency, department, and join information after activation.",
      ],
      fr: [
        "Créez ou sélectionnez le département, l'agence et le rôle nécessaires à l'employé.",
        "Ouvrez Utilisateurs ou la Console d'administration et démarrez l'invitation.",
        "Saisissez l'identité professionnelle et l'adresse électronique, puis sélectionnez les affectations par leur nom affiché.",
        "Contrôlez les permissions de lecture et d'écriture avant l'envoi ou l'enregistrement.",
        "Demandez à l'employé de terminer l'activation et de se connecter avec l'adresse invitée.",
        "Après activation, vérifiez que la fiche affiche l'utilisateur, le rôle, l'agence, le département et la date d'arrivée.",
      ],
    },
    keywords: "employee invite invitation user department role agency employé utilisateur département rôle",
  },
  {
    id: "roles-permissions",
    categoryId: "access",
    title: { en: "Understand read and write permissions", fr: "Comprendre les permissions de lecture et d'écriture" },
    summary: {
      en: "Use roles to control actions while preserving a coherent application workspace.",
      fr: "Utiliser les rôles pour contrôler les actions tout en conservant un espace applicatif cohérent.",
    },
    steps: {
      en: [
        "Read permission allows the role to open and inspect the corresponding business area.",
        "Write permission allows supported create, update, delete, approve, or operational actions in that area.",
        "Organization ownership and administrator authority can grant broader management access when returned by the backend session.",
        "After changing a role, ask the affected user to refresh the session or sign in again so updated authorities are loaded.",
        "Test the role with a non-administrator account before assigning it broadly.",
      ],
      fr: [
        "La permission de lecture permet d'ouvrir et de consulter le domaine métier correspondant.",
        "La permission d'écriture permet les créations, modifications, suppressions, approbations ou opérations prises en charge dans ce domaine.",
        "La propriété de l'organisation et l'autorité administrateur peuvent donner un accès de gestion plus large lorsque le backend les renvoie dans la session.",
        "Après une modification de rôle, demandez à l'utilisateur de rafraîchir sa session ou de se reconnecter pour charger les nouvelles autorités.",
        "Testez le rôle avec un compte non administrateur avant de l'attribuer largement.",
      ],
    },
    keywords: "rbac read write permission readonly admin owner access lecture écriture autorisation",
  },
  {
    id: "catalog-products",
    categoryId: "inventory",
    title: { en: "Build the product catalog", fr: "Construire le catalogue produit" },
    summary: {
      en: "Create structured categories and products with usable stock parameters and images.",
      fr: "Créer des catégories et produits structurés avec des paramètres de stock et des images exploitables.",
    },
    steps: {
      en: [
        "Create product categories before adding products that depend on them.",
        "Add a product with a clear name, reference, category, unit, and minimum or maximum thresholds when applicable.",
        "Save the product before uploading its image so the file can be attached to a stable product identifier.",
        "Confirm the category, thresholds, image, and update information appear in catalog and detail views.",
        "Use edit or delete only when the signed-in role has the corresponding Products write authority.",
      ],
      fr: [
        "Créez les catégories avant d'ajouter les produits qui en dépendent.",
        "Ajoutez un produit avec un nom clair, une référence, une catégorie, une unité et, si nécessaire, des seuils minimum et maximum.",
        "Enregistrez le produit avant d'importer son image afin de l'associer à un identifiant stable.",
        "Vérifiez que la catégorie, les seuils, l'image et la date de modification apparaissent dans les listes et détails.",
        "N'utilisez la modification ou la suppression que si le rôle connecté possède l'autorité d'écriture Produits correspondante.",
      ],
    },
    keywords: "catalog category product image min max item catalogue catégorie produit seuil photo",
  },
  {
    id: "receive-and-bin",
    categoryId: "inventory",
    title: { en: "Receive stock and allocate it to bins", fr: "Réceptionner le stock et l'affecter aux emplacements" },
    summary: {
      en: "Post an accepted receipt to stock, then distribute quantities across warehouse bins.",
      fr: "Comptabiliser une réception acceptée, puis répartir les quantités dans les emplacements de l'entrepôt.",
    },
    steps: {
      en: [
        "Create the receipt from the relevant purchase order or approved incoming-stock record.",
        "Enter accepted quantities and save the receipt before posting it to stock.",
        "Post the receipt once; wait for a success confirmation before refreshing or retrying.",
        "Open the received product's inventory details and choose the target warehouse bins.",
        "Split the available quantity across multiple bins when needed, ensuring allocations do not exceed available stock.",
        "Verify the total quantity and each bin position in the inventory detail and warehouse map.",
      ],
      fr: [
        "Créez la réception depuis la commande d'achat ou le document d'entrée approuvé correspondant.",
        "Saisissez les quantités acceptées et enregistrez la réception avant sa comptabilisation en stock.",
        "Comptabilisez la réception une seule fois et attendez la confirmation avant d'actualiser ou de réessayer.",
        "Ouvrez le détail de stock du produit reçu et choisissez les emplacements de destination.",
        "Répartissez la quantité disponible entre plusieurs emplacements si nécessaire, sans dépasser le stock disponible.",
        "Vérifiez la quantité totale et chaque position dans le détail de stock et sur la carte de l'entrepôt.",
      ],
    },
    keywords: "receipt receive stock bin allocation warehouse split quantity réception emplacement entrepôt répartir",
  },
  {
    id: "warehouse-layout",
    categoryId: "inventory",
    title: { en: "Configure the warehouse layout", fr: "Configurer le plan de l'entrepôt" },
    summary: {
      en: "Organize racks by category and use the map to locate stocked items.",
      fr: "Organiser les racks par catégorie et utiliser la carte pour localiser les articles.",
    },
    steps: {
      en: [
        "Select the active agency and warehouse before editing the layout.",
        "Create or verify racks and bins using stable operational labels such as A, B2, or C3.",
        "Assign a product category to each rack where category zoning is required.",
        "Save the rack-category assignment so the shared backend layout is visible to other authorized users.",
        "Select a bin on the warehouse map to inspect its exact rack, level, position, items, and quantities.",
      ],
      fr: [
        "Sélectionnez l'agence et l'entrepôt actifs avant de modifier le plan.",
        "Créez ou vérifiez les racks et emplacements avec des libellés opérationnels stables comme A, B2 ou C3.",
        "Affectez une catégorie produit à chaque rack lorsqu'un zonage par catégorie est nécessaire.",
        "Enregistrez l'affectation rack-catégorie afin que le plan partagé soit visible aux autres utilisateurs autorisés.",
        "Sélectionnez un emplacement sur la carte pour consulter son rack, niveau, position, ses articles et quantités exacts.",
      ],
    },
    keywords: "warehouse map 3d rack category bin exact location carte entrepôt rayon casier position",
  },
  {
    id: "procure-to-receipt",
    categoryId: "procurement",
    title: { en: "Move from supplier quotation to receipt", fr: "Passer du devis fournisseur à la réception" },
    summary: {
      en: "Keep supplier, quotation, purchase order, and receipt records connected.",
      fr: "Conserver le lien entre fournisseur, devis, commande d'achat et réception." },
    steps: {
      en: [
        "Create and verify the supplier's identity, email, address, and contact information.",
        "Create the quotation with products, quantities, prices, currency, and applicable taxes such as AIR or IR when configured.",
        "Validate the quotation and create or associate the resulting purchase order.",
        "Use the purchase order to prepare the receipt, recording accepted and rejected quantities accurately.",
        "Post the saved receipt to stock, then complete warehouse bin allocation from inventory details.",
      ],
      fr: [
        "Créez et vérifiez l'identité, l'adresse électronique, l'adresse et le contact du fournisseur.",
        "Créez le devis avec les produits, quantités, prix, devise et taxes applicables, notamment AIR ou IR lorsqu'elles sont configurées.",
        "Validez le devis et créez ou associez la commande d'achat résultante.",
        "Utilisez la commande pour préparer la réception en enregistrant correctement les quantités acceptées et rejetées.",
        "Comptabilisez la réception enregistrée, puis terminez l'affectation aux emplacements depuis le détail de stock.",
      ],
    },
    keywords: "supplier quotation rfq purchase order po receipt tax air ir fournisseur devis commande réception",
  },
  {
    id: "request-approval-issue",
    categoryId: "procurement",
    title: { en: "Process an internal stock request", fr: "Traiter une demande interne de stock" },
    summary: {
      en: "Connect employee demand, administrator approval, and the final warehouse issue.",
      fr: "Relier la demande d'un employé, l'approbation et la sortie finale d'entrepôt.",
    },
    steps: {
      en: [
        "The requesting employee signs in under the correct organization and agency context.",
        "From Internal Requests, the employee selects the required product, quantity, reason, and destination information.",
        "A user with approval authority reviews the pending request and approves or rejects it with an operational note.",
        "After approval, an authorized warehouse user opens the request and verifies available stock and source bin.",
        "Complete the issue or stock movement and confirm the request and inventory histories reflect the operation.",
      ],
      fr: [
        "L'employé demandeur se connecte dans le bon contexte d'organisation et d'agence.",
        "Dans Demandes internes, il sélectionne le produit, la quantité, le motif et les informations de destination.",
        "Un utilisateur autorisé examine la demande en attente et l'approuve ou la rejette avec une note opérationnelle.",
        "Après approbation, un magasinier autorisé ouvre la demande et vérifie le stock disponible et l'emplacement source.",
        "Terminez la sortie ou le mouvement et vérifiez que les historiques de la demande et du stock reflètent l'opération.",
      ],
    },
    keywords: "internal request employee approval issue stock technician demande interne employé approbation sortie",
  },
  {
    id: "offline-sync",
    categoryId: "offline",
    title: { en: "Work safely with intermittent connectivity", fr: "Travailler avec une connexion intermittente" },
    summary: {
      en: "Understand which data is local and when a record becomes authoritative.",
      fr: "Comprendre quelles données sont locales et quand un enregistrement devient définitif.",
    },
    steps: {
      en: [
        "Load the required workspace while connected before moving into an unreliable network area.",
        "Treat offline views as potentially outdated because another user may change shared stock remotely.",
        "Record only actions supported by the current offline workflow; unavailable actions must wait for connectivity.",
        "After reconnecting, keep the application open until queued changes finish synchronizing.",
        "Review conflicts, rejected operations, quantities, and timestamps before continuing dependent work.",
      ],
      fr: [
        "Chargez l'espace nécessaire en étant connecté avant d'entrer dans une zone où le réseau est instable.",
        "Considérez les vues hors ligne comme potentiellement obsolètes, car un autre utilisateur peut modifier le stock partagé à distance.",
        "N'enregistrez que les actions prises en charge par le workflow hors ligne actuel ; les autres doivent attendre le retour du réseau.",
        "Après reconnexion, gardez l'application ouverte jusqu'à la fin de la synchronisation des opérations en attente.",
        "Examinez les conflits, rejets, quantités et horodatages avant de poursuivre les opérations dépendantes.",
      ],
    },
    keywords: "offline first sync network mobile local queue conflict hors ligne synchronisation réseau file attente",
  },
  {
    id: "protect-local-data",
    categoryId: "offline",
    title: { en: "Protect data stored on a device", fr: "Protéger les données stockées sur un appareil" },
    summary: {
      en: "Reduce exposure from local sessions, drafts, and cached operational records.",
      fr: "Réduire l'exposition des sessions, brouillons et données opérationnelles locales.",
    },
    steps: {
      en: [
        "Use a managed device protected by a strong screen lock and current security updates.",
        "Do not share browser profiles between employees who have different YowSpare permissions.",
        "Sign out when work is complete, especially on a temporary or shared workstation.",
        "Clear the site's application data before transferring, disposing of, or repurposing a device.",
        "Report a lost device or exposed session to the organization administrator and support immediately.",
      ],
      fr: [
        "Utilisez un appareil administré, protégé par un verrouillage robuste et des mises à jour de sécurité récentes.",
        "Ne partagez pas un profil de navigateur entre des employés ayant des permissions YowSpare différentes.",
        "Déconnectez-vous après le travail, en particulier sur un poste temporaire ou partagé.",
        "Effacez les données de l'application avant de transférer, réformer ou réaffecter un appareil.",
        "Signalez immédiatement tout appareil perdu ou session exposée à l'administrateur et au support.",
      ],
    },
    keywords: "device local storage token logout security lost cache appareil stockage jeton déconnexion sécurité",
  },
  {
    id: "sign-in-errors",
    categoryId: "troubleshooting",
    title: { en: "Resolve sign-in and network errors", fr: "Résoudre les erreurs de connexion et de réseau" },
    summary: {
      en: "Separate credential, authorization, routing, and connectivity failures before retrying.",
      fr: "Distinguer les problèmes d'identifiants, d'autorisation, de routage et de connectivité avant de réessayer.",
    },
    steps: {
      en: [
        "Confirm the account email, password, activation status, and MFA step are correct.",
        "A 401 response means the request reached a service but valid authorization was not accepted.",
        "A 404 response usually means the requested route is unavailable at the address being called.",
        "A 502 response usually means the frontend proxy could not obtain a valid response from the upstream service.",
        "For Network request failed, verify internet access, the deployed backend address, DNS, TLS, firewall, and VPN or proxy settings.",
        "Record the failing URL, status, timestamp, and request ID before contacting support. Never send a password or API key.",
      ],
      fr: [
        "Vérifiez l'adresse du compte, le mot de passe, le statut d'activation et l'étape MFA.",
        "Une réponse 401 signifie que la requête a atteint un service, mais qu'une autorisation valide n'a pas été acceptée.",
        "Une réponse 404 indique généralement que la route demandée n'existe pas à l'adresse appelée.",
        "Une réponse 502 indique généralement que le proxy frontend n'a pas obtenu de réponse valide du service en amont.",
        "Pour Network request failed, contrôlez Internet, l'adresse du backend déployé, le DNS, TLS, le pare-feu et les paramètres VPN ou proxy.",
        "Notez l'URL, le statut, l'heure et l'identifiant de requête avant de contacter le support. N'envoyez jamais de mot de passe ni de clé API.",
      ],
    },
    keywords: "login signin 401 404 500 502 unauthorized bad gateway network fetch auth connexion non autorisé réseau",
  },
  {
    id: "organization-required",
    categoryId: "troubleshooting",
    title: { en: "Fix missing organization or agency context", fr: "Corriger un contexte d'organisation ou d'agence manquant" },
    summary: {
      en: "Restore the business headers required by organization-scoped API operations.",
      fr: "Rétablir le contexte métier requis par les opérations API liées à une organisation.",
    },
    steps: {
      en: [
        "Check that the signed-in account belongs to the expected organization.",
        "Select the organization and agency used by the record you want to open or modify.",
        "Refresh the page after changing context so new requests include the selected identifiers.",
        "If the selector is empty, ask an administrator to verify membership and agency assignment.",
        "Sign out and sign in again if the session still carries an old organization context.",
      ],
      fr: [
        "Vérifiez que le compte connecté appartient à l'organisation attendue.",
        "Sélectionnez l'organisation et l'agence utilisées par l'enregistrement à consulter ou modifier.",
        "Actualisez la page après le changement afin que les nouvelles requêtes incluent les identifiants sélectionnés.",
        "Si le sélecteur est vide, demandez à un administrateur de vérifier l'adhésion et l'affectation à l'agence.",
        "Déconnectez-vous puis reconnectez-vous si la session conserve encore un ancien contexte d'organisation.",
      ],
    },
    keywords: "organization required tenant agency context header active organisation requise agence contexte",
  },
  {
    id: "image-refresh",
    categoryId: "troubleshooting",
    title: { en: "Verify an uploaded image", fr: "Vérifier une image importée" },
    summary: {
      en: "Check profile photos, organization logos, and product images from upload through display.",
      fr: "Contrôler les photos de profil, logos d'organisation et images produit de l'import à l'affichage.",
    },
    steps: {
      en: [
        "Use a supported image file and wait until the upload operation reports completion.",
        "Save the profile, organization, or product record after the file is uploaded when a separate save action is shown.",
        "Refresh the page and inspect both the detail view and the related list or sidebar.",
        "If an old image remains, sign out and back in or clear the site's cached files after confirming the server record was updated.",
        "When reporting the issue, include the record type and ID, but do not include an authentication token.",
      ],
      fr: [
        "Utilisez un fichier image pris en charge et attendez la confirmation de fin d'import.",
        "Enregistrez le profil, l'organisation ou le produit après l'import lorsqu'une action d'enregistrement distincte est affichée.",
        "Actualisez la page et vérifiez la vue détaillée ainsi que la liste ou la barre latérale associée.",
        "Si l'ancienne image subsiste, reconnectez-vous ou effacez les fichiers en cache après avoir confirmé la mise à jour côté serveur.",
        "Pour signaler le problème, indiquez le type et l'identifiant de l'enregistrement, jamais le jeton d'authentification.",
      ],
    },
    keywords: "upload image logo photo avatar product cache refresh sidebar importer image profil produit actualiser",
  },
  {
    id: "support-diagnostics",
    categoryId: "troubleshooting",
    title: { en: "Prepare a useful support report", fr: "Préparer un rapport utile pour le support" },
    summary: {
      en: "Provide enough diagnostic context for a reproducible and secure investigation.",
      fr: "Fournir un contexte suffisant pour une investigation reproductible et sécurisée.",
    },
    steps: {
      en: [
        "Describe the expected result and what actually happened.",
        "List the exact steps that reproduce the issue and whether it happens consistently.",
        "Include the page, failing API path, HTTP status, timestamp with timezone, and request ID.",
        "Provide the organization and agency names, user role, browser or app version, and network type.",
        "Attach a screenshot with sensitive information removed.",
        "Never send passwords, MFA codes, access tokens, API keys, client secrets, or complete confidential records.",
      ],
      fr: [
        "Décrivez le résultat attendu et ce qui s'est réellement produit.",
        "Listez les étapes exactes de reproduction et indiquez si le problème est systématique.",
        "Ajoutez la page, la route API en échec, le statut HTTP, l'heure avec fuseau et l'identifiant de requête.",
        "Indiquez les noms de l'organisation et de l'agence, le rôle, le navigateur ou la version de l'application et le type de réseau.",
        "Joignez une capture d'écran après avoir masqué les informations sensibles.",
        "N'envoyez jamais de mot de passe, code MFA, jeton d'accès, clé API, secret client ou document confidentiel complet.",
      ],
    },
    keywords: "support ticket request id screenshot reproduce incident bug report assistance identifiant requête capture",
  },
];

const pageCopy = {
  en: {
    label: "Help Center",
    title: "Guidance for every YowSpare workflow",
    introduction:
      "Find practical procedures for configuring your organization, controlling access, managing inventory, completing procurement workflows, and resolving operational issues.",
    searchLabel: "Search help articles",
    searchPlaceholder: "Search by task, page, status code, or error message",
    popularTitle: "Common workflows",
    popularBody: "Start with the procedures most teams need during onboarding and daily stock operations.",
    allCategories: "All topics",
    browseTitle: "Browse help",
    results: "articles",
    oneResult: "article",
    noResultsTitle: "No matching guidance",
    noResultsBody: "Try a broader term such as receipt, permissions, offline, 401, organization, or image.",
    reset: "Clear search",
    steps: "Procedure",
    supportTitle: "Need assistance from the YowSpare team?",
    supportBody:
      "Send a concise diagnostic report for technical or operational issues. Response targets depend on your subscription plan or Order Form.",
    emailSupport: "Email support",
    contactTeam: "Contact the team",
    supportEmail: "tdjotio@gmail.com",
    supportNote: "Do not send passwords, MFA codes, access tokens, API keys, or client secrets.",
  },
  fr: {
    label: "Centre d'aide",
    title: "Des procédures pour chaque workflow YowSpare",
    introduction:
      "Trouvez des procédures concrètes pour configurer votre organisation, contrôler les accès, gérer le stock, exécuter les achats et résoudre les incidents opérationnels.",
    searchLabel: "Rechercher dans les articles d'aide",
    searchPlaceholder: "Rechercher une tâche, une page, un statut ou un message d'erreur",
    popularTitle: "Workflows fréquents",
    popularBody: "Commencez par les procédures les plus utiles pendant l'onboarding et les opérations quotidiennes de stock.",
    allCategories: "Tous les sujets",
    browseTitle: "Parcourir l'aide",
    results: "articles",
    oneResult: "article",
    noResultsTitle: "Aucune procédure correspondante",
    noResultsBody: "Essayez un terme plus large comme réception, permissions, hors ligne, 401, organisation ou image.",
    reset: "Effacer la recherche",
    steps: "Procédure",
    supportTitle: "Besoin de l'équipe YowSpare ?",
    supportBody:
      "Envoyez un diagnostic concis pour tout problème technique ou opérationnel. Les délais de réponse dépendent de votre offre ou Bon de commande.",
    emailSupport: "Écrire au support",
    contactTeam: "Contacter l'équipe",
    supportEmail: "tdjotio@gmail.com",
    supportNote: "N'envoyez jamais de mot de passe, code MFA, jeton d'accès, clé API ou secret client.",
  },
} satisfies Record<Language, Record<string, string>>;

const popularArticleIds = ["create-organization", "receive-and-bin", "request-approval-issue"];

const normalizeForSearch = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export default function HelpPage() {
  const { lang } = useT();
  const language: Language = lang === "fr" ? "fr" : "en";
  const content = pageCopy[language];
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleArticles = useMemo(() => {
    const normalizedQuery = normalizeForSearch(query);

    return articles.filter((article) => {
      const matchesCategory = activeCategory === "all" || article.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const category = categories.find((item) => item.id === article.categoryId);
      const searchable = normalizeForSearch(
        [
          article.title[language],
          article.summary[language],
          article.steps[language].join(" "),
          article.keywords,
          category?.title[language] || "",
        ].join(" "),
      );

      return searchable.includes(normalizedQuery);
    });
  }, [activeCategory, language, query]);

  const openPopularArticle = () => {
    setActiveCategory("all");
    setQuery("");
  };

  return (
    <div className="w-full bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-18 lg:px-8">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.label}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold sm:text-5xl">{content.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
            {content.introduction}
          </p>

          <div className="mt-8 max-w-3xl">
            <label htmlFor="help-search" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {content.searchLabel}
            </label>
            <input
              id="help-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={content.searchPlaceholder}
              className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <section aria-labelledby="common-workflows-title" className="border-b border-slate-200 pb-12 dark:border-slate-800">
          <h2 id="common-workflows-title" className="text-2xl font-semibold text-slate-950 dark:text-white">
            {content.popularTitle}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{content.popularBody}</p>
          <div className="mt-7 grid border-y border-slate-200 md:grid-cols-3 dark:border-slate-800">
            {popularArticleIds.map((articleId, index) => {
              const article = articles.find((item) => item.id === articleId);
              if (!article) return null;

              return (
                <a
                  key={article.id}
                  href={`#${article.id}`}
                  onClick={openPopularArticle}
                  className={`group py-5 md:px-6 ${index > 0 ? "border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800" : "md:pl-0"}`}
                >
                  <span className="text-base font-semibold text-slate-950 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                    {article.title[language]}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {article.summary[language]}
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="browse-help-title" className="pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="browse-help-title" className="text-2xl font-semibold text-slate-950 dark:text-white">
                {content.browseTitle}
              </h2>
              <p aria-live="polite" className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {visibleArticles.length} {visibleArticles.length === 1 ? content.oneResult : content.results}
              </p>
            </div>
            {query || activeCategory !== "all" ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("all");
                }}
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
              >
                {content.reset}
              </button>
            ) : null}
          </div>

          <div className="mt-8 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
            <div>
              <label htmlFor="help-category" className="text-sm font-semibold text-slate-900 lg:hidden dark:text-white">
                {content.browseTitle}
              </label>
              <select
                id="help-category"
                value={activeCategory}
                onChange={(event) => setActiveCategory(event.target.value)}
                className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="all">{content.allCategories}</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.title[language]}
                  </option>
                ))}
              </select>

              <nav aria-label={content.browseTitle} className="hidden border-l border-slate-200 pl-3 lg:sticky lg:top-24 lg:block dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  aria-current={activeCategory === "all" ? "true" : undefined}
                  className={`w-full rounded-md px-3 py-2 text-left text-sm font-semibold transition ${
                    activeCategory === "all"
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
                  }`}
                >
                  {content.allCategories}
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    aria-current={activeCategory === category.id ? "true" : undefined}
                    className={`mt-1 w-full rounded-md px-3 py-2 text-left transition ${
                      activeCategory === category.id
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <span className="block text-sm font-semibold">{category.title[language]}</span>
                    <span className="mt-1 block text-xs leading-5 opacity-80">{category.description[language]}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="mt-8 min-w-0 lg:mt-0">
              {visibleArticles.length ? (
                <div className="border-t border-slate-200 dark:border-slate-800">
                  {visibleArticles.map((article) => {
                    const category = categories.find((item) => item.id === article.categoryId);

                    return (
                      <details
                        id={article.id}
                        key={article.id}
                        className="scroll-mt-24 border-b border-slate-200 py-1 dark:border-slate-800"
                      >
                        <summary className="cursor-pointer py-5 text-slate-950 marker:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-white">
                          <span className="ml-2 inline-flex max-w-[calc(100%_-_2rem)] flex-col align-top">
                            <span className="text-xs font-semibold uppercase text-blue-700 dark:text-blue-400">
                              {category?.title[language]}
                            </span>
                            <span className="mt-1 text-lg font-semibold leading-7">{article.title[language]}</span>
                            <span className="mt-2 text-sm font-normal leading-6 text-slate-500 dark:text-slate-400">
                              {article.summary[language]}
                            </span>
                          </span>
                        </summary>
                        <div className="pb-7 pl-7 pr-2 sm:pl-9">
                          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{content.steps}</h3>
                          <ol className="mt-4 space-y-3 text-[15px] leading-7 text-slate-600 dark:text-slate-300">
                            {article.steps[language].map((step, index) => (
                              <li key={step} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2">
                                <span className="font-semibold text-blue-700 dark:text-blue-400">{index + 1}.</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </details>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{content.noResultsTitle}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.noResultsBody}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setActiveCategory("all");
                    }}
                    className="mt-5 rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                  >
                    {content.reset}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-lg border border-blue-700 bg-blue-700 px-6 py-8 text-white dark:border-blue-600 dark:bg-blue-800 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="text-xl font-semibold">{content.supportTitle}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">{content.supportBody}</p>
              <p className="mt-3 text-sm font-medium text-blue-100">{content.supportNote}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:tdjotio@gmail.com?subject=YowSpare%20support%20request"
                className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {content.emailSupport}
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center rounded-md border border-blue-300 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {content.contactTeam}
              </Link>
            </div>
          </div>
          <p className="mt-6 border-t border-blue-500 pt-4 text-sm text-blue-100">{content.supportEmail}</p>
        </section>
      </main>
    </div>
  );
}

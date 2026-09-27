"use client";

import { usePathname } from "next/navigation";

import { useT } from "@/components/i18n/useT";

type LocalizedTitle = {
  en: string;
  fr: string;
};

const routeTitles: Record<string, LocalizedTitle> = {
  "/about": { en: "About", fr: "À propos" },
  "/accept-invitation": { en: "Accept invitation", fr: "Accepter l'invitation" },
  "/app": { en: "Dashboard", fr: "Tableau de bord" },
  "/app/admin": { en: "Admin console", fr: "Console d'administration" },
  "/app/agency": { en: "Agencies", fr: "Agences" },
  "/app/approvals": { en: "Approvals", fr: "Approbations" },
  "/app/billing": { en: "Billing", fr: "Facturation" },
  "/app/catalog": { en: "Product catalog", fr: "Catalogue produits" },
  "/app/catalog-list": { en: "Categories", fr: "Catégories" },
  "/app/cycle-counts": { en: "Cycle counts", fr: "Inventaires tournants" },
  "/app/enterprise": { en: "Enterprise", fr: "Entreprise" },
  "/app/exceptions": { en: "Exceptions", fr: "Exceptions" },
  "/app/internal-requests": { en: "Internal requests", fr: "Demandes internes" },
  "/app/inventory": { en: "Inventory", fr: "Stock" },
  "/app/issues-returns": { en: "Issues and returns", fr: "Sorties et retours" },
  "/app/orders": { en: "Orders", fr: "Commandes" },
  "/app/planner": { en: "Planner", fr: "Planification" },
  "/app/procurement": { en: "Procurement", fr: "Approvisionnement" },
  "/app/profile": { en: "Profile", fr: "Profil" },
  "/app/purchase-orders": { en: "Purchase orders", fr: "Bons de commande" },
  "/app/quotations": { en: "Quotations", fr: "Devis" },
  "/app/receipts": { en: "Receipts", fr: "Réceptions" },
  "/app/reports": { en: "Reports", fr: "Rapports" },
  "/app/settings": { en: "Settings", fr: "Paramètres" },
  "/app/suppliers": { en: "Suppliers", fr: "Fournisseurs" },
  "/app/traceability": { en: "Traceability", fr: "Traçabilité" },
  "/app/users": { en: "Users and roles", fr: "Utilisateurs et rôles" },
  "/app/warehouse": { en: "Warehouse", fr: "Entrepôt" },
  "/app/work-orders": { en: "Work orders", fr: "Ordres de travail" },
  "/careers": { en: "Careers", fr: "Carrières" },
  "/contact": { en: "Contact", fr: "Contact" },
  "/cookies": { en: "Cookies and advertising", fr: "Cookies et publicité" },
  "/demo": { en: "Product demo", fr: "Démo produit" },
  "/help": { en: "Help center", fr: "Centre d'aide" },
  "/logout": { en: "Sign out", fr: "Déconnexion" },
  "/onboarding": { en: "Onboarding", fr: "Configuration initiale" },
  "/pricing": { en: "Pricing", fr: "Tarifs" },
  "/product": { en: "Product", fr: "Produit" },
  "/privacy": { en: "Privacy policy", fr: "Politique de confidentialité" },
  "/register": { en: "Create an account", fr: "Créer un compte" },
  "/security": { en: "Security", fr: "Sécurité" },
  "/signin": { en: "Sign in", fr: "Connexion" },
  "/terms": { en: "Terms of service", fr: "Conditions d'utilisation" },
};

const resolveRouteTitle = (pathname: string): LocalizedTitle | null => {
  if (pathname === "/") return null;

  const matchingRoute = Object.keys(routeTitles)
    .filter((route) => pathname === route || pathname.startsWith(`${route}/`))
    .sort((left, right) => right.length - left.length)[0];

  return matchingRoute ? routeTitles[matchingRoute] : null;
};

export function RouteDocumentTitle() {
  const pathname = usePathname();
  const { lang } = useT();
  const routeTitle = resolveRouteTitle(pathname);

  return <title>{routeTitle ? `${routeTitle[lang]} - YowSpare` : "YowSpare"}</title>;
}

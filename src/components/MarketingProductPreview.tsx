"use client";

import { useState } from "react";

type Language = "en" | "fr";
type ViewId = "request" | "procurement" | "warehouse" | "control";

const copy = {
  en: {
    preview: "Illustrative product preview",
    organization: "Organization workspace",
    views: [
      { id: "request", label: "Request" },
      { id: "procurement", label: "Procurement" },
      { id: "warehouse", label: "Warehouse" },
      { id: "control", label: "Control" },
    ],
    request: {
      eyebrow: "Internal demand",
      title: "Request ready for decision",
      body: "Need, requester, destination, and authority remain connected.",
      steps: ["Need recorded", "Authority checked", "Decision pending"],
      action: "Review request",
    },
    procurement: {
      eyebrow: "Commercial chain",
      title: "Purchase context in one flow",
      body: "Supplier records and documents follow the approved requirement.",
      steps: ["Approved request", "Quotation", "Purchase order", "Receipt"],
      action: "Open receipt",
    },
    warehouse: {
      eyebrow: "Exact positioning",
      title: "Stock mapped to its physical location",
      body: "Received quantities can be divided between several authorized bins.",
      location: "Warehouse 01 / Rack A",
      bin: "Selected bin",
      available: "Ready to allocate",
      action: "Confirm allocation",
    },
    control: {
      eyebrow: "Organization authority",
      title: "Visibility and actions follow responsibility",
      body: "Owners shape roles and permissions around the organization.",
      owner: "Organization owner",
      groups: ["Agencies", "Departments", "Custom roles", "Read / write"],
      action: "Manage access",
    },
  },
  fr: {
    preview: "Aperçu illustratif du produit",
    organization: "Espace de l'organisation",
    views: [
      { id: "request", label: "Demande" },
      { id: "procurement", label: "Achats" },
      { id: "warehouse", label: "Entrepôt" },
      { id: "control", label: "Contrôle" },
    ],
    request: {
      eyebrow: "Besoin interne",
      title: "Demande prête pour décision",
      body: "Le besoin, son auteur, sa destination et l'autorité restent reliés.",
      steps: ["Besoin enregistré", "Autorité vérifiée", "Décision attendue"],
      action: "Examiner la demande",
    },
    procurement: {
      eyebrow: "Chaîne commerciale",
      title: "Le contexte d'achat dans un même flux",
      body: "Les fournisseurs et documents suivent le besoin approuvé.",
      steps: ["Demande approuvée", "Devis", "Commande", "Réception"],
      action: "Ouvrir la réception",
    },
    warehouse: {
      eyebrow: "Positionnement exact",
      title: "Le stock relié à sa position physique",
      body: "Les quantités reçues peuvent être réparties entre plusieurs bacs autorisés.",
      location: "Entrepôt 01 / Rack A",
      bin: "Bac sélectionné",
      available: "Prêt à affecter",
      action: "Confirmer l'affectation",
    },
    control: {
      eyebrow: "Autorité de l'organisation",
      title: "La visibilité et les actions suivent la responsabilité",
      body: "Les propriétaires adaptent rôles et permissions à l'organisation.",
      owner: "Propriétaire de l'organisation",
      groups: ["Agences", "Départements", "Rôles personnalisés", "Lecture / écriture"],
      action: "Gérer les accès",
    },
  },
} as const;

export default function MarketingProductPreview({ lang }: { lang: Language }) {
  const content = copy[lang];
  const [view, setView] = useState<ViewId>("warehouse");

  return (
    <div className="overflow-hidden rounded-lg border border-slate-300/70 bg-slate-950 shadow-[0_32px_90px_rgba(2,8,23,0.28)] dark:border-slate-700">
      <div className="flex min-h-11 items-center gap-3 border-b border-slate-800 px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
        </div>
        <p className="min-w-0 truncate text-xs font-medium text-slate-400">{content.preview}</p>
        <p className="ml-auto hidden text-xs font-semibold text-slate-300 sm:block">YowSpare</p>
      </div>

      <div className="grid min-h-[31rem] md:grid-cols-[12rem_minmax(0,1fr)]">
        <aside className="border-b border-slate-800 bg-slate-950 p-3 md:border-b-0 md:border-r">
          <p className="hidden px-3 pb-4 pt-2 text-xs font-semibold text-slate-500 md:block">{content.organization}</p>
          <div className="grid grid-cols-4 gap-1 md:grid-cols-1">
            {content.views.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                aria-pressed={view === item.id}
                className={`min-w-0 rounded-md px-2 py-3 text-left text-xs font-semibold transition sm:px-3 ${
                  view === item.id ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <span className="block truncate">{item.label}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="min-w-0 bg-slate-100 p-5 text-slate-950 sm:p-8 dark:bg-slate-900 dark:text-white">
          {view === "request" ? <RequestView content={content.request} /> : null}
          {view === "procurement" ? <ProcurementView content={content.procurement} /> : null}
          {view === "warehouse" ? <WarehouseView content={content.warehouse} /> : null}
          {view === "control" ? <ControlView content={content.control} /> : null}
        </div>
      </div>
    </div>
  );
}

function PreviewHeader({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">{eyebrow}</p>
      <h3 className="mt-2 text-2xl font-semibold text-slate-950 sm:text-3xl dark:text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{body}</p>
    </div>
  );
}

function RequestView({ content }: { content: (typeof copy.en)["request"] | (typeof copy.fr)["request"] }) {
  return (
    <div className="animate-fade-in-up">
      <PreviewHeader eyebrow={content.eyebrow} title={content.title} body={content.body} />
      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-stretch">
        {content.steps.map((step, index) => (
          <div key={step} className={`flex-1 rounded-md p-4 ${index === 2 ? "bg-blue-600 text-white" : "bg-white dark:bg-slate-950"}`}>
            <p className={`text-xs font-semibold ${index === 2 ? "text-blue-100" : "text-blue-700 dark:text-blue-400"}`}>0{index + 1}</p>
            <p className="mt-8 text-sm font-semibold">{step}</p>
          </div>
        ))}
      </div>
      <button type="button" className="mt-6 rounded-md bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white dark:bg-blue-600">{content.action}</button>
    </div>
  );
}

function ProcurementView({ content }: { content: (typeof copy.en)["procurement"] | (typeof copy.fr)["procurement"] }) {
  return (
    <div className="animate-fade-in-up">
      <PreviewHeader eyebrow={content.eyebrow} title={content.title} body={content.body} />
      <div className="mt-9 grid gap-3 sm:grid-cols-4">
        {content.steps.map((step, index) => (
          <div key={step} className="relative min-h-28 rounded-md bg-white p-4 shadow-sm dark:bg-slate-950">
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">0{index + 1}</p>
            <p className="mt-7 text-sm font-semibold">{step}</p>
            {index < content.steps.length - 1 ? <span className="absolute -right-2.5 top-1/2 z-10 hidden text-blue-600 sm:block">→</span> : null}
          </div>
        ))}
      </div>
      <button type="button" className="mt-6 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white">{content.action}</button>
    </div>
  );
}

function WarehouseView({ content }: { content: (typeof copy.en)["warehouse"] | (typeof copy.fr)["warehouse"] }) {
  const bins = ["A1", "A2", "B1", "B2", "C1", "C2", "D1", "D2"];
  return (
    <div className="animate-fade-in-up">
      <PreviewHeader eyebrow={content.eyebrow} title={content.title} body={content.body} />
      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="rounded-md bg-slate-950 p-4 text-white">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold text-blue-300">{content.location}</p>
            <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_18px_rgba(45,212,191,0.9)]" />
          </div>
          <div className="mt-5 grid grid-cols-4 gap-2">
            {bins.map((bin) => (
              <div key={bin} className={`grid aspect-square place-items-center rounded-md text-xs font-semibold ${bin === "C2" ? "bg-blue-600 text-white shadow-[0_0_24px_rgba(37,99,235,0.55)]" : "bg-slate-800 text-slate-400"}`}>{bin}</div>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-md bg-white p-5 shadow-sm dark:bg-slate-950">
          <div>
            <p className="text-xs font-semibold text-slate-500">{content.bin}</p>
            <p className="mt-2 text-3xl font-semibold text-blue-700 dark:text-blue-400">C2</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{content.available}</p>
          </div>
          <button type="button" className="mt-6 rounded-md bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white">{content.action}</button>
        </div>
      </div>
    </div>
  );
}

function ControlView({ content }: { content: (typeof copy.en)["control"] | (typeof copy.fr)["control"] }) {
  return (
    <div className="animate-fade-in-up">
      <PreviewHeader eyebrow={content.eyebrow} title={content.title} body={content.body} />
      <div className="mt-8 rounded-md bg-white p-5 shadow-sm dark:bg-slate-950">
        <div className="mx-auto max-w-md rounded-md bg-blue-600 px-4 py-4 text-center text-sm font-semibold text-white">{content.owner}</div>
        <div className="mx-auto h-7 w-px bg-blue-300 dark:bg-blue-800" />
        <div className="grid grid-cols-2 gap-3">
          {content.groups.map((group) => <div key={group} className="rounded-md bg-slate-100 px-3 py-4 text-center text-sm font-medium dark:bg-slate-900">{group}</div>)}
        </div>
      </div>
      <button type="button" className="mt-6 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white">{content.action}</button>
    </div>
  );
}

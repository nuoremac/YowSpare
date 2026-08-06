"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";

import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";
import { YOWSPARE_CONTACT_EMAIL } from "@/lib/company";

type Language = "en" | "fr";

type ContactTopic = {
  id: string;
  label: string;
  recipient: string;
  subjectPrefix: string;
};

type ContactForm = {
  name: string;
  email: string;
  organization: string;
  topic: string;
  subject: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  organization: "",
  topic: "",
  subject: "",
  message: "",
};

const inputClassName =
  "min-h-11 w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:text-white";

const copy = {
  en: {
    label: "Contact",
    title: "Contact YowSpare",
    introduction:
      "Route your question to the right team for product evaluation, customer support, partnerships, contracts, privacy, or careers.",
    availabilityLabel: "Operating timezone",
    availabilityValue: "UTC+1 with international coordination",
    responseLabel: "Response expectations",
    responseValue: "Based on request type and plan",
    locationLabel: "Market scope",
    locationValue: "International",
    formTitle: "Prepare your message",
    formBody:
      "Complete the details below. YowSpare will open a prepared email in your default email application so you can review it before sending.",
    name: "Full name",
    namePlaceholder: "Your name",
    email: "Work email",
    emailPlaceholder: "you@company.com",
    organization: "Organization",
    organizationPlaceholder: "Company or institution",
    topic: "Topic",
    topicPlaceholder: "Select the team you need",
    subject: "Subject",
    subjectPlaceholder: "A concise summary of your request",
    message: "Message",
    messagePlaceholder:
      "Describe your objective, current context, relevant deadline, and the outcome you need.",
    required: "Required",
    prepare: "Prepare email",
    formNote:
      "Your email application will open with the information above. The message is not sent until you approve it there.",
    preparedTitle: "Your email application should now be open.",
    preparedBody: "Review the recipient and message, then send it from your email account.",
    fallback: "If no email application opened, write directly to",
    routesTitle: "Official contact",
    routesBody: "All requests are received through the official address and triaged according to their subject.",
    routes: [
      {
        title: "YowSpare and Yowyob Inc. Ltd",
        email: YOWSPARE_CONTACT_EMAIL,
        body: "Product, enterprise, support, privacy, legal, careers, partnership, investor, and media requests.",
      },
    ],
    supportTitle: "Help us investigate faster",
    supportBody: "For a technical issue, include only the diagnostic context needed to reproduce it.",
    supportItems: [
      "Page and exact steps that produced the issue.",
      "Expected result and actual result.",
      "HTTP status, failing API path, timestamp with timezone, and request ID.",
      "Organization and agency names, user role, browser or app version, and network type.",
    ],
    safetyTitle: "Protect sensitive information",
    safetyBody:
      "Never send passwords, MFA codes, access tokens, API keys, client secrets, banking PINs, or complete confidential records. Remove sensitive values from screenshots and logs.",
    nextTitle: "What happens next",
    nextSteps: [
      {
        number: "1",
        title: "Triage",
        body: "Your request is routed by topic and reviewed for the information needed to proceed.",
      },
      {
        number: "2",
        title: "Clarification",
        body: "The responsible team may ask for scoped technical, commercial, or operational context.",
      },
      {
        number: "3",
        title: "Next action",
        body: "You receive a proposed meeting, troubleshooting step, document request, or written answer.",
      },
    ],
    responseNotice:
      "Support targets and escalation channels are governed by the applicable subscription plan, Order Form, or service-level agreement.",
    enterpriseTitle: "Evaluating YowSpare for your organization?",
    enterpriseBody:
      "Tell us how you currently manage stock, the number of locations and users involved, your deployment constraints, and the decision timeline.",
    enterpriseAction: "Start an enterprise conversation",
    helpAction: "Visit the Help Center",
    privacyAction: "Read the Privacy Policy",
  },
  fr: {
    label: "Contact",
    title: "Contacter YowSpare",
    introduction:
      "Orientez votre demande vers la bonne équipe pour une évaluation produit, le support client, un partenariat, un contrat, la confidentialité ou les carrières.",
    availabilityLabel: "Fuseau de travail",
    availabilityValue: "UTC+1 avec coordination internationale",
    responseLabel: "Délai de réponse",
    responseValue: "Selon le type de demande et l'offre",
    locationLabel: "Périmètre de marché",
    locationValue: "International",
    formTitle: "Préparer votre message",
    formBody:
      "Complétez les informations ci-dessous. YowSpare ouvrira un courrier préparé dans votre application de messagerie afin que vous puissiez le vérifier avant l'envoi.",
    name: "Nom complet",
    namePlaceholder: "Votre nom",
    email: "Adresse professionnelle",
    emailPlaceholder: "vous@entreprise.com",
    organization: "Organisation",
    organizationPlaceholder: "Entreprise ou institution",
    topic: "Sujet de la demande",
    topicPlaceholder: "Sélectionnez l'équipe recherchée",
    subject: "Objet",
    subjectPlaceholder: "Un résumé concis de votre demande",
    message: "Message",
    messagePlaceholder:
      "Décrivez votre objectif, le contexte actuel, l'échéance pertinente et le résultat attendu.",
    required: "Obligatoire",
    prepare: "Préparer le courrier",
    formNote:
      "Votre application de messagerie s'ouvrira avec ces informations. Le message ne sera envoyé qu'après votre validation.",
    preparedTitle: "Votre application de messagerie devrait maintenant être ouverte.",
    preparedBody: "Vérifiez le destinataire et le contenu, puis envoyez le message depuis votre compte.",
    fallback: "Si aucune application ne s'est ouverte, écrivez directement à",
    routesTitle: "Contact officiel",
    routesBody: "Toutes les demandes sont reçues à l'adresse officielle puis orientées selon leur objet.",
    routes: [
      {
        title: "YowSpare et Yowyob Inc. Ltd",
        email: YOWSPARE_CONTACT_EMAIL,
        body: "Demandes produit, Enterprise, support, confidentialité, juridique, carrières, partenariat, investissement et médias.",
      },
    ],
    supportTitle: "Aidez-nous à diagnostiquer plus vite",
    supportBody: "Pour un problème technique, ajoutez uniquement le contexte nécessaire à sa reproduction.",
    supportItems: [
      "Page concernée et étapes exactes ayant produit le problème.",
      "Résultat attendu et résultat réellement obtenu.",
      "Statut HTTP, route API en échec, heure avec fuseau et identifiant de requête.",
      "Noms de l'organisation et de l'agence, rôle, version du navigateur ou de l'application et type de réseau.",
    ],
    safetyTitle: "Protégez les informations sensibles",
    safetyBody:
      "N'envoyez jamais de mot de passe, code MFA, jeton d'accès, clé API, secret client, code bancaire ou document confidentiel complet. Masquez les valeurs sensibles dans les captures et journaux.",
    nextTitle: "Étapes suivantes",
    nextSteps: [
      {
        number: "1",
        title: "Qualification",
        body: "Votre demande est orientée par sujet et vérifiée afin d'identifier les informations nécessaires.",
      },
      {
        number: "2",
        title: "Clarification",
        body: "L'équipe responsable peut demander un contexte technique, commercial ou opérationnel ciblé.",
      },
      {
        number: "3",
        title: "Action suivante",
        body: "Vous recevez une proposition de réunion, une étape de dépannage, une demande de document ou une réponse écrite.",
      },
    ],
    responseNotice:
      "Les objectifs de support et les canaux d'escalade sont régis par l'offre, le Bon de commande ou l'accord de niveau de service applicable.",
    enterpriseTitle: "Vous évaluez YowSpare pour votre organisation ?",
    enterpriseBody:
      "Décrivez votre gestion actuelle du stock, le nombre de sites et d'utilisateurs, vos contraintes de déploiement et le calendrier de décision.",
    enterpriseAction: "Démarrer un échange Enterprise",
    helpAction: "Consulter le Centre d'aide",
    privacyAction: "Lire la Politique de confidentialité",
  },
} satisfies Record<Language, Record<string, unknown>>;

const topics: Record<Language, ContactTopic[]> = {
  en: [
    { id: "product", label: "Product evaluation or demo", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Product" },
    { id: "enterprise", label: "Enterprise deployment", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Enterprise" },
    { id: "partnership", label: "Partnership or investment", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Partnership" },
    { id: "support", label: "Technical or operational support", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Support" },
    { id: "privacy", label: "Privacy request", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Privacy" },
    { id: "legal", label: "Legal or contract question", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Legal" },
    { id: "careers", label: "Careers", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Careers" },
    { id: "other", label: "Other", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "General" },
  ],
  fr: [
    { id: "product", label: "Évaluation produit ou démonstration", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Produit" },
    { id: "enterprise", label: "Déploiement Enterprise", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Enterprise" },
    { id: "partnership", label: "Partenariat ou investissement", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Partenariat" },
    { id: "support", label: "Support technique ou opérationnel", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Support" },
    { id: "privacy", label: "Demande de confidentialité", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Confidentialité" },
    { id: "legal", label: "Question juridique ou contractuelle", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Juridique" },
    { id: "careers", label: "Carrières", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Carrières" },
    { id: "other", label: "Autre", recipient: YOWSPARE_CONTACT_EMAIL, subjectPrefix: "Général" },
  ],
};

export default function ContactPage() {
  const { lang } = useT();
  const language: Language = lang === "fr" ? "fr" : "en";
  const content = copy[language];
  const topicOptions = topics[language];
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [preparedRecipient, setPreparedRecipient] = useState("");

  const selectedTopic = useMemo(
    () => topicOptions.find((topic) => topic.id === form.topic),
    [form.topic, topicOptions],
  );

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setPreparedRecipient("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedTopic) return;

    const subject = `[YowSpare ${selectedTopic.subjectPrefix}] ${form.subject.trim()}`;
    const body = [
      `${language === "fr" ? "Nom" : "Name"}: ${form.name.trim()}`,
      `${language === "fr" ? "Adresse électronique" : "Email"}: ${form.email.trim()}`,
      `${language === "fr" ? "Organisation" : "Organization"}: ${form.organization.trim() || "-"}`,
      `${language === "fr" ? "Sujet" : "Topic"}: ${selectedTopic.label}`,
      "",
      form.message.trim(),
    ].join("\n");
    const mailto = `mailto:${selectedTopic.recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setPreparedRecipient(selectedTopic.recipient);
    window.location.href = mailto;
  };

  return (
    <div className="w-full bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-18 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src={withAppBasePath("/icons/yowspare-pwa-v5-192.png")}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-full"
            />
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{content.label as string}</p>
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold sm:text-5xl">{content.title as string}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
            {content.introduction as string}
          </p>

          <dl className="mt-10 grid border-y border-slate-200 sm:grid-cols-3 dark:border-slate-800">
            {[
              [content.availabilityLabel, content.availabilityValue],
              [content.responseLabel, content.responseValue],
              [content.locationLabel, content.locationValue],
            ].map(([label, value], index) => (
              <div
                key={label as string}
                className={`py-4 sm:px-5 ${index > 0 ? "border-t border-slate-200 sm:border-l sm:border-t-0 dark:border-slate-800" : "sm:pl-0"}`}
              >
                <dt className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">{label as string}</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{value as string}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-labelledby="contact-form-title">
            <h2 id="contact-form-title" className="text-2xl font-semibold text-slate-950 dark:text-white">
              {content.formTitle as string}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">{content.formBody as string}</p>

            <form onSubmit={handleSubmit} className="mt-8 border-t border-slate-200 pt-7 dark:border-slate-800">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label={content.name as string} requiredLabel={content.required as string} htmlFor="contact-name">
                  <input
                    id="contact-name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    placeholder={content.namePlaceholder as string}
                    className={inputClassName}
                  />
                </Field>
                <Field label={content.email as string} requiredLabel={content.required as string} htmlFor="contact-email">
                  <input
                    id="contact-email"
                    required
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    placeholder={content.emailPlaceholder as string}
                    className={inputClassName}
                  />
                </Field>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <Field label={content.organization as string} htmlFor="contact-organization">
                  <input
                    id="contact-organization"
                    autoComplete="organization"
                    value={form.organization}
                    onChange={(event) => updateField("organization", event.target.value)}
                    placeholder={content.organizationPlaceholder as string}
                    className={inputClassName}
                  />
                </Field>
                <Field label={content.topic as string} requiredLabel={content.required as string} htmlFor="contact-topic">
                  <select
                    id="contact-topic"
                    required
                    value={form.topic}
                    onChange={(event) => updateField("topic", event.target.value)}
                    className={`${inputClassName} bg-white dark:bg-slate-900`}
                  >
                    <option value="">{content.topicPlaceholder as string}</option>
                    {topicOptions.map((topic) => (
                      <option key={topic.id} value={topic.id}>{topic.label}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="mt-6">
                <Field label={content.subject as string} requiredLabel={content.required as string} htmlFor="contact-subject">
                  <input
                    id="contact-subject"
                    required
                    value={form.subject}
                    onChange={(event) => updateField("subject", event.target.value)}
                    placeholder={content.subjectPlaceholder as string}
                    className={inputClassName}
                  />
                </Field>
              </div>

              <div className="mt-6">
                <Field label={content.message as string} requiredLabel={content.required as string} htmlFor="contact-message">
                  <textarea
                    id="contact-message"
                    required
                    rows={7}
                    value={form.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    placeholder={content.messagePlaceholder as string}
                    className={`${inputClassName} resize-y`}
                  />
                </Field>
              </div>

              <p id="contact-form-note" className="mt-5 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {content.formNote as string}
              </p>
              <button
                type="submit"
                aria-describedby="contact-form-note"
                className="mt-5 inline-flex min-h-11 items-center rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                {content.prepare as string}
              </button>

              {preparedRecipient ? (
                <div aria-live="polite" className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/30">
                  <p className="font-semibold text-slate-950 dark:text-white">{content.preparedTitle as string}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.preparedBody as string}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {content.fallback as string}{" "}
                    <a href={`mailto:${preparedRecipient}`} className="font-semibold text-blue-700 hover:underline dark:text-blue-400">
                      {preparedRecipient}
                    </a>
                    .
                  </p>
                </div>
              ) : null}
            </form>
          </section>

          <aside>
            <div className="lg:sticky lg:top-24">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{content.routesTitle as string}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.routesBody as string}</p>
              <div className="mt-6 border-t border-slate-200 dark:border-slate-800">
                {(content.routes as Array<{ title: string; email: string; body: string }>).map((route) => (
                  <section key={route.email} className="border-b border-slate-200 py-5 dark:border-slate-800">
                    <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{route.title}</h3>
                    <a href={`mailto:${route.email}`} className="mt-2 block break-all text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400">
                      {route.email}
                    </a>
                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{route.body}</p>
                  </section>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-16 grid gap-8 border-y border-slate-200 py-10 lg:grid-cols-2 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{content.supportTitle as string}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{content.supportBody as string}</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {(content.supportItems as string[]).map((item) => (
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
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
              <Link href="/help" className="text-blue-700 hover:underline dark:text-blue-400">{content.helpAction as string}</Link>
              <Link href="/privacy" className="text-blue-700 hover:underline dark:text-blue-400">{content.privacyAction as string}</Link>
            </div>
          </aside>
        </section>

        <section className="py-16">
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{content.nextTitle as string}</h2>
          <ol className="mt-8 grid border-y border-slate-200 md:grid-cols-3 dark:border-slate-800">
            {(content.nextSteps as Array<{ number: string; title: string; body: string }>).map((step, index) => (
              <li key={step.number} className={`py-6 md:px-6 ${index > 0 ? "border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800" : "md:pl-0"}`}>
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{step.number}</p>
                <h3 className="mt-3 font-semibold text-slate-950 dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-slate-500 dark:text-slate-400">{content.responseNotice as string}</p>
        </section>

        <section className="rounded-lg border border-blue-700 bg-blue-700 px-6 py-8 text-white dark:border-blue-600 dark:bg-blue-800 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="text-2xl font-semibold">{content.enterpriseTitle as string}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">{content.enterpriseBody as string}</p>
            </div>
            <a
              href={`mailto:${YOWSPARE_CONTACT_EMAIL}?subject=YowSpare%20enterprise%20evaluation`}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {content.enterpriseAction as string}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

function Field({
  children,
  htmlFor,
  label,
  requiredLabel,
}: {
  children: ReactNode;
  htmlFor: string;
  label: string;
  requiredLabel?: string;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
        <span>{label}</span>
        {requiredLabel ? <span className="text-xs font-normal text-slate-500 dark:text-slate-400">{requiredLabel}</span> : null}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

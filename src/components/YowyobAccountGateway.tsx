"use client";

import Image from "next/image";
import Link from "next/link";

import { useT } from "@/components/i18n/useT";
import { withAppBasePath } from "@/lib/basePath";
import { YOWYOB_ACCOUNT_URL } from "@/lib/yowyob";

const copy = {
  en: {
    label: "Yowyob identity",
    title: "A Yowyob account is required to use YowSpare",
    body:
      "YowSpare is a service of Yowyob. Your Yowyob account provides the identity used to access YowSpare and the services enabled for your workspace.",
    note:
      "Continue to Yowyob to create or recover your account. Once your account is ready, return to YowSpare and sign in.",
    continue: "Continue with Yowyob",
    existing: "Already have a Yowyob account?",
    signIn: "Sign in to YowSpare",
    back: "Back to YowSpare",
    language: "Language",
  },
  fr: {
    label: "Identité Yowyob",
    title: "Un compte Yowyob est nécessaire pour utiliser YowSpare",
    body:
      "YowSpare est un service de Yowyob. Votre compte Yowyob fournit l’identité utilisée pour accéder à YowSpare et aux services activés dans votre espace.",
    note:
      "Continuez vers Yowyob pour créer ou récupérer votre compte. Une fois votre compte prêt, revenez sur YowSpare et connectez-vous.",
    continue: "Continuer avec Yowyob",
    existing: "Vous avez déjà un compte Yowyob ?",
    signIn: "Se connecter à YowSpare",
    back: "Retour à YowSpare",
    language: "Langue",
  },
} as const;

export default function YowyobAccountGateway() {
  const { lang, setLang } = useT();
  const content = copy[lang];

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={content.back}
            className="flex items-center gap-2.5 text-sm font-semibold"
          >
            <Image
              src={withAppBasePath("/icons/yowspare-pwa-v5-192.png")}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover"
            />
            <span>YowSpare</span>
          </Link>

          <div
            className="inline-flex h-9 items-center rounded-md border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
            aria-label={content.language}
          >
            {(["en", "fr"] as const).map((language) => (
              <button
                key={language}
                type="button"
                onClick={() => setLang(language)}
                aria-pressed={lang === language}
                className={`h-7 min-w-9 rounded px-2 text-xs font-semibold uppercase transition ${
                  lang === language
                    ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                    : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {language}
              </button>
            ))}
          </div>
        </header>

        <section className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-xl rounded-lg border border-slate-200 bg-white px-6 py-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:px-10 sm:py-10">
            <div className="flex justify-center">
              <Image
                src={withAppBasePath("/images/marketing/yowyob.png")}
                alt="Yowyob"
                width={164}
                height={97}
                priority
                className="h-20 w-auto object-contain sm:h-24"
              />
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs font-bold uppercase text-blue-700 dark:text-blue-400">
                {content.label}
              </p>
              <h1 className="mx-auto mt-3 max-w-lg text-2xl font-bold leading-tight sm:text-3xl">
                {content.title}
              </h1>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-300">
                {content.body}
              </p>
            </div>

            <div className="mt-7 border-y border-slate-200 py-4 dark:border-slate-800">
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                {content.note}
              </p>
            </div>

            <a
              href={YOWYOB_ACCOUNT_URL}
              className="mt-7 flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1">
                <Image
                  src={withAppBasePath("/images/marketing/yowyob.png")}
                  alt=""
                  width={24}
                  height={14}
                  className="h-full w-full object-contain"
                />
              </span>
              <span>{content.continue}</span>
              <span aria-hidden="true">→</span>
            </a>

            <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
              {content.existing}{" "}
              <Link
                href="/signin"
                className="font-semibold text-slate-950 underline underline-offset-4 dark:text-white"
              >
                {content.signIn}
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

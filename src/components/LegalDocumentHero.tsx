import MarketingPageHero from "@/components/MarketingPageHero";

type LegalDocumentHeroProps = {
  eyebrow: string;
  title: string;
  introduction: string;
  metadata?: Array<{
    label: string;
    value: string;
  }>;
};

export default function LegalDocumentHero({
  eyebrow,
  title,
  introduction,
  metadata = [],
}: LegalDocumentHeroProps) {
  return (
    <MarketingPageHero
      eyebrow={eyebrow}
      title={title}
      body={introduction}
      align="left"
      compact
      footer={metadata.length ? (
        <dl className="grid border-y border-slate-200 sm:grid-cols-3 dark:border-slate-800">
          {metadata.map((item) => (
            <div
              key={item.label}
              className="border-b border-slate-200 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 dark:border-slate-800"
            >
              <dt className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                {item.label}
              </dt>
              <dd className="mt-2 text-sm font-semibold text-slate-950 dark:text-white">{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : undefined}
    />
  );
}

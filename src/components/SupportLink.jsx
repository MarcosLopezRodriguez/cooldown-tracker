import { useI18n } from "../i18n/context.js";

export default function SupportLink({ panel = false }) {
  const { t } = useI18n();
  const link = (
    <a
      href="https://ko-fi.com/marcoslopez87"
      target="_blank"
      rel="noopener noreferrer"
      className={panel
        ? "inline-flex items-center gap-2 rounded-lg bg-indigo-950 px-4 py-2.5 text-sm font-medium text-amber-100 transition hover:bg-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
        : "inline-flex items-center gap-1.5 rounded px-1 py-1 text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-indigo-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"}
    >
      <span aria-hidden="true">☕</span>
      {t("supportCoffee")}
    </a>
  );

  if (!panel) return <div className="mt-2">{link}</div>;

  return (
    <section className="border-t border-slate-200 px-6 py-6">
      <h3 className="text-sm font-semibold text-slate-950">{t("supportTitle")}</h3>
      <p className="mt-2 mb-3 text-sm leading-6 text-slate-600">{t("supportDescription")}</p>
      {link}
    </section>
  );
}

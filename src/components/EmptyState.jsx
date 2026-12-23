import { useI18n } from "../i18n/context.js";

export default function EmptyState({ onAdd, extensionMode = false }) {
  const { t } = useI18n();
  return (
    <div
      className={`rounded-lg border border-dashed border-slate-300 bg-white px-6 text-center shadow-xs ${
        extensionMode ? "mt-3 py-8" : "mt-12 py-14"
      }`}
    >
      <img className="mx-auto h-12 w-12" src="./favicon.svg" alt="" />
      <h2 className={`${extensionMode ? "mt-4 text-lg" : "mt-6 text-2xl"} font-semibold text-slate-950`}>
        {t("noSites")}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        {t("noSitesDescription")}
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="mt-5 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        {t("addFirstSite")}
      </button>
    </div>
  );
}

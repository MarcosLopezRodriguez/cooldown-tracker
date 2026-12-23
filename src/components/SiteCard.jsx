import FaviconBadge from "./FaviconBadge.jsx";
import { formatClock } from "../lib/utils.js";
import { getSiteView } from "../lib/sites.js";
import { useI18n } from "../i18n/context.js";

export default function SiteCard({
  item,
  now,
  extensionMode = false,
  onOpen,
  onStart,
  onReset,
  onClear,
  onMakePermanent,
  onEdit,
  onDelete,
}) {
  const { t } = useI18n();
  const view = getSiteView(item, now);
  const statusText = view.permanent ? t("always") : view.ready ? t("free") : formatClock(view.remaining);
  const statusLabel = view.permanent ? t("permanent") : view.ready ? t("free") : t("inCooldown");
  const statusClassName = view.permanent
    ? "bg-rose-50 text-rose-700"
    : view.ready
      ? "bg-emerald-50 text-emerald-700"
      : "bg-amber-50 text-amber-700";

  return (
    <article
      className={`site-card group relative overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs transition hover:border-slate-300 hover:shadow-md ${
        extensionMode ? "extension-site-card" : "hover:-translate-y-0.5"
      }`}
    >
      <div className={`h-1 w-full ${view.permanent ? "bg-rose-500" : view.ready ? "bg-emerald-500" : "bg-amber-500"}`} />

      <div className={extensionMode ? "p-3.5" : "p-4"}>
        <div className="flex items-start gap-4">
          <FaviconBadge src={item.favicon} label={item.label || view.host} />

          <div className="min-w-0 flex-1">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                {item.group && <p className="truncate text-xs font-semibold text-teal-700">{item.group}</p>}
                <h3 className="truncate text-base font-semibold text-slate-950">{item.label || view.host}</h3>
                <p className="mt-1 truncate text-sm text-slate-500">
                  {item.scope === "domain" ? view.host : item.scope === "path" ? view.host + new URL(item.url).pathname : item.url}
                  {item.exceptions && " · " + t("exceptionCount", { count: item.exceptions.split("\n").filter(line => line.trim()).length })}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <span
                  className={`inline-flex rounded-md px-2 py-1 text-xs font-medium ${statusClassName}`}
                >
                  {statusLabel}
                </span>
                <div className="mt-2 font-mono text-sm tabular-nums text-slate-600">{statusText}</div>
              </div>
            </div>

            {!view.ready && !view.permanent ? (
              <div className="mt-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{t("progress")}</span>
                  <span>{view.progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all ${view.progress > 80 ? "bg-emerald-500" : "bg-amber-500"}`}
                    style={{ width: `${view.progress}%` }}
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="site-actions mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          {item.focused ? <span className="text-sm font-semibold text-teal-700">{t("focusMode")}</span> : <>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onOpen}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-slate-950 px-3 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            <PlayIcon />
            {view.permanent ? t("openOnce") : t("open")}
          </a>
          {!view.permanent && view.ready ? (
            <button
              type="button"
              onClick={onStart}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <ClockIcon />
              {extensionMode ? t("blockNow") : t("markVisited")}
            </button>
          ) : null}

          {!view.ready && !view.permanent ? (
            <>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <RefreshIcon />
                {t("restartTime")}
              </button>
              <button
                type="button"
                onClick={onClear}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                {t("release")}
              </button>
            </>
          ) : null}

          {extensionMode && !view.permanent ? (
            <button
              type="button"
              onClick={onMakePermanent}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-rose-200 px-3 text-sm font-medium text-rose-700 transition hover:border-rose-300 hover:bg-rose-50"
            >
              <ShieldIcon />
              {t("makePermanent")}
            </button>
          ) : null}

          {view.permanent ? (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              {t("unblock")}
            </button>
          ) : null}

          </>}
          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={onEdit}
              className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
              title={t("editSite")}
              aria-label={t("editSite")}
            >
              <EditIcon />
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="rounded-md p-2 text-rose-500 transition hover:bg-rose-50 hover:text-rose-600"
              title={t("delete")}
              aria-label={t("deleteSite")}
            >
              <DeleteIcon />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function ShieldIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M10 2.25c.24 0 .48.052.7.156l5 2.36A1.25 1.25 0 0116.42 5.9v3.54c0 3.44-2.06 6.55-5.23 7.89l-.7.296a1.25 1.25 0 01-.98 0l-.7-.296C5.64 15.99 3.58 12.88 3.58 9.44V5.9c0-.484.28-.924.72-1.133l5-2.36c.22-.104.46-.156.7-.156zm3.03 6.72a.75.75 0 00-1.06-1.06L9.25 10.63 8.03 9.41a.75.75 0 00-1.06 1.06l1.75 1.75c.293.293.767.293 1.06 0l3.25-3.25z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
        clipRule="evenodd"
      />
    </svg>
  );
}

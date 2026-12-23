import { normalizeUrl } from "./utils.js";

export function route(path) {
  return path.replace(/\/+$/, "") || "/";
}

export function validExceptions(value) {
  return typeof value === "string" && value.length <= 2048 && value.split("\n").every(line => {
    const path = line.trim();
    if (!path) return true;
    if (!/^\/[^/?#\\][^?#\\]*$/.test(path)) return false;
    return route(new URL(path, "https://example.test").pathname) !== "/";
  });
}

function covers(path, prefix) {
  return path === prefix || path.startsWith(prefix + "/");
}

// Focus is a temporary view. Never save these derived times over a site's own timer.
export function effectiveRules(items, settings, now = Date.now()) {
  const focus = settings.privacyAccepted && settings.focus;
  if (!focus || focus.endAt <= now) return items;
  return items.map(item => {
    if (item.group !== focus.group) return item;
    if (item.mode === "always" || item.endAt >= focus.endAt) return { ...item, focused: true };
    return { ...item, focused: true, endAt: focus.endAt, lastVisitedAt: focus.start };
  });
}

export function matchesRule(rule, target) {
  try {
    const saved = new URL(rule.url);
    const url = target instanceof URL ? target : new URL(target);
    if (!["http:", "https:"].includes(url.protocol)) return false;
    if (rule.scope === "exact" || rule.scope === "url") return saved.href === url.href;
    if (rule.scope === "path") {
      return url.hostname === saved.hostname && covers(url.pathname, route(saved.pathname));
    }
    // Domain rules intentionally cover all protocols and ports of this host.
    if (url.hostname !== saved.hostname && !url.hostname.endsWith(`.${saved.hostname}`)) return false;
    return !(rule.exceptions || "").split("\n").some(line => line.trim() &&
      covers(url.pathname, route(new URL(line.trim(), saved).pathname)));
  } catch { return false; }
}

export function isActiveRule(rule, now = Date.now()) {
  return rule.mode === "always" || (Number.isFinite(rule.endAt) && rule.endAt > now);
}

export function findMatchingRule(items, target, { activeOnly = false, now = Date.now() } = {}) {
  return items.filter(rule => (!activeOnly || isActiveRule(rule, now)) && matchesRule(rule, target))
    .sort((a, b) => {
      const exact = Number(["exact", "url"].includes(b.scope)) - Number(["exact", "url"].includes(a.scope));
      if (exact) return exact;
      const specific = new URL(b.url).hostname.length - new URL(a.url).hostname.length;
      const depth = rule => rule.scope === "path" ? route(new URL(rule.url).pathname).length : 0;
      return specific || depth(b) - depth(a) || a.id.localeCompare(b.id);
    })[0] ?? null;
}

export function ruleIdentity(rule) {
  const url = new URL(normalizeUrl(rule.url));
  if (rule.scope === "path") return `path:${url.hostname}${route(url.pathname)}`;
  return rule.scope === "exact" || rule.scope === "url" ? `exact:${url.href}` : `domain:${url.hostname}`;
}

export function findDuplicateRules(items) {
  const identities = new Set();
  for (const [index, rule] of items.entries()) {
    const identity = ruleIdentity(rule);
    if (identities.has(identity)) return index + 1;
    identities.add(identity);
  }
  return null;
}

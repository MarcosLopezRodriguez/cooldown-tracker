import assert from "node:assert/strict";
import test from "node:test";
import { harness, rule } from "./helpers/chrome.js";
import { effectiveRules, findMatchingRule, matchesRule } from "../extension/lib/rules.js";
import { buildExportPayload, parseImportPayload, startGroup } from "../extension/lib/sites.js";

const start = 2_000_000;
const focus = { group: "Redes", start, endAt: start + 25 * 60000 };
const settings = { privacyAccepted: true, focus };
const grouped = rule({ group: "Redes", mode: "cooldown" });
const other = rule({ id: "other", url: "https://other.test/", mode: "cooldown" });
const badge = h => {
  const values = [];
  h.chrome.action = { setBadgeText: async ({ text }) => values.push(text) };
  return values;
};

for (const method of ["create", "update"]) {
  test("fallar tabs." + method + " deja intactos la visita y el temporizador", async () => {
    const h = harness(true, [grouped]);
    const removed = [];
    h.chrome.tabs.remove = async id => removed.push(id);
    h.chrome.tabs[method] = async () => { throw Error("tab error"); };
    assert.equal((await h.message({ type: "open-site", siteId: "test" })).ok, false);
    assert.equal(h.calls.write.length, 0);
    assert.equal(h.alarms.size, 0);
    assert.deepEqual(removed, method === "update" ? [2] : []);
  });
}

test("un fallo de alarma no interrumpe otras alarmas, el indicador ni la redirección", async () => {
  const h = harness(true, [grouped, other].map(item => ({ ...item, endAt: start + 60000 })));
  const values = badge(h);
  const create = h.chrome.alarms.create;
  h.chrome.alarms.create = async (name, info) => {
    if (name.includes(":test:")) throw Error("temporary");
    return create(name, info);
  };
  await h.events.startup();
  assert.equal(h.alarms.size, 1);
  assert.equal(values.at(-1), "2");
  assert.match(h.calls.update[0][1].url, /blocked.html/);
  h.chrome.alarms.create = create;
  await h.controller.reconcile();
  assert.equal(h.alarms.size, 2);
  h.chrome.alarms.getAll = async () => { throw Error("unavailable"); };
  await h.controller.reconcile();
  assert.equal(h.calls.query.length, 3);
});

test("ruta por segmentos, exclusiones y reglas independientes", () => {
  const path = rule({ scope: "path", url: "https://example.com/shorts/" });
  const domain = rule({ id: "parent", exceptions: "/shorts\n/work" });
  for (const suffix of ["/shorts", "/shorts/42?q=x#part"]) {
    assert.equal(matchesRule(path, "https://example.com" + suffix), true);
    assert.equal(matchesRule(domain, "https://example.com" + suffix), false);
  }
  assert.equal(matchesRule(path, "https://example.com/shortstory"), false);
  assert.equal(matchesRule(domain, "https://example.com/shortstory"), true);
  assert.equal(matchesRule(domain, "https://sub.example.com/work/1"), false);
  assert.equal(findMatchingRule([domain, path], path.url).id, path.id);
  assert.equal(findMatchingRule([rule(), path], path.url).scope, "path");
});

test("las copias guardan grupos y excepciones sin transportar concentración ni consentimiento", () => {
  const saved = buildExportPayload([{ ...grouped, exceptions: "/work" }], settings);
  assert.equal(saved.version, 4);
  assert.equal(saved.settings.focus, undefined);
  const copy = parseImportPayload(JSON.stringify(saved));
  assert.equal(copy.items[0].group, "Redes");
  assert.equal(copy.items[0].exceptions, "/work");
  for (const extra of [{ exceptions: "//other.test" }, { exceptions: "/" }, { group: 7 }, { scope: "path" }]) {
    assert.throws(() => parseImportPayload(JSON.stringify([{ ...grouped, ...extra }])), /invalidImportItem/);
  }
  assert.equal(parseImportPayload(JSON.stringify({version: 3, items: [other]})).items[0].group, "");
});

test("iniciar grupo respeta temporizadores en marcha, permanentes y otros grupos", () => {
  const active = { ...grouped, id: "active", endAt: start + 1000 };
  const permanent = { ...grouped, id: "permanent", mode: "always" };
  const result = startGroup([grouped, active, permanent, other], "Redes", start);
  assert.equal(result[0].endAt, start + 60000);
  assert.deepEqual(result.slice(1), [active, permanent, other]);
});

test("concentración mantiene los vencimientos y se recupera al arrancar", async () => {
  const h = harness(true, [grouped, other]);
  const values = badge(h);
  await h.controller.mutate({ kind: "patch", settings: { focus } }, "start");
  await h.events.startup();
  assert.equal(h.alarms.get("cooldown:focus").when, focus.endAt);
  assert.equal(values.at(-1), "1");
  assert.equal((await h.message({ type: "open-site", siteId: "test" })).ok, false);
  assert.equal((await h.controller.read()).items[0].endAt, null);
  h.setTime(focus.endAt);
  await h.events.alarm({name: "cooldown:focus"});
  assert.equal(values.at(-1), "");
  assert.equal((await h.controller.read()).settings.focus, null);
  assert.equal(h.alarms.size, 0);
});

test("finalizar concentración deja activos los bloqueos más largos y permanentes", () => {
  const items = [grouped, { ...other, group: "Redes", endAt: focus.endAt + 1 }, rule({ id: "fixed", group: "Redes", url: "https://fixed.test/" })];
  const shown = effectiveRules(items, settings, start);
  assert.equal(shown[0].endAt, focus.endAt);
  assert.equal(shown[1].endAt, focus.endAt + 1);
  assert.equal(shown[2].mode, "always");
  assert.equal(effectiveRules(items, settings, focus.endAt)[0].endAt, null);
  assert.equal(effectiveRules(items, { ...settings, focus: null }, start), items);
});

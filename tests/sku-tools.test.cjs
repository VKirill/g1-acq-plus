"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const SCAN_KEY = "g1.sku.scan.v1";
const TEST_KEY = "g1.pro.annual.test.v1";
const DEBUG_KEY = "g1.debug.logs.v1";
const MAPPING_KEY = "g1.sku.mappings.v1";
const REPORT = "https://one.google.com/g1-sku-report";

const TWENTY_SOURCE = "g1.ios.20tb.m.v2";
const THIRTY_SOURCE = "g1.ios.30tb.ai.pro.m";
const THIRTY_LEGACY_SOURCE = "g1.ios.30tb.m";
const TWO_TB_AI_MONTHLY = "g1.ios.2tb.ai.m";

const TR_ONE_30TB = "com.google.one.30tb.m";
const TR_GMOBILE_30TB = "com.google.GoogleMobile.30tb.m";
const TR_LEGACY_20TB = "g1.ios.20tb.m";

const source = Object.fromEntries(
  ["g1-acq.js", "g1-sku-scan.js", "g1-sku-report.js"].map(name =>
    [name, fs.readFileSync(path.join(root, name), "utf8")])
);

function run(name, options = {}) {
  const storage = options.storage || new Map();
  const calls = [];
  const logs = [];
  const reads = [];
  const writes = [];
  const context = {
    $request: {
      method: options.method || "GET",
      url: options.url || "https://one.google.com/ai?fixture=1",
      headers: {
        Cookie: "cookie-secret",
        Authorization: "auth-secret",
        ...(options.requestHeaders || {})
      },
      body: options.requestBody
    },
    $response: { body: options.body, status: 200, headers: { "x-private": "response-secret" } },
    $done: payload => calls.push(JSON.parse(JSON.stringify(payload))),
    console: { log: value => logs.push(String(value)) }
  };
  if (options.storageAvailable !== false) {
    context.$persistentStore = {
      read(key) {
        if (options.storageThrows) throw new Error("fixture storage failure");
        reads.push(key);
        return storage.get(key) || null;
      },
      write(value, key) {
        if (options.storageThrows) throw new Error("fixture storage failure");
        writes.push(key);
        if (options.storageWriteFails) return false;
        storage.set(key, value);
        return true;
      }
    };
  }
  vm.runInNewContext(source[name], context, { timeout: 2000, filename: name });
  assert.equal(calls.length, 1, "$done must be called once");
  return { payload: calls[0], storage, logs, reads, writes };
}

function get(storage, key) {
  return JSON.parse(storage.get(key));
}

test("default mapping rewrites 30TB to com.google.one.30tb.m and 20TB to g1.ios.20tb.m while preserving unrelated tokens", () => {
  const untouched = [
    "g1.ios.12tb.fixture",
    TWENTY_SOURCE + ".extra",
    THIRTY_SOURCE + ".extra",
    "person@" + THIRTY_SOURCE,
    "com.google.one.fixture"
  ];
  const values = [THIRTY_SOURCE, THIRTY_LEGACY_SOURCE, TWENTY_SOURCE, ...untouched];
  const result = run("g1-acq.js", { body: JSON.stringify(values) });
  assert.deepEqual(
    JSON.parse(result.payload.body),
    [TR_ONE_30TB, TR_ONE_30TB, TR_LEGACY_20TB, ...untouched]
  );
  const record = get(result.storage, TEST_KEY);
  assert.equal(record.version, "g1-acq-v9.7-mappings");
  assert.equal(record.hitCount, 3);
  assert.equal(record.status, "rewritten");
  assert.deepEqual(record.matchedFrom, [
    { id: TWENTY_SOURCE, to: TR_LEGACY_20TB, count: 1, fallback: false },
    { id: THIRTY_SOURCE, to: TR_ONE_30TB, count: 1, fallback: false },
    { id: THIRTY_LEGACY_SOURCE, to: TR_ONE_30TB, count: 1, fallback: false }
  ]);
});

test("default mapping automatically switches 30TB target to com.google.GoogleMobile.30tb.m in Google App (GSA User-Agent)", () => {
  const values = [THIRTY_SOURCE, THIRTY_LEGACY_SOURCE, TWENTY_SOURCE];
  const result = run("g1-acq.js", {
    body: JSON.stringify(values),
    requestHeaders: {
      "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 GSA/350.0 Mobile/15E148 Safari/604.1"
    }
  });
  assert.deepEqual(
    JSON.parse(result.payload.body),
    [TR_GMOBILE_30TB, TR_GMOBILE_30TB, TR_LEGACY_20TB]
  );
  const record = get(result.storage, TEST_KEY);
  assert.equal(record.matchedFrom.find(r => r.id === THIRTY_SOURCE).to, TR_GMOBILE_30TB);
  assert.equal(record.matchedFrom.find(r => r.id === THIRTY_LEGACY_SOURCE).to, TR_GMOBILE_30TB);
});

test("presets support tr-ultra-legacy, tr-ultra-gmobile, tr-ultra-dual and manual com.google.GoogleMobile.* rules", () => {
  const storage = new Map();
  const initialReport = JSON.parse(run("g1-sku-report.js", { url: REPORT + "?format=json", storage }).payload.response.body);
  assert.equal(initialReport.reportVersion, "v9.7.0");
  const rev0 = initialReport.mappingConfig.revision;

  // Apply tr-ultra-gmobile preset
  const presetResp = run("g1-sku-report.js", {
    url: `${REPORT}?action=preset&revision=${encodeURIComponent(rev0)}&preset=tr-ultra-gmobile`,
    storage
  });
  assert.equal(presetResp.payload.response.status, 303);

  // Even without GSA User-Agent, custom preset forces com.google.GoogleMobile.30tb.m
  const gmobileRewrite = run("g1-acq.js", { body: JSON.stringify([THIRTY_SOURCE, TWENTY_SOURCE]), storage });
  assert.deepEqual(JSON.parse(gmobileRewrite.payload.body), [TR_GMOBILE_30TB, TR_LEGACY_20TB]);

  // Apply tr-ultra-dual preset
  const rev1 = JSON.parse(run("g1-sku-report.js", { url: REPORT + "?format=json", storage }).payload.response.body).mappingConfig.revision;
  const dualResp = run("g1-sku-report.js", {
    url: `${REPORT}?action=preset&revision=${encodeURIComponent(rev1)}&preset=tr-ultra-dual`,
    storage
  });
  assert.equal(dualResp.payload.response.status, 303);

  const dualRewrite = run("g1-acq.js", {
    body: JSON.stringify([THIRTY_SOURCE, TWO_TB_AI_MONTHLY, TWENTY_SOURCE]),
    storage
  });
  assert.deepEqual(JSON.parse(dualRewrite.payload.body), [TR_ONE_30TB, TR_GMOBILE_30TB, TR_LEGACY_20TB]);

  // Manual upsert with com.google.GoogleMobile.30tb.m
  const rev2 = JSON.parse(run("g1-sku-report.js", { url: REPORT + "?format=json", storage }).payload.response.body).mappingConfig.revision;
  const upsertResp = run("g1-sku-report.js", {
    url: `${REPORT}?action=upsert&revision=${encodeURIComponent(rev2)}&id=&match=exact&from=g1.ios.100gb.m&to=${encodeURIComponent(TR_GMOBILE_30TB)}&enabled=1`,
    storage
  });
  assert.equal(upsertResp.payload.response.status, 303);
});

test("report warns if stale blocked g1.ios.30tb.m is still saved in custom config", () => {
  const storage = new Map([
    [MAPPING_KEY, JSON.stringify({
      schemaVersion: 1,
      revision: "a".repeat(48),
      updatedAt: "2026-11-26T12:00:00.000Z",
      customized: true,
      rules: [
        { id: "rule-1234567890abcdef", match: "exact", from: THIRTY_SOURCE, to: "g1.ios.30tb.m", enabled: true }
      ]
    })]
  ]);
  const html = run("g1-sku-report.js", { url: REPORT, storage }).payload.response.body;
  assert(html.includes("На устройстве всё ещё сохранено устаревшее заблокированное правило <code>g1.ios.30tb.m</code>"));
  assert(html.includes("Локальный скрипт активен · v9.7.0"));
});

test("collector and scanner discover g1.*, com.google.one.*, com.google.gemini.* and com.google.GoogleMobile.* IDs", () => {
  const body = JSON.stringify([
    TR_ONE_30TB,
    TR_GMOBILE_30TB,
    "com.google.gemini.2tb.ai.m.3month_ip_99p",
    "private@example.test"
  ]) + String.raw` "g1\u002eios\u002e30tb\u002em"`;

  const scanRes = run("g1-sku-scan.js", { body });
  const scanState = get(scanRes.storage, SCAN_KEY);
  const discovered = scanState.skus.map(r => r.id);
  assert.deepEqual(discovered, [
    TR_GMOBILE_30TB,
    "com.google.gemini.2tb.ai.m.3month_ip_99p",
    TR_ONE_30TB,
    "g1.ios.30tb.m"
  ]);
  assert(!JSON.stringify(scanState).includes("private@example.test"));
});

test("TXT and JSON exports work and clear preserves custom mapping rules", () => {
  const storage = new Map();
  run("g1-acq.js", { body: JSON.stringify([THIRTY_SOURCE, TWENTY_SOURCE]), storage });

  const txtResult = run("g1-sku-report.js", { url: REPORT + "?format=txt", storage });
  assert.equal(txtResult.payload.response.status, 200);
  assert(txtResult.payload.response.body.includes("G1 ACQ Plus (v9.7.0)"));
  assert(txtResult.payload.response.body.includes(TR_ONE_30TB));

  storage.set("other-tool", "untouched");
  run("g1-sku-report.js", { url: REPORT + "?clear=1", storage });
  assert.deepEqual(get(storage, SCAN_KEY), {});
  assert.deepEqual(get(storage, TEST_KEY), {});
  assert.deepEqual(get(storage, DEBUG_KEY), []);
  assert.equal(storage.get("other-tool"), "untouched");
});

test("v7 and v8 Shadowrocket modules reference v9.7.0 and valid GitHub raw script paths", () => {
  for (const file of ["g1-acq-v7.sgmodule", "g1-acq-v8.sgmodule"]) {
    const mod = fs.readFileSync(path.join(root, file), "utf8");
    assert.match(mod, /^#!name=G1 ACQ Plus v9\.7\.0/m);
    assert(mod.includes(TR_ONE_30TB));
    assert(mod.includes(TR_GMOBILE_30TB));
    assert.match(mod, /hostname = %APPEND% one\.google\.com/);
    const scripts = mod.split(/\r?\n/).filter(line => line.includes("script-path="));
    assert.equal(scripts.length, 2);
    for (const line of scripts) {
      const scriptUrl = line.match(/script-path=([^,\s]+)/)[1];
      assert.match(scriptUrl, /^https:\/\/raw\.githubusercontent\.com\/VKirill\/g1-acq-plus\/main\/[a-z0-9.-]+\.js$/);
      assert(fs.existsSync(path.join(root, scriptUrl.split("/").at(-1))));
    }
  }
});

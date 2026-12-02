/* Local-only report served by a Shadowrocket http-request script. */
"use strict";

(function () {
  var ROOT = "https://one.google.com/g1-sku-report";
  var VERSION = "v9.7.0";
  var COLLECTOR_VERSION = "g1-acq-v9.7-mappings";
  var DEBUG_KEY = "g1.debug.logs.v1";
  var MODE_NAMES = {
    discount75: "По умолчанию: Турция ~−70% 30 ТБ (авто: Google One / Google App) + 20 ТБ",
    custom: "Ручные правила",
    trial: "Приоритет: 1 мес. бесплатно Ultra (архивный режим)",
    discount: "Приоритет: 3 мес. −90% Ultra (архивный режим)"
  };
  var DEFAULT_TARGET = "g1.2tb.ai.12months_ip_90p";
  var LEGACY_TARGET = "g1.2tb.ai.annual";
  var SCAN_KEY = "g1.sku.scan.v1";
  var TEST_KEY = "g1.pro.annual.test.v1";

  // BEGIN GENERATED MAPPING CONFIG
/* Shared local mapping configuration for the runtime and report controller. */
function createG1MappingConfig(store) {
  var KEY = "g1.sku.mappings.v1";
  var LIMIT = 30;
  var DEFAULT_REVISION = "defaults-v9.7-tr30tb";
  var SOURCE_PREFIX = "g1.ios.2tb.";
  var READ_ERROR = "Локальное хранилище правил пока недоступно — ответ оставлен без изменений.";
  var CONFIG_ERROR = "Ошибка формата конфигурации правил — подмена приостановлена; сбросьте настройки к стандартным и отредактируйте заново.";
  var WRITE_ERROR = "Не удалось подтвердить сохранение конфигурации — обновите страницу для проверки.";
  var REVISION_ERROR = "Конфигурация изменилась, изменения не сохранены — загружены актуальные правила, повторите редактирование.";
  var RULE_FIELDS = ["id", "match", "from", "to", "enabled"];
  var RECORD_FIELDS = ["schemaVersion", "revision", "updatedAt", "customized", "rules"];

  function defaults() {
    return [
      { id: "default-30tb", match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "com.google.one.30tb.m", enabled: true },
      { id: "default-30tb-legacy", match: "exact", from: "g1.ios.30tb.m", to: "com.google.one.30tb.m", enabled: true },
      { id: "default-20tb", match: "exact", from: "g1.ios.20tb.m.v2", to: "g1.ios.20tb.m", enabled: true }
    ];
  }

  function presets() {
    return [
      {
        id: "tr-ultra-legacy",
        title: "✅ [Актуален · По умолчанию] 🇹🇷 Турция ~−70%: 30 ТБ (Google One) и 20 ТБ",
        description: "[Обновлено 2026-12-01] Подменяет 30 ТБ (Ultra 20x) на рабочий турецкий SKU com.google.one.30tb.m (~₺2 949,99/мес, скидка ~70%) и 20 ТБ (Ultra 5x) на g1.ios.20tb.m (~₺1 989,99/мес). Нужен турецкий Apple ID в App Store. В режиме по умолчанию для приложения Google (цветная G) автоматически подставляется com.google.GoogleMobile.30tb.m.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "com.google.one.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.30tb.m", to: "com.google.one.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "g1.ios.20tb.m", enabled: true }
        ]
      },
      {
        id: "tr-ultra-gmobile",
        title: "✅ [Актуален · Для Google App] 🇹🇷 Турция ~−70%: 30 ТБ (GoogleMobile) и 20 ТБ",
        description: "[Обновлено 2026-12-01] Подменяет 30 ТБ (Ultra 20x) на SKU для приложения Google (цветная иконка G) com.google.GoogleMobile.30tb.m (~₺2 949,99/мес) и 20 ТБ на g1.ios.20tb.m. Откройте приложение Google → аватар справа сверху → управление Google One → Ultra 20x.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "com.google.GoogleMobile.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.30tb.m", to: "com.google.GoogleMobile.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "g1.ios.20tb.m", enabled: true }
        ]
      },
      {
        id: "tr-ultra-dual",
        title: "✅ [Двойной режим] 🇹🇷 Турция ~−70%: оба SKU 30 ТБ на одной странице",
        description: "Вешает оба рабочих турецких SKU 30 ТБ на один экран: кнопка Ultra 20x (30 ТБ) вызывает com.google.one.30tb.m, кнопка Pro 5 ТБ (помесячно) вызывает com.google.GoogleMobile.30tb.m, а Ultra 5x (20 ТБ) — g1.ios.20tb.m. Удобно для быстрой проверки без переключения шаблонов.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "com.google.one.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.2tb.ai.m", to: "com.google.GoogleMobile.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "g1.ios.20tb.m", enabled: true }
        ]
      },
      {
        id: "pro-1yuan",
        title: "⚠️ [Частично заблокирован] 🔥 Pro 5 ТБ за ~$0.29/мес (первые 3 мес. −99%)",
        description: "Подменяет только Ultra 5x (20 ТБ) на com.google.gemini.2tb.ai.m.3month_ip_99p (скидка 99% на 3 месяца). С 01.12.2026 у части регионов и аккаунтов заблокирован — при ошибке вернитесь к турецкому шаблону выше.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "com.google.gemini.2tb.ai.m.3month_ip_99p", enabled: true }
        ]
      },
      {
        id: "pro-1yuan-from-2tb",
        title: "⚠️ [Частично заблокирован] 🔥 Pro 5 ТБ за ~$0.29/мес (слот 2 ТБ помесячно)",
        description: "Подменяет только помесячный тариф Pro (g1.ios.2tb.ai.m) на com.google.gemini.2tb.ai.m.3month_ip_99p, не затрагивая годовой тариф во избежание конфликта ID.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.2tb.ai.m", to: "com.google.gemini.2tb.ai.m.3month_ip_99p", enabled: true }
        ]
      },
      {
        id: "pro-12months-90p",
        title: "⚠️ [Акция отключена · полная цена] <s>2 ТБ / Pro 5 ТБ · 12 мес. −90% (90p)</s>",
        description: "SKU ещё открывает окно оплаты, но в iOS App Store промо-скидка $1.99/мес отключена и отображается полная цена $19.99/мес (подменяет g1.ios.2tb.ai.m → g1.2tb.ai.12months_ip_90p).",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.2tb.ai.m", to: "g1.2tb.ai.12months_ip_90p", enabled: true }
        ]
      },
      {
        id: "ultra-75p",
        title: "❌ [Снят с продажи] <s>Ultra 20 ТБ / 30 ТБ · 3 мес. −75% (75p)</s>",
        description: "Снят с продажи в iOS App Store (при нажатии выдаёт ошибку транзакции): g1.20tb.3months_ip_75p.acq и g1.ai.ultra.3months_ip_75p.acq. Оставлен для справки.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "g1.20tb.3months_ip_75p.acq", enabled: true },
          { match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "g1.ai.ultra.3months_ip_75p.acq", enabled: true }
        ]
      },
      {
        id: "ultra-1m-free",
        title: "❌ [Снят с продажи] <s>Ultra 20 ТБ / 30 ТБ · 1 мес. бесплатно ($0)</s>",
        description: "Снят с продажи в iOS App Store (при нажатии выдаёт ошибку транзакции): g1.20tb.1month_eft.acq и g1.ai.ultra.1month_eft.acq. Оставлен для справки.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "g1.20tb.1month_eft.acq", enabled: true },
          { match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "g1.ai.ultra.1month_eft.acq", enabled: true }
        ]
      },
      {
        id: "probe-batch-3-ultra-gemini",
        title: "🕵️ Пакет разведки C (10 слотов · Ultra 20/30 ТБ в com.google.gemini.*)",
        description: "Тестовый набор для проверки 10 кандидатов Ultra 20/30 ТБ в пространстве com.google.gemini.* (99p / 90p / бесплатный триал). После применения проверьте все кнопки тарифов на экране.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "com.google.gemini.20tb.m.3month_ip_99p", enabled: true },
          { match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "com.google.gemini.30tb.ai.pro.m.3month_ip_99p", enabled: true },
          { match: "exact", from: "g1.ios.2tb.ai.m", to: "com.google.gemini.20tb.ai.m.3month_ip_99p", enabled: true },
          { match: "exact", from: "g1.ios.2tb.ai.a", to: "com.google.gemini.30tb.ai.m.3month_ip_99p", enabled: true },
          { match: "exact", from: "g1.ios.2tb.m", to: "com.google.gemini.ai.ultra.m.3month_ip_99p", enabled: true },
          { match: "exact", from: "g1.ios.2tb.a", to: "com.google.gemini.20tb.m.1month_eft", enabled: true },
          { match: "exact", from: "g1.ios.helium.m", to: "com.google.gemini.30tb.ai.pro.m.1month_eft", enabled: true },
          { match: "exact", from: "g1.ios.helium.a", to: "com.google.gemini.20tb.m.3month_ip_90p", enabled: true },
          { match: "exact", from: "g1.ios.100gb.m", to: "com.google.gemini.30tb.ai.pro.m.3month_ip_90p", enabled: true },
          { match: "exact", from: "g1.ios.100gb.a", to: "com.google.gemini.ai.ultra.m.1month_eft", enabled: true }
        ]
      },
      {
        id: "probe-batch-4-ultra-g1",
        title: "🕵️ Пакет разведки D (10 слотов · Ultra 20/30 ТБ в One / GoogleMobile / g1.*)",
        description: "Тестовый набор для проверки 10 кандидатов Ultra 20/30 ТБ и 2 ТБ в пространствах com.google.one.*, com.google.GoogleMobile.* и g1.ios.*.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "com.google.one.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "g1.ios.20tb.m", enabled: true },
          { match: "exact", from: "g1.ios.2tb.ai.m", to: "com.google.GoogleMobile.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.2tb.ai.a", to: "com.google.one.20tb.m", enabled: true },
          { match: "exact", from: "g1.ios.2tb.m", to: "com.google.GoogleMobile.20tb.m", enabled: true },
          { match: "exact", from: "g1.ios.2tb.a", to: "com.google.one.30tb.y", enabled: true },
          { match: "exact", from: "g1.ios.helium.m", to: "com.google.GoogleMobile.30tb.y", enabled: true },
          { match: "exact", from: "g1.ios.helium.a", to: "com.google.one.2tb.y", enabled: true },
          { match: "exact", from: "g1.ios.100gb.m", to: "com.google.GoogleMobile.2tb.y", enabled: true },
          { match: "exact", from: "g1.ios.100gb.a", to: "g1.ios.2tb.y", enabled: true }
        ]
      },
      {
        id: "probe-batch-1-gemini",
        title: "🕵️ Пакет разведки A (10 слотов · com.google.gemini.* 99p / триал / 90p)",
        description: "Назначает на 10 кнопок тарифов 10 скрытых кандидатов com.google.gemini.*. Если кнопка открывает окно оплаты Apple без ошибки — соответствующий SKU активен в iOS.",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "com.google.gemini.2tb.ai.m.3month_ip_99p", enabled: true },
          { match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "com.google.gemini.2tb.ai.m.1month_ip_99p", enabled: true },
          { match: "exact", from: "g1.ios.2tb.ai.m", to: "com.google.gemini.2tb.ai.m.12month_ip_90p", enabled: true },
          { match: "exact", from: "g1.ios.2tb.ai.a", to: "com.google.gemini.2tb.ai.m.1month_eft", enabled: true },
          { match: "exact", from: "g1.ios.2tb.m", to: "com.google.gemini.2tb.ai.m.3month_eft", enabled: true },
          { match: "exact", from: "g1.ios.2tb.a", to: "com.google.gemini.2tb.ai.m.12month_eft", enabled: true },
          { match: "exact", from: "g1.ios.helium.m", to: "com.google.gemini.2tb.ai.m.3month_ip_90p", enabled: true },
          { match: "exact", from: "g1.ios.helium.a", to: "com.google.gemini.2tb.ai.m.3month_ip_75p", enabled: true },
          { match: "exact", from: "g1.ios.100gb.m", to: "com.google.gemini.2tb.ai.m", enabled: true },
          { match: "exact", from: "g1.ios.100gb.a", to: "com.google.gemini.2tb.ai.a", enabled: true }
        ]
      },
      {
        id: "probe-batch-2-g1ios",
        title: "🕵️ Пакет разведки B (10 слотов · архивные g1.ios.* / One / GoogleMobile)",
        description: "Проверяет 10 архивных и промо-SKU в пространствах g1.ios.*, com.google.one.* и com.google.GoogleMobile.* (включая 30 ТБ, 20 ТБ, 10 ТБ и годовой 2 ТБ).",
        replaceAll: true,
        rules: [
          { match: "exact", from: "g1.ios.20tb.m.v2", to: "g1.ios.20tb.m", enabled: true },
          { match: "exact", from: "g1.ios.30tb.ai.pro.m", to: "com.google.one.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.2tb.ai.m", to: "com.google.GoogleMobile.30tb.m", enabled: true },
          { match: "exact", from: "g1.ios.2tb.ai.a", to: "g1.ios.2tb.ai.m.12month_ip_90p", enabled: true },
          { match: "exact", from: "g1.ios.2tb.m", to: "com.google.one.2tb.ai.m.3month_ip_99p", enabled: true },
          { match: "exact", from: "g1.ios.2tb.a", to: "g1.ios.2tb.y", enabled: true },
          { match: "exact", from: "g1.ios.helium.m", to: "g1.ios.2tb.ai.m.1month_eft", enabled: true },
          { match: "exact", from: "g1.ios.helium.a", to: "g1.ios.2tb.ai.m.3month_eft", enabled: true },
          { match: "exact", from: "g1.ios.100gb.m", to: "com.google.one.10tb.m", enabled: true },
          { match: "exact", from: "g1.ios.100gb.a", to: "com.google.GoogleMobile.10tb.m", enabled: true }
        ]
      }
    ];
  }

  function validSku(value) {
    return typeof value === "string" &&
      /^(?:g1\.|com\.google\.(?:one|gemini|GoogleMobile)\.)[A-Za-z0-9._-]{0,159}[A-Za-z0-9_-]$(?![\s\S])/.test(value);
  }

  function validPrefix(value) {
    return typeof value === "string" &&
      /^(?:g1\.|com\.google\.(?:one|gemini|GoogleMobile)\.)[A-Za-z0-9._-]{1,159}\.$(?![\s\S])/.test(value);
  }

  function hasFields(value, fields, allowExtra) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    return (allowExtra || Object.keys(value).length === fields.length) && fields.every(function (field) {
      return Object.prototype.hasOwnProperty.call(value, field);
    });
  }

  function invalidRules(error) {
    return { ok: false, rules: [], error: error };
  }

  function validateRules(value) {
    if (!Array.isArray(value) || value.length > LIMIT) {
      return invalidRules("Ожидается список правил (максимум 30 записей).");
    }
    var rules = [];
    var ids = Object.create(null);
    var sources = Object.create(null);
    for (var index = 0; index < value.length; index += 1) {
      var rule = value[index];
      if (!hasFields(rule, RULE_FIELDS) || typeof rule.id !== "string" ||
          !/^[a-z][a-z0-9-]{0,39}$(?![\s\S])/.test(rule.id) ||
          (rule.match !== "exact" && rule.match !== "prefix") ||
          !(rule.match === "exact" ? validSku(rule.from) : validPrefix(rule.from)) ||
          !validSku(rule.to) || typeof rule.enabled !== "boolean") {
        return invalidRules("Укажите корректный SKU; префикс должен заканчиваться точкой, а цель начинаться с g1., com.google.one., com.google.gemini. или com.google.GoogleMobile.");
      }
      if (rule.from === rule.to) return invalidRules("Исходный и целевой SKU совпадают — укажите другую цель.");
      if (ids[rule.id]) return invalidRules("Дублируется ID правила — обновите страницу и попробуйте снова.");
      var source = rule.match + ":" + rule.from;
      if (sources[source]) return invalidRules("Правило для этого исходного SKU и типа совпадения уже существует — отредактируйте его.");
      ids[rule.id] = true;
      sources[source] = true;
      rules.push({ id: rule.id, match: rule.match, from: rule.from, to: rule.to, enabled: rule.enabled });
    }
    return { ok: true, rules: rules, error: "" };
  }

  function randomHex(length) {
    var value = "";
    for (var index = 0; index < length; index += 1) value += Math.floor(Math.random() * 16).toString(16);
    return value;
  }

  function newId() {
    return "rule-" + randomHex(16);
  }

  function configState(status, revision, updatedAt, customized, rules, error) {
    var target = "";
    rules.some(function (rule) {
      if (rule.enabled && rule.match === "prefix" && rule.from === SOURCE_PREFIX) {
        target = rule.to;
        return true;
      }
      return false;
    });
    return {
      status: status,
      revision: revision,
      updatedAt: updatedAt,
      mode: status === "default" ? "discount75" : status === "custom" ? "custom" : "",
      customized: customized,
      rules: rules,
      target: target,
      targetOrigin: target ? customized ? "user-configured" : "user-specified" : "",
      error: error
    };
  }

  function failedState(status) {
    return configState(status, status, "", false, [], status === "invalid" ? CONFIG_ERROR : READ_ERROR);
  }

  function validTime(value) {
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$(?![\s\S])/.test(value) &&
      isFinite(Date.parse(value)) && new Date(value).toISOString() === value;
  }

  function read() {
    var raw;
    try {
      if (!store || typeof store.read !== "function") return failedState("unavailable");
      raw = store.read(KEY);
    } catch (error) {
      return failedState("unavailable");
    }
    if (raw === null || typeof raw === "undefined" || raw === "") {
      return configState("default", DEFAULT_REVISION, "", false, defaults(), "");
    }
    try {
      if (typeof raw !== "string") return failedState("invalid");
      var saved = JSON.parse(raw);
      if (!hasFields(saved, RECORD_FIELDS, true) || saved.schemaVersion !== 1 ||
          typeof saved.revision !== "string" || !/^[a-f0-9]{48}$(?![\s\S])/.test(saved.revision) ||
          !validTime(saved.updatedAt) || typeof saved.customized !== "boolean") {
        return failedState("invalid");
      }
      var checked = validateRules(saved.rules);
      if (!checked.ok || (!saved.customized && checked.rules.length !== 0)) return failedState("invalid");
      return configState(saved.customized ? "custom" : "default", saved.revision, saved.updatedAt,
        saved.customized, saved.customized ? checked.rules : defaults(), "");
    } catch (error) {
      return failedState("invalid");
    }
  }

  function saveResult(status, error, config) {
    return { ok: status === 200, status: status, error: error, config: config };
  }

  function save(expectedRevision, rules, restore) {
    var current = read();
    if (current.status === "unavailable") return saveResult(503, READ_ERROR, current);
    if (typeof expectedRevision !== "string" || expectedRevision !== current.revision) {
      return saveResult(409, REVISION_ERROR, current);
    }
    if (current.status === "invalid" && restore !== true) return saveResult(400, CONFIG_ERROR, current);
    var checked = restore === true ? { ok: true, rules: [] } : validateRules(rules);
    if (!checked.ok) return saveResult(400, checked.error, current);
    try {
      if (!store || typeof store.write !== "function") return saveResult(503, WRITE_ERROR, current);
    } catch (error) {
      return saveResult(503, WRITE_ERROR, current);
    }

    var revision = randomHex(48);
    if (revision === current.revision) {
      revision = revision.slice(0, 47) + ((parseInt(revision.charAt(47), 16) + 1) % 16).toString(16);
    }
    var saved = {
      schemaVersion: 1,
      revision: revision,
      updatedAt: new Date().toISOString(),
      customized: restore !== true,
      rules: checked.rules
    };
    var written = false;
    try {
      written = store.write(JSON.stringify(saved), KEY);
    } catch (error) {
      written = false;
    }
    var verified = read();
    var expectedRules = saved.customized ? saved.rules : defaults();
    if (!written || verified.status !== (saved.customized ? "custom" : "default") ||
        verified.revision !== saved.revision || verified.updatedAt !== saved.updatedAt ||
        verified.customized !== saved.customized || JSON.stringify(verified.rules) !== JSON.stringify(expectedRules)) {
      return saveResult(503, WRITE_ERROR, verified);
    }
    return saveResult(200, "", verified);
  }

  function applyPreset(expectedRevision, presetId) {
    var current = read();
    if (current.status === "unavailable") return saveResult(503, READ_ERROR, current);
    if (typeof expectedRevision !== "string" || expectedRevision !== current.revision) {
      return saveResult(409, REVISION_ERROR, current);
    }
    if (current.status === "invalid") return saveResult(400, CONFIG_ERROR, current);

    var selected = null;
    presets().some(function (preset) {
      if (preset.id !== presetId) return false;
      selected = preset;
      return true;
    });
    if (!selected) return saveResult(400, "Шаблон не найден — обновите страницу и повторите попытку.", current);

    var rules = selected.replaceAll ? [] : current.rules.slice();
    var ids = Object.create(null);
    var positions = Object.create(null);
    rules.forEach(function (rule, index) {
      ids[rule.id] = true;
      positions[rule.match + ":" + rule.from] = index;
    });
    selected.rules.forEach(function (rule) {
      var source = rule.match + ":" + rule.from;
      var position = positions[source];
      var id;
      if (typeof position === "number") {
        id = rules[position].id;
      } else {
        var base = newId();
        id = base;
        for (var suffix = 1; suffix <= rules.length && ids[id]; suffix += 1) id = base + "-" + suffix;
        ids[id] = true;
        position = rules.length;
        positions[source] = position;
      }
      rules[position] = { id: id, match: rule.match, from: rule.from, to: rule.to, enabled: true };
    });

    var checked = validateRules(rules);
    if (!checked.ok) return saveResult(400, checked.error, current);
    return save(expectedRevision, checked.rules, false);
  }

  function resolve(id, state) {
    if (!validSku(id) || !state || (state.status !== "default" && state.status !== "custom") ||
        !Array.isArray(state.rules)) return null;
    var selected = null;
    for (var index = 0; index < state.rules.length; index += 1) {
      var rule = state.rules[index];
      if (!rule.enabled) continue;
      if (rule.match === "exact" && rule.from === id) return rule;
      if (rule.match === "prefix" && id.length > rule.from.length && id.indexOf(rule.from) === 0 &&
          (!selected || rule.from.length > selected.from.length)) selected = rule;
    }
    return selected;
  }

  return {
    key: KEY,
    limit: LIMIT,
    defaults: defaults,
    presets: presets,
    validSku: validSku,
    validateRules: validateRules,
    newId: newId,
    read: read,
    save: save,
    applyPreset: applyPreset,
    resolve: resolve
  };
}
// END GENERATED MAPPING CONFIG

  var url = typeof $request === "object" && $request ? $request.url : "";
  if (typeof url !== "string" || !/^https:\/\/one\.google\.com\/g1-sku-report\/?(?:\?|$)/.test(url)) {
    $done({});
    return;
  }
  var headers = {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "X-G1-Report-Version": VERSION,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action " + ROOT
  };
  var method = typeof $request.method === "undefined" ? "GET" : String($request.method).toUpperCase();
  if (method !== "GET" && method !== "POST") {
    headers.Allow = "GET, POST";
    problem(405, "Для изменения правил используйте кнопки «Сохранить», «Удалить» или «Сбросить по умолчанию» на этой странице.");
    return;
  }
  var exportJSON = method === "GET" && /(?:\?|&)format=json(?:&|$)/.test(url);
  var exportTXT = method === "GET" && /(?:\?|&)format=txt(?:&|$)/.test(url);
  var storage = typeof $persistentStore !== "undefined" ? $persistentStore : null;
  var storageAvailable = !!(storage && typeof storage.read === "function");
  var engine = createG1MappingConfig(storage);
  var config = engine.read();
  var presetCatalog = engine.presets();
  var responseStatus = 200;
  var actionError = "";
  var formDraft = null;
  var clearMessage = "";

  var hasGetAction = method === "GET" && query("action") !== null;
  if (method === "POST" || hasGetAction) {
    var body = "";
    if (method === "POST" && typeof $request.body === "string" && $request.body.length > 0) {
      body = $request.body;
    } else if (url.indexOf("?") >= 0) {
      body = url.slice(url.indexOf("?") + 1).split("#")[0];
    }
    if (typeof body !== "string" || !body) {
      problem(400, "Данные формы не получены; обновите модуль в Shadowrocket (свайп влево) и откройте страницу заново.");
      return;
    }
    try {
      if (body.length > 20000 || encodeURIComponent(body).replace(/%[0-9A-F]{2}/g, "x").length > 20000) {
        problem(413, "Размер формы превышает 20 КБ — сохраняйте правила по отдельности.");
        return;
      }
    } catch (error) {
      problem(400, "Ошибка кодировки формы — заполните и отправьте заново.");
      return;
    }
    var parsed = parseForm(body);
    if (!parsed.ok) {
      problem(400, parsed.error);
      return;
    }
    var fields = parsed.fields;
    if (fields.action !== "upsert" && fields.action !== "delete" && fields.action !== "reset" && fields.action !== "preset") {
      problem(400, "Неизвестное действие формы — откройте панель управления заново.");
      return;
    }
    if (fields.action === "preset" ? Object.keys(fields).length !== 3 ||
        !Object.prototype.hasOwnProperty.call(fields, "revision") ||
        !Object.prototype.hasOwnProperty.call(fields, "preset") :
        Object.prototype.hasOwnProperty.call(fields, "preset")) {
      problem(400, "Некорректные поля шаблона — откройте панель управления заново.");
      return;
    }
    var result = changeMapping(fields);
    if (result.ok) {
      headers.Location = ROOT + "?notice=" + (fields.action === "preset" ? "preset" :
        fields.action === "reset" ? "reset" : fields.action === "delete" ? "deleted" : "saved");
      $done({ response: { status: 303, headers: headers, body: "" } });
      return;
    }
    responseStatus = result.status;
    actionError = result.error;
    config = engine.read();
    if (responseStatus === 409) formDraft = null;
  } else if (!exportJSON && /(?:\?|&)clear=1(?:&|$)/.test(url)) {
    try {
      var scanCleared = storage.write("{}", SCAN_KEY);
      var testCleared = storage.write("{}", TEST_KEY);
      var debugCleared = storage.write("[]", DEBUG_KEY);
      clearMessage = scanCleared && testCleared && debugCleared ? "Журнал сбора, тестов и отладки очищен; правила подмены сохранены." : "Не удалось полностью очистить локальные записи.";
    } catch (error) {
      clearMessage = "Локальное хранилище пока недоступно.";
    }
  }

  function query(name) {
    var pieces = url.indexOf("?") < 0 ? [] : url.slice(url.indexOf("?") + 1).split("#")[0].split("&");
    for (var i = 0; i < pieces.length; i++) {
      var at = pieces[i].indexOf("=");
      try {
        if (decodeURIComponent((at < 0 ? pieces[i] : pieces[i].slice(0, at)).replace(/\+/g, " ")) === name) {
          return decodeURIComponent((at < 0 ? "" : pieces[i].slice(at + 1)).replace(/\+/g, " "));
        }
      } catch (error) { return null; }
    }
    return null;
  }
  function requestHeader(name) {
    var source = $request.headers;
    if (!source || typeof source !== "object") return undefined;
    var names = Object.keys(source).filter(function (key) { return key.toLowerCase() === name; });
    if (!names.length) return undefined;
    return names.length === 1 && typeof source[names[0]] === "string" ? source[names[0]] : null;
  }
  function problem(code, message) {
    headers["Content-Type"] = "application/json; charset=utf-8";
    $done({ response: { status: code, headers: headers, body: JSON.stringify({ error: message }) } });
  }
  function parseForm(value) {
    var out = Object.create(null);
    var allowed = ["action", "revision", "id", "match", "from", "to", "enabled", "preset"];
    var parts = value.split("&");
    for (var i = 0; i < parts.length; i++) {
      var at = parts[i].indexOf("=");
      var key;
      var val;
      try {
        key = decodeURIComponent((at < 0 ? parts[i] : parts[i].slice(0, at)).replace(/\+/g, " "));
        val = decodeURIComponent((at < 0 ? "" : parts[i].slice(at + 1)).replace(/\+/g, " "));
      } catch (error) { return { ok: false, error: "Ошибка кодировки формы — заполните и отправьте заново." }; }
      if (allowed.indexOf(key) === -1 || Object.prototype.hasOwnProperty.call(out, key)) {
        return { ok: false, error: "Дублирующиеся или неизвестные поля формы — откройте панель управления заново." };
      }
      out[key] = val;
    }
    return { ok: true, fields: out };
  }
  function changeMapping(fields) {
    if (fields.action === "preset") return engine.applyPreset(fields.revision, fields.preset);
    if (fields.revision !== config.revision) {
      return { ok: false, status: 409, error: "Конфигурация изменилась, изменения не сохранены — загружены актуальные правила, повторите редактирование." };
    }
    if (fields.action === "reset") return engine.save(fields.revision, [], true);
    if (config.status !== "default" && config.status !== "custom") {
      return { ok: false, status: config.status === "unavailable" ? 503 : 409,
        error: "Конфигурация правил не готова — сбросьте настройки к стандартным и повторите редактирование." };
    }
    var id = fields.id || "";
    var index = -1;
    var rules = config.rules.slice();
    rules.forEach(function (rule, position) { if (rule.id === id) index = position; });
    if (id && index === -1) return { ok: false, status: 400, error: "Это правило уже удалено — обновите страницу и повторите редактирование." };
    if (fields.action === "delete") {
      if (index === -1) return { ok: false, status: 400, error: "Используйте кнопку удаления у существующего правила." };
      rules.splice(index, 1);
    } else {
      formDraft = {
        id: id, match: fields.match || "", from: typeof fields.from === "string" ? fields.from.trim() : "",
        to: typeof fields.to === "string" ? fields.to.trim() : "", enabled: fields.enabled === "1"
      };
      if (typeof fields.enabled !== "undefined" && fields.enabled !== "1") {
        return { ok: false, status: 400, error: "Некорректный статус активности — отметьте флажок и сохраните заново." };
      }
      var rule = { id: id || engine.newId(), match: formDraft.match, from: formDraft.from,
        to: formDraft.to, enabled: formDraft.enabled };
      if (index < 0) rules.push(rule); else rules[index] = rule;
    }
    return engine.save(fields.revision, rules, false);
  }

  function load(key) {
    if (!storageAvailable) return {};
    try {
      var value = JSON.parse($persistentStore.read(key) || "{}");
      return value && value.schemaVersion === 1 ? value : {};
    } catch (error) {
      return {};
    }
  }
  function text(value, length) {
    return typeof value === "string" ? value.slice(0, length || 180) : "";
  }
  function mode(value) {
    return value === "discount75" || value === "custom" || value === "trial" || value === "discount" ? value : "";
  }
  function modeName(value) {
    return mode(value) ? MODE_NAMES[value] : "не записан";
  }
  function count(value) {
    var number = Number(value);
    return isFinite(number) && number > 0 ? Math.floor(number) : 0;
  }
  function sku(value) {
    return typeof value === "string" && /^(?:g1\.|com\.google\.(?:one|gemini|GoogleMobile)\.)[A-Za-z0-9._-]{1,160}$/.test(value) ? value : "";
  }
  function rows(value, withTime, defaultTarget) {
    if (!Array.isArray(value)) return [];
    return value.slice(0, 300).filter(function (row) {
      return row && typeof row.id === "string" &&
        /^(?:g1\.|com\.google\.(?:one|gemini|GoogleMobile)\.)[A-Za-z0-9._-]{1,160}$/.test(row.id);
    }).map(function (row) {
      var out = { id: row.id, count: count(row.count) };
      if (withTime) {
        out.lastSeen = text(row.lastSeen, 32);
      } else {
        out.to = sku(row.to) || (row.id.indexOf("g1.ios.2tb.") === 0 ? defaultTarget || "" : "");
        out.fallback = row.fallback === true;
      }
      return out;
    }).sort(function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
  }

  var scanStatuses = {
    "new-skus": "найдены и добавлены новые SKU",
    "known-skus": "ответ получен, все SKU уже были в списке",
    "no-skus": "текстовый ответ получен, SKU не найдены",
    "limit-reached": "найдены новые SKU, достигнут лимит хранения",
    "non-text": "ответ получен, тело не является текстом"
  };
  var scanPaths = ["/", "/ai", "/plans", "/_/…/data/batchexecute", "[другой путь one.google.com]"];
  function recent(value) {
    if (!Array.isArray(value)) return [];
    return value.slice(-10).filter(function (event) {
      return event && typeof event.at === "string" &&
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(event.at) &&
        (event.bodyType === "text" || event.bodyType === "non-text") &&
        Object.prototype.hasOwnProperty.call(scanStatuses, event.status);
    }).map(function (event) {
      return {
        at: event.at,
        path: scanPaths.indexOf(event.path) !== -1 ? event.path : "[другой путь one.google.com]",
        bodyType: event.bodyType,
        status: event.status,
        candidateCount: count(event.candidateCount),
        addedCount: count(event.addedCount),
        omittedCount: count(event.omittedCount)
      };
    });
  }

  var scanRaw = load(SCAN_KEY);
  var testRaw = load(TEST_KEY);
  var recordedTarget = sku(testRaw.target);
  if (!recordedTarget && /^(?:pro-annual-test-v[12]|g1-acq-v7(?:\.0|\.1)?)$/.test(testRaw.version || "")) {
    recordedTarget = LEGACY_TARGET;
  }
  var matchedFrom = rows(testRaw.matchedFrom, false, recordedTarget);
  if (!recordedTarget && !Object.prototype.hasOwnProperty.call(testRaw, "mappingRevision")) {
    matchedFrom.some(function (row) {
      if (row.id.indexOf("g1.ios.2tb.") === 0 && row.to) {
        recordedTarget = row.to;
        return true;
      }
      return false;
    });
  }
  var annualHitCount = typeof testRaw.annualHitCount === "number" ? count(testRaw.annualHitCount) :
    matchedFrom.reduce(function (total, row) {
      return total + (row.id.indexOf("g1.ios.2tb.") === 0 ? row.count : 0);
    }, 0);
  var storedOrigin = text(testRaw.targetOrigin, 32);
  var targetOrigin = recordedTarget && /^(?:user-specified|user-configured|pattern-derived|legacy)$/.test(storedOrigin) ?
    storedOrigin : recordedTarget === DEFAULT_TARGET ? "user-specified" :
      recordedTarget === LEGACY_TARGET ? "legacy" : "";
  var debugLogs = [];
  if (storageAvailable) {
    try {
      var rawDebug = JSON.parse($persistentStore.read(DEBUG_KEY) || "[]");
      if (Array.isArray(rawDebug)) debugLogs = rawDebug.slice(-25);
    } catch (e) { debugLogs = []; }
  }
  var report = {
    schemaVersion: 1,
    reportVersion: VERSION,
    configuredMode: config.mode,
    configuredTarget: config.target,
    storageAvailable: storageAvailable,
    debugLogs: debugLogs,
    mappingConfig: {
      status: config.status, revision: config.revision, updatedAt: config.updatedAt,
      mode: config.mode, customized: config.customized, rules: config.rules,
      target: config.target, targetOrigin: config.targetOrigin, error: config.error, limit: engine.limit
    },
    scan: {
      version: text(scanRaw.version, 32),
      mode: mode(scanRaw.mode),
      updatedAt: text(scanRaw.updatedAt, 32),
      scannedResponses: count(scanRaw.scannedResponses),
      matchedResponses: count(scanRaw.matchedResponses),
      nonTextResponses: count(scanRaw.nonTextResponses),
      recentResponses: recent(scanRaw.recentResponses),
      truncated: scanRaw.truncated === true,
      limit: 300,
      skus: rows(scanRaw.skus, true)
    },
    test: {
      version: text(testRaw.version, 32),
      mode: mode(testRaw.mode),
      updatedAt: text(testRaw.updatedAt, 32),
      mappingRevision: text(testRaw.mappingRevision, 64),
      mappingUpdatedAt: text(testRaw.mappingUpdatedAt, 32),
      mappingStatus: ["default", "custom", "invalid", "unavailable"].indexOf(testRaw.mappingStatus) !== -1 ? testRaw.mappingStatus : "",
      sourcePrefix: "g1.ios.2tb.",
      target: recordedTarget,
      targetOrigin: targetOrigin,
      status: text(testRaw.status, 32),
      hitCount: count(testRaw.hitCount),
      annualHitCount: annualHitCount,
      matchedFrom: matchedFrom
    }
  };

  console.log("[g1-sku-report] " + VERSION + " " + (exportJSON ? "json" : exportTXT ? "txt" : "html") +
    " storage=" + (storageAvailable ? "ready" : "unavailable") + " candidates=" + report.scan.skus.length);
  if (exportJSON) {
    headers["Content-Type"] = "application/json; charset=utf-8";
    headers["Content-Disposition"] = 'attachment; filename="g1-sku-report.json"';
    $done({ response: { status: 200, headers: headers, body: JSON.stringify(report, null, 2) } });
    return;
  }
  if (exportTXT) {
    headers["Content-Type"] = "text/plain; charset=utf-8";
    headers["Content-Disposition"] = 'attachment; filename="g1-debug-log.txt"';
    var txtLines = [
      "====================================================================",
      "G1 ACQ Plus (" + VERSION + ") — Журнал перехвата и подмены SKU (iOS)",
      "Время экспорта (UTC): " + new Date().toISOString(),
      "Текущий режим: " + modeName(report.configuredMode) + " | Цель префикса 2TB: " + (report.configuredTarget || "нет"),
      "====================================================================",
      "",
      "[1. Активные правила подмены]"
    ];
    config.rules.forEach(function (r, idx) {
      txtLines.push((idx + 1) + ". [" + (r.enabled ? "ВКЛ" : "ВЫКЛ") + "][" + r.match + "] " + r.from + " -> " + r.to);
    });
    txtLines.push("", "[2. Сводка последнего выполнения]");
    txtLines.push("Версия скрипта: " + (report.test.version || "нет") + " | Статус: " + (report.test.status || "нет") +
      " | Всего замен: " + report.test.hitCount + " | Замен 2TB: " + report.test.annualHitCount +
      " | Время: " + (report.test.updatedAt || "нет"));
    report.test.matchedFrom.forEach(function (m) {
      txtLines.push("  * " + m.id + " -> " + (m.to || "") + " (x" + m.count + ")");
    });
    txtLines.push("", "[3. Логи перехвата iOS (последние " + debugLogs.length + ", сначала новые)]");
    debugLogs.slice().reverse().forEach(function (item, idx) {
      txtLines.push("--------------------------------------------------------------------");
      txtLines.push("#" + (idx + 1) + " [" + (item.at || "") + "] HTTP " + (item.status || 200) + " " + (item.method || "GET") + " " + (item.url || ""));
      if (item.rpcids || item.country || item.currency) {
        txtLines.push("   RPC: " + (item.rpcids || "-") + " | Страна/регион: " + (item.country || "-") + " | Валюта: " + (item.currency || "-"));
      }
      txtLines.push("   Размер тела: " + item.bodyLen + " B (" + (item.contentType || "") + ") | Целевой эндпоинт: " + (item.isTargetEndpoint ? "да" : "нет"));
      txtLines.push("   Найдены исходные SKU: " + ((Array.isArray(item.foundSkus) && item.foundSkus.length) ? item.foundSkus.join(", ") : "нет"));
      txtLines.push("   Результат подмены: " + ((Array.isArray(item.rewritten) && item.rewritten.length) ? item.rewritten.join(", ") : "0 совпадений (активных правил: " + (item.activeRulesCount || 0) + ")"));
      txtLines.push("   Фрагмент ответа: " + (item.snippet || ""));
    });
    txtLines.push("", "[4. Собранные кандидаты SKU (" + report.scan.skus.length + " шт.)]");
    report.scan.skus.forEach(function (s) {
      txtLines.push("  - " + s.id + " (x" + s.count + ", lastSeen=" + s.lastSeen + ")");
    });
    txtLines.push("", "====================================================================");
    txtLines.push("Репозиторий (RU fork): https://github.com/VKirill/g1-acq-plus");
    txtLines.push("Upstream: https://github.com/Dgkncn/g1-acq-plus & https://github.com/crhywun/g1-acq");
    txtLines.push("====================================================================");
    $done({ response: { status: 200, headers: headers, body: txtLines.join("\n") } });
    return;
  }

  function escape(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }
  function fallbackName(row) {
    if (!row.fallback) return "нет";
    var discount = /_ip_(\d+p)\.acq$/.exec(row.to || "");
    return discount ? discount[1] : "да";
  }
  function table(items, withTime) {
    if (!items.length) return "<p>Записей пока нет.</p>";
    return "<div class=scroll><table><thead><tr><th>Полный SKU</th><th>Кол-во</th>" +
      (withTime ? "<th>Последнее обнаружение (UTC)</th><th>Новое правило</th>" : "<th>Целевой SKU</th><th>Резерв</th>") + "</tr></thead><tbody>" +
      items.map(function (row) {
        return "<tr><td><code>" + escape(row.id) + "</code></td><td>" + row.count + "</td>" +
          (withTime ? "<td>" + escape(row.lastSeen) + "</td><td><a href=\"" + ROOT + "?from=" + escape(encodeURIComponent(row.id)) + "#new-mapping\">Взять как исходный</a></td>" :
            "<td><code>" + escape(row.to || "не записан") + "</code></td><td>" + fallbackName(row) + "</td>") + "</tr>";
      }).join("") + "</tbody></table></div>";
  }
  function recentTable(events) {
    if (!events.length) return "<p>Пошаговых записей ответов пока нет.</p>";
    return "<div class=scroll><table><thead><tr><th>Время (UTC)</th><th>Путь</th><th>Результат</th><th>Найдено SKU</th><th>Новых</th><th>Сверх лимита</th></tr></thead><tbody>" +
      events.slice().reverse().map(function (event) {
        return "<tr><td>" + escape(event.at) + "</td><td>" + escape(event.path) +
          "</td><td>" + scanStatuses[event.status] + "</td><td>" + event.candidateCount +
          "</td><td>" + event.addedCount + "</td><td>" + event.omittedCount + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }
  function debugLogSection(logs) {
    if (!logs || !logs.length) {
      return "<section id=debug-logs><h2>🛠️ Логи перехвата и подмены iOS (последние 25)</h2>" +
        "<p class=error>⚠️ Пока не перехвачено ни одного ответа от <code>one.google.com</code>.</p>" +
        "<p class=note><strong>Чек-лист проверки:</strong><br>1. Убедитесь, что главный VPN-тумблер Shadowrocket включён и режим маршрутизации = <strong>Настройка (Config)</strong>;<br>2. Проверьте, что в <strong>Настройка → default.conf → Расшифровка HTTPS</strong> тумблер включён, а сертификат доверен в <strong>Настройки iPhone → Основные → Об этом устройстве → Доверие сертификатам</strong>;<br>3. <strong>Полностью закройте свайпом вверх Google One / Google App</strong> (сброс кэша), откройте заново страницу выбора тарифа и обновите эту страницу.</p></section>";
    }
    return "<section id=debug-logs><h2>🛠️ Логи перехвата и подмены iOS (последние " + logs.length + ")</h2>" +
      "<p class=note>Фиксирует каждый перехваченный запрос к <code>one.google.com</code>: RPC ID, размер ответа, найденные исходные SKU, результат подмены и фрагмент тела ответа (экспорт в TXT/JSON доступен выше).</p>" +
      "<div class=scroll><table><thead><tr><th>Время / Статус</th><th>Путь и RPC</th><th>Исходные SKU</th><th>Результат подмены</th><th>Фрагмент / Размер</th></tr></thead><tbody>" +
      logs.slice().reverse().map(function (item) {
        var foundHtml = (Array.isArray(item.foundSkus) && item.foundSkus.length) ?
          item.foundSkus.map(function (s) { return "<code>" + escape(s) + "</code>"; }).join("<br>") : "<span class=note>нет SKU</span>";
        var rewHtml = (Array.isArray(item.rewritten) && item.rewritten.length) ?
          "<strong style=\"color:#176238\">" + item.rewritten.map(function (s) { return "<code>" + escape(s) + "</code>"; }).join("<br>") + "</strong>" :
          (item.isTargetEndpoint ? "<span style=\"color:#9b2420\">0 совпадений (правил: " + (item.activeRulesCount || 0) + ")</span>" : "<span class=note>не целевой путь</span>");
        return "<tr><td>" + escape((item.at || "").replace("T", " ").slice(0, 19)) + "<br><span class=badge>HTTP " + escape(item.status || 200) + "</span></td>" +
          "<td><strong>" + escape(item.method || "GET") + "</strong> <code>" + escape(item.url || "") + "</code>" +
          (item.rpcids ? "<br><span class=badge style=\"background:#eef3ff;color:#1259be\">rpcids=" + escape(item.rpcids) + "</span>" : "") +
          ((item.country || item.currency) ? "<br><span class=badge style=\"background:#fff4e5;color:#9a5b13\">Регион=" + escape(item.country || "?") + " / Валюта=" + escape(item.currency || "?") + "</span>" : "") + "</td>" +
          "<td>" + foundHtml + "</td><td>" + rewHtml + "</td>" +
          "<td><span class=note>Размер: " + escape(item.bodyLen) + " B (" + escape(item.contentType || "") + ")</span><br><code style=\"font-size:12px;color:#46556b\">" + escape(item.snippet || "") + "</code></td></tr>";
      }).join("") + "</tbody></table></div></section>";
  }
  function iosCampaignTrapper() {
    var links = [
      { name: "1. Баннер обратного триала Gemini", url: "https://one.google.com/ai?utm_source=g1&utm_medium=ios&utm_campaign=G1_GEMINI_REVERSE_TRIAL_UPSELL_BANNER&g1_landing_page=75&hl=ru" },
      { name: "2. Промо Gemini Pro −99% (99p)", url: "https://one.google.com/ai?utm_source=gemini&utm_medium=ios&utm_campaign=GEMINI_PRO_99P_PROMO&g1_landing_page=75&hl=ru" },
      { name: "3. Возврат пользователей Google Фото (Photos Winback)", url: "https://one.google.com/ai?utm_source=photos&utm_medium=ios&utm_campaign=PHOTOS_WINBACK_PROMO&g1_landing_page=6&hl=ru" },
      { name: "4. Возврат пользователей Google Диска (Drive Winback)", url: "https://one.google.com/ai?utm_source=drive&utm_medium=ios&utm_campaign=DRIVE_WINBACK_PROMO&g1_landing_page=5&hl=ru" },
      { name: "5. Спецвход Gemini Advanced Upsell", url: "https://one.google.com/ai?utm_source=gemini&utm_medium=ios&utm_campaign=GEMINI_ADVANCED_UPSELL&g1_landing_page=65&hl=ru" },
      { name: "6. Промо-баннер AI Ultra 5x/20x", url: "https://one.google.com/ai?utm_source=google_one&utm_medium=ios&utm_campaign=G1_AI_ULTRA_PROMO&g1_landing_page=75&hl=ru" },
      { name: "7. Студенческий вход AI Pro", url: "https://one.google.com/ai?utm_source=g1&utm_medium=ios&utm_campaign=STUDENT_AI_PRO_PROMO&g1_landing_page=75&hl=ru" },
      { name: "8. Динамическая страница тарифов (/plans)", url: "https://one.google.com/plans?utm_source=g1&utm_medium=ios&utm_campaign=G1_DYNAMIC_PLANS_PROMO&g1_landing_page=2&hl=ru" }
    ];
    return "<section id=ios-campaign-trapper><h2>🚀 Проверка скрытых промо-ссылок iOS</h2>" +
      "<p class=note>При включённом Shadowrocket откройте любую ссылку ниже с параметром <code>utm_campaign</code>. Если аккаунт подходит под скрытую акцию, сервер Google вернёт промо-SKU, и скрипт автоматически запишет его в «Собранные кандидаты SKU» и «Логи перехвата».</p>" +
      "<div class=preset-grid>" + links.map(function (item) {
        return "<div class=preset style=\"border:1px solid #d7e0ec;border-radius:10px;padding:12px;background:#fafbfd\">" +
          "<strong>" + escape(item.name) + "</strong><br><code style=\"font-size:12px;color:#46556b\">" + escape(item.url.replace("https://one.google.com", "")) + "</code>" +
          "<div style=\"margin-top:10px\"><a class=primary style=\"display:inline-block;padding:6px 12px;border-radius:6px;text-decoration:none;font-size:14px\" href=\"" + escape(item.url) + "\" target=\"_blank\" rel=\"noopener\">Открыть ссылку →</a></div></div>";
      }).join("") + "</div></section>";
  }
  var validConfig = config.status === "default" || config.status === "custom";
  var writable = !!(storageAvailable && typeof storage.write === "function" && config.status !== "unavailable");
  var enabledCount = config.rules.filter(function (rule) { return rule.enabled; }).length;
  var applied = validConfig && report.test.version === COLLECTOR_VERSION &&
    report.test.mappingRevision === config.revision && report.test.mappingUpdatedAt === config.updatedAt &&
    report.test.mappingStatus === config.status;
  var notices = {
    preset: "Шаблон сохранён на устройстве и включён — новые правила сработают при следующем открытии страницы тарифов.",
    saved: "Правило сохранено на устройстве — вступит в силу при следующем открытии страницы тарифов.",
    deleted: "Правило удалено; история сбора и логов сохранена.",
    reset: "Восстановлены стандартные турецкие правила: 30 ТБ (авто: com.google.one.30tb.m / GoogleMobile) и 20 ТБ (g1.ios.20tb.m); история сохранена."
  };
  var notice = query("notice");
  var noticeText = method === "GET" && config.updatedAt && Object.prototype.hasOwnProperty.call(notices, notice) ? notices[notice] : "";
  var prefill = query("from");
  var newRule = { id: "", match: "exact", from: engine.validSku(prefill) ? prefill : "", to: "", enabled: true };
  var orphanDraft = formDraft && formDraft.id && !config.rules.some(function (rule) { return rule.id === formDraft.id; });
  if (orphanDraft) {
    newRule = { id: "", match: formDraft.match, from: formDraft.from, to: formDraft.to, enabled: formDraft.enabled };
  }
  var candidates = Object.create(null);
  report.scan.skus.forEach(function (row) { if (engine.validSku(row.id)) candidates[row.id] = true; });
  var candidateRules = config.rules.concat(engine.defaults());
  presetCatalog.forEach(function (preset) { candidateRules = candidateRules.concat(preset.rules); });
  candidateRules.forEach(function (rule) {
    if (engine.validSku(rule.from)) candidates[rule.from] = true;
    if (engine.validSku(rule.to)) candidates[rule.to] = true;
  });
  function revisionInput() {
    return "<input type=hidden name=revision value=\"" + escape(config.revision) + "\">";
  }
  function presetTemplates() {
    return "<section id=mapping-presets><h2>Готовые шаблоны подмены</h2>" +
      "<p>Нажатие «Применить шаблон» сразу сохраняет и активирует правила из выбранного шаблона (история логов сохраняется).</p>" +
      "<p class=note>После сохранения полностью закройте и заново откройте Google One / Google App. Метка «Активен сейчас» сравнивает только локальные правила; фактический результат смотрите в логах ниже.</p>" +
      "<div class=preset-grid>" + presetCatalog.map(function (preset) {
        var matches = validConfig && preset.rules.every(function (target) {
          return config.rules.some(function (rule) {
            return rule.match === target.match && rule.from === target.from && rule.to === target.to && rule.enabled;
          });
        });
        var pairs = preset.rules.map(function (rule) {
          return "<div class=preset-pair><span class=note>" + (rule.match === "exact" ? "Точный SKU" : "Префикс SKU") +
            "</span><code>" + escape(rule.from) + "</code><span aria-label=\"заменяется на\">↓</span><code>" + escape(rule.to) + "</code></div>";
        }).join("");
        return "<form class=preset method=get action=\"" + ROOT + "\"><fieldset" +
          (!writable || !validConfig ? " disabled" : "") + "><legend>" + escape(preset.title).replace(/&lt;s&gt;/g, "<s>").replace(/&lt;\/s&gt;/g, "</s>") + "</legend>" +
          revisionInput() + "<input type=hidden name=preset value=\"" + escape(preset.id) + "\">" +
          "<p class=note>" + escape(preset.description) + "</p>" + pairs +
          (matches ? "<p class=preset-state>Активен сейчас</p>" : "") +
          "<button class=primary type=submit name=action value=preset>Применить шаблон</button></fieldset></form>";
      }).join("") + "</div></section>";
  }
  function ruleForm(rule, isNew) {
    var draft = formDraft && formDraft.id === rule.id ? formDraft : rule;
    var disabled = !writable || !validConfig || (isNew && config.rules.length >= engine.limit);
    var select = "<option value=exact" + (draft.match === "exact" ? " selected" : "") + ">Точный SKU</option>" +
      "<option value=prefix" + (draft.match === "prefix" ? " selected" : "") + ">Префикс SKU (с точкой на конце)</option>";
    if (draft.match !== "exact" && draft.match !== "prefix") select = "<option value=\"\" selected>Выберите тип совпадения</option>" + select;
    return "<form class=rule method=get action=\"" + ROOT + "\"" + (isNew ? " id=new-mapping" : "") + ">" +
      "<fieldset" + (disabled ? " disabled" : "") + "><legend>" + (isNew ? "Добавить правило" : "Редактировать правило") + "</legend>" +
      revisionInput() + "<input type=hidden name=id value=\"" + escape(rule.id) + "\">" +
      "<div class=fields><label>Тип совпадения<select name=match required>" + select + "</select></label>" +
      "<label class=check><input type=checkbox name=enabled value=1" + (draft.enabled ? " checked" : "") + ">Включить правило</label>" +
      "<label>Исходный SKU<input name=from type=text list=sku-candidates required maxlength=175 pattern=\"(?:g1\\.|com\\.google\\.(?:one|gemini|GoogleMobile)\\.)[A-Za-z0-9._\\-]{1,160}\" autocomplete=off autocapitalize=none spellcheck=false value=\"" +
      escape(draft.from.slice(0, 300)) + "\" placeholder=\"g1.ios.30tb.ai.pro.m\"></label>" +
      "<label>Целевой SKU<input name=to type=text list=sku-candidates required maxlength=175 pattern=\"(?:g1\\.|com\\.google\\.(?:one|gemini|GoogleMobile)\\.)[A-Za-z0-9._\\-]{0,159}[A-Za-z0-9_\\-]\" autocomplete=off autocapitalize=none spellcheck=false value=\"" +
      escape(draft.to.slice(0, 300)) + "\" placeholder=\"com.google.one.30tb.m\"></label></div>" +
      "<div class=actions><button class=primary type=submit name=action value=upsert>" + (isNew ? "Добавить и сохранить" : "Сохранить правило") + "</button>" +
      (isNew ? "" : "<button class=delete type=submit name=action value=delete formnovalidate>Удалить правило</button>") + "</div></fieldset></form>";
  }
  function mappingEditor() {
    var hasLegacyBlocked30tb = validConfig && config.customized && config.rules.some(function (rule) {
      return rule.enabled && rule.to === "g1.ios.30tb.m";
    });
    var parts = ["<section id=mapping-editor><h2>Редактор правил подмены</h2>",
      "<p>Измените исходный/целевой SKU или статус и нажмите кнопку сохранения нужного правила.</p>",
      "<p><strong>Включено " + enabledCount + " из " + config.rules.length + "</strong> (максимум " + engine.limit + ").</p>",
      "<p>Время сохранения (UTC): " + escape(config.updatedAt || "используются встроенные правила по умолчанию") + "</p>"];
    if (hasLegacyBlocked30tb) {
      parts.push("<p class=error role=alert>⚠️ На устройстве всё ещё сохранено устаревшее заблокированное правило <code>g1.ios.30tb.m</code>! Примените актуальный турецкий шаблон выше (<code>com.google.one.30tb.m</code> или <code>com.google.GoogleMobile.30tb.m</code>) либо нажмите «Сбросить правила по умолчанию» ниже.</p>");
    }
    if (!validConfig) parts.push("<p class=error role=alert>" + escape(config.error) + "</p>");
    else if (applied) parts.push("<p class=success>Последнее выполнение использовало текущую конфигурацию; выполнено замен: " + report.test.hitCount + ".</p>");
    else parts.push("<p class=note>Ожидается следующий ответ страницы тарифов; после сохранения перезапустите Google One / Google App и обновите эту страницу.</p>");
    if (validConfig && enabledCount === 0) parts.push("<p class=note>Нет активных правил: сбор SKU продолжается, ответы не изменяются.</p>");
    if (!writable) parts.push("<p class=error>Локальное хранилище недоступно — редактирование отключено.</p>");
    parts.push("<p class=note>Точный SKU имеет приоритет над префиксом; среди префиксов побеждает самый длинный. Выключенные правила игнорируются; каждый исходный SKU заменяется один раз без цепочек.</p>");
    parts.push("<datalist id=sku-candidates>" + Object.keys(candidates).sort().map(function (id) {
      return "<option value=\"" + escape(id) + "\"></option>";
    }).join("") + "</datalist>");
    config.rules.forEach(function (rule) { parts.push(ruleForm(rule, false)); });
    if (orphanDraft) parts.push("<p class=note>Предыдущее сохранение не подтверждено — черновик оставлен в форме добавления; обновите страницу для сверки.</p>");
    parts.push(ruleForm(newRule, true));
    if (config.rules.length >= engine.limit) parts.push("<p class=note>Достигнут лимит правил — удалите лишнее, чтобы добавить новое.</p>");
    parts.push("<form class=reset method=get action=\"" + ROOT + "\">" + revisionInput() +
      "<button type=submit name=action value=reset" + (!writable ? " disabled" : "") + ">Сбросить правила по умолчанию</button></form>",
      "<p class=note>Сброс вернёт встроенные турецкие правила: 30 ТБ (com.google.one.30tb.m, в Google App автоматически com.google.GoogleMobile.30tb.m) и 20 ТБ (g1.ios.20tb.m); история логов сохранится.</p></section>");
    return parts.join("");
  }
  var latestScan = report.scan.recentResponses.length ?
    report.scan.recentResponses[report.scan.recentResponses.length - 1] : null;
  var scanVersionStatus = report.scan.version === COLLECTOR_VERSION ?
    "Записи сделаны текущей версией скрипта; следите за временем и счётчиком ответов." :
    report.scan.version ? "Обнаружены старые записи; новых ответов текущей версии пока нет." : "Ответов текущей версии скрипта пока не зафиксировано.";
  var configuredOffers = config.mode === "discount75" ?
    "По умолчанию активны турецкие SKU: 30 ТБ (Google One → com.google.one.30tb.m, Google App → com.google.GoogleMobile.30tb.m) и 20 ТБ (g1.ios.20tb.m)." :
    config.mode === "custom" ? "Используются ручные правила из редактора выше." : "Конфигурация не готова — подмена приостановлена.";
  var statuses = {
    "rewritten": "подмена SKU выполнена",
    "no-match": "совпадений с активными правилами не было",
    "non-text": "ответ без текстового тела",
    "config-error": "ошибка чтения конфигурации — ответ не изменён"
  };
  var status = Object.prototype.hasOwnProperty.call(statuses, report.test.status) ?
    statuses[report.test.status] : "выполнений пока не было";
  if (report.test.version === "pro-annual-test-v1" && report.test.status === "no-match") {
    status = "старая запись v1: префикс iOS 2TB не найден";
  }
  var html = [
    "<!doctype html><html lang=ru><meta charset=utf-8>",
    "<meta name=viewport content=\"width=device-width,initial-scale=1\"><title>Управление SKU Google One</title>",
    "<style>*{box-sizing:border-box}body{font:16px/1.6 -apple-system,BlinkMacSystemFont,sans-serif;max-width:960px;margin:24px auto;padding:0 18px;color:#1c2737;background:#f5f7fa}section{background:white;border:1px solid #dde3ec;border-radius:12px;padding:18px;margin:18px 0}h1{font-size:24px;margin-bottom:10px}h2{font-size:20px}code{overflow-wrap:anywhere}a{color:#1259be}table{border-collapse:collapse;width:100%;font-size:14px}td,th{padding:9px;border-bottom:1px solid #ddd;text-align:left;vertical-align:top}.scroll{overflow:auto}.note{color:#46556b}.badge,.success{background:#e0f4e8;color:#176238;padding:8px 12px;border-radius:8px}.badge{display:inline-block}.error{background:#fff0ef;color:#9b2420;padding:12px;border-radius:8px;overflow-wrap:anywhere}.actions{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:18px 0}.actions form{margin:0}button,.actions a{font:inherit;padding:10px 16px;border:0;border-radius:8px;cursor:pointer;text-decoration:none}.actions a,button{background:#e4eaf3;color:#1c2737}.primary{background:#1259be;color:white}.delete{background:#fff0ef;color:#9b2420}fieldset{min-width:0;margin:0;border:1px solid #d7e0ec;border-radius:10px;padding:16px}legend{font-weight:600;padding:0 6px}.rule{margin:20px 0}.fields{display:grid;grid-template-columns:1fr 1fr;gap:16px}.fields label{font-weight:600;min-width:0}input[type=text],select{font:16px/1.4 -apple-system,BlinkMacSystemFont,sans-serif;width:100%;padding:12px;margin-top:6px;border:1px solid #a7b5c8;border-radius:7px;background:white;color:#1c2737}input[type=text]{font-family:ui-monospace,SFMono-Regular,monospace}.check{display:flex;align-items:center;gap:10px;align-self:end;min-height:48px}.check input{width:20px;height:20px}.rule .actions{margin-bottom:0}button:disabled,fieldset:disabled{opacity:.55}button:disabled{cursor:default}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #568ae3;outline-offset:3px}.reset{margin-top:24px}.preset-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}.preset{min-width:0;margin:0}.preset fieldset{height:100%;display:flex;flex-direction:column}.preset legend{max-width:100%;font-size:16px}.preset .note{font-size:14px}.preset-pair{padding:10px;margin:12px 0;background:#f5f7fa;border-radius:6px}.preset-pair code{display:block;font-size:13px;line-height:1.6}.preset-state{align-self:flex-start;font-size:13px;padding:5px 8px;margin:0 0 12px;background:#e0f4e8;color:#176238;border-radius:6px}.preset button{width:100%;margin-top:auto}@media(max-width:600px){body{padding:0 10px;margin:16px auto}section{padding:14px}fieldset{padding:12px}.fields,.preset-grid{grid-template-columns:1fr}.actions{gap:8px}button{padding:10px 12px}}</style>",
    "<h1>Управление SKU Google One</h1>",
    "<p class=badge>Локальный скрипт активен · " + VERSION + "</p>",
    "<p><strong>Текущий режим: " + modeName(report.configuredMode) + "</strong></p>",
    "<nav class=actions aria-label=\"Действия отчёта\"><form method=get action=\"" + ROOT + "\"><button class=primary type=submit name=format value=txt>📄 Экспорт логов (TXT)</button></form><form method=get action=\"" + ROOT + "\"><button type=submit name=format value=json>Экспорт JSON</button></form><a href=\"" + ROOT + "\">Обновить</a></nav>",
    "<p class=note>Страница сгенерирована локально в Shadowrocket на вашем iPhone; адрес one.google.com используется только как точка входа, все настройки и логи хранятся локально.</p>",
    "<p class=note>Держите включённым только один модуль G1 ACQ: сначала скрипт собирает исходные SKU из ответов, затем подменяет их по активным правилам.</p>",
    actionError ? "<p class=error role=alert>" + escape(actionError) + "</p>" : "",
    noticeText ? "<p class=success role=status>" + escape(noticeText) + "</p>" : "",
    clearMessage ? "<p>" + escape(clearMessage) + "</p>" : "",
    storageAvailable ? "" : "<p>Локальное хранилище пока недоступно — записи ещё не загружены.</p>",
    presetTemplates(), iosCampaignTrapper(), debugLogSection(debugLogs), mappingEditor(),
    "<section><h2>Статистика перехвата</h2>",
    "<p>Версия сборщика: <code>" + escape(report.scan.version || "нет данных") + "</code><br>Режим: " + modeName(report.scan.mode) + "<br>" + scanVersionStatus + "</p>",
    "<p>Текстовых ответов: " + report.scan.scannedResponses + "; нетекстовых: " + report.scan.nonTextResponses +
      "; с SKU: " + report.scan.matchedResponses + "; уникальных SKU: " + report.scan.skus.length + "</p>",
    "<p>Последнее обновление (UTC): " + escape(report.scan.updatedAt || "нет") + "</p>",
    latestScan ? "<p><strong>Последний ответ: " + scanStatuses[latestScan.status] + "</strong><br>Найдено уникальных: " +
      latestScan.candidateCount + ", новых: " + latestScan.addedCount + ", сверх лимита: " + latestScan.omittedCount + ".</p>" : "",
    "<p class=note>Список уникальных SKU дедуплицируется: повторные обнаружения увеличивают счётчик, не дублируя строки.</p>",
    "<h3>Последние 10 ответов</h3>", recentTable(report.scan.recentResponses),
    "<p class=note>Если время и счётчики не растут — проверьте VPN-тумблер Shadowrocket, режим маршрутизации (Конфигурация), HTTPS-расшифровку, доверие сертификату и перезапустите Google One / Google App.</p></section>",
    "<section><h2>Последнее выполнение подмены</h2>",
    "<p>Цель для префикса 2TB: <code>" + escape(report.configuredTarget || "единое правило префикса 2TB не активно") + "</code></p>",
    "<p class=note>Точные правила имеют приоритет над префиксом; итоговую цену и условия всегда проверяйте в системном окне оплаты App Store.</p>",
    "<p>Версия: " + escape(report.test.version || "нет") + "<br>Режим: " + modeName(report.test.mode) + "<br>Статус: " + escape(status) + "; всего замен: " + report.test.hitCount + "; из них 2TB: " + report.test.annualHitCount + "</p>",
    "<p>Префикс 2TB: <code>g1.ios.2tb.</code><br>Записанная цель 2TB: <code>" + escape(report.test.target || "нет") + "</code><br>" + configuredOffers + "<br>Время сохранения конфигурации (UTC): " + escape(report.test.mappingUpdatedAt || "встроенные правила по умолчанию") + "<br>Время выполнения (UTC): " + escape(report.test.updatedAt || "нет") + "</p>",
    "<p class=note>Здесь отображается только работа скрипта; реальная доступность и цена зависят от Apple App Store.</p>",
    table(report.test.matchedFrom, false), "</section>",
    "<section><h2>Собранные кандидаты SKU</h2>",
    "<p>Всего уникальных SKU: " + report.scan.skus.length + ".</p>",
    "<p class=note>SKU извлекаются из исходного ответа сервера до подмены; целевые SKU из правил сюда автоматически не добавляются.</p>",
    report.scan.truncated ? "<p>Достигнут лимит в 300 записей — очистите журнал, чтобы продолжить сбор.</p>" : "",
    table(report.scan.skus, true),
    "<p>Обновлено (UTC): " + escape(report.scan.updatedAt || "нет") + "</p></section>",
    "<form method=get action=\"" + ROOT + "\"><button name=clear value=1>Очистить журнал сбора и логов</button></form>",
    "<p class=note>Очистка удаляет только логи и статистику — ваши правила подмены сохраняются.</p>",
    "<section style=\"text-align:center;border:1px solid #1259be;background:#f0f6ff\"><p style=\"margin:4px 0\"><strong>G1 ACQ Plus (RU Fork · Кирилл Вечкасов)</strong> · <a href=\"https://t.me/pomogay_marketing\" target=\"_blank\" rel=\"noopener\">Telegram «Помогающий Маркетолог»</a> · <a href=\"https://github.com/VKirill/g1-acq-plus\" target=\"_blank\" rel=\"noopener\">GitHub</a></p><p class=note style=\"margin:4px 0;font-size:13px\">На базе <a href=\"https://github.com/Dgkncn/g1-acq-plus\" target=\"_blank\" rel=\"noopener\">Dgkncn/g1-acq-plus</a> и <a href=\"https://github.com/crhywun/g1-acq\" target=\"_blank\" rel=\"noopener\">crhywun/g1-acq</a></p></section></html>"
  ].join("");
  $done({ response: { status: responseStatus, headers: headers, body: html } });
})();






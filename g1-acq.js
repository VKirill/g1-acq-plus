/* Google One & Gemini combined 2TB / Pro 5TB / Ultra 20TB / 30TB mappings for Shadowrocket.
 *
 * Attribution & Credits:
 *   - Based on the open-source project `crhywun/g1-acq` (https://github.com/crhywun/g1-acq) by @crhywun
 *   - v7.11.0 0.05-discount / 1-yuan Pro (`com.google.gemini.2tb.ai.m.3month_ip_99p`) preset contributed by @duwqijlk (PR #8)
 *   - Ultra 20TB/30TB 1-month free trial mapping contributed by @cehomecambodia-lang (PR #3)
 *   - Extended in v9.7 (g1-acq-plus) with:
 *       1) Full `com.google.gemini.*` / `com.google.one.*` / `com.google.GoogleMobile.*` / `g1.*` SKU namespace & custom rule engine
 *       2) Turkey ~70% OFF 30TB replacement SKUs: `com.google.one.30tb.m` (Google One App) & `com.google.GoogleMobile.30tb.m` (Google App)
 *       3) Turkey Legacy Ultra 20TB (`g1.ios.20tb.m`, ₺1,989.99/mo) & 2TB Annual (`g1.ios.2tb.y`, ₺499.99/yr)
 *       4) Dual support & automatic client detection for both Google App (`GSA/` / `/ai?`) and standalone Google One App (`/plans`)
 *   - Russian localization fork: `VKirill/g1-acq-plus` (https://github.com/VKirill/g1-acq-plus), based on `Dgkncn/g1-acq-plus`
 */
"use strict";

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

(function () {
  var VERSION = "g1-acq-v9.7-mappings";
  var SOURCE_PREFIX = "g1.ios.2tb.";
  var TEST_KEY = "g1.pro.annual.test.v1";
  var SCAN_KEY = "g1.sku.scan.v1";
  var DEBUG_KEY = "g1.debug.logs.v1";
  var DEBUG_LIMIT = 25;
  var SCAN_LIMIT = 300;
  var RECENT_LIMIT = 10;
  var MAX_EVENT_COUNT = 9007199254740991;
  var url = typeof $request === "object" && $request ? $request.url : "";

  if (typeof url !== "string" || !/^https:\/\/one\.google\.com\//.test(url) ||
      /^https:\/\/one\.google\.com\/g1-sku-report\/?(?:\?|$)/.test(url)) {
    $done({});
    return;
  }

  function detectIosAppClient(req, reqUrl) {
    var ua = "";
    try {
      if (req && req.headers && typeof req.headers === "object") {
        var keys = Object.keys(req.headers);
        for (var i = 0; i < keys.length; i++) {
          if (keys[i].toLowerCase() === "user-agent") {
            ua = String(req.headers[keys[i]] || "");
            break;
          }
        }
      }
    } catch (e) {}
    if (/\bGSA\/|GoogleMobile/i.test(ua) || /[?&]utm_source=(?:gsa|google[_-]?app)\b/i.test(reqUrl || "")) {
      return "GoogleMobile";
    }
    if (/GoogleOne|com\.google\.one/i.test(ua) || /[?&]utm_source=(?:g1|google[_-]?one)\b/i.test(reqUrl || "")) {
      return "GoogleOne";
    }
    return "";
  }

  var appClient = detectIosAppClient(typeof $request === "object" ? $request : null, url);
  var mappingEngine = createG1MappingConfig(typeof $persistentStore === "undefined" ? null : $persistentStore);
  var mappingConfig = mappingEngine.read();
  var MODE = mappingConfig.mode;
  var configError = mappingConfig.status === "invalid" || mappingConfig.status === "unavailable";
  console.log("[g1-acq] " + VERSION + " mappingStatus=" + mappingConfig.status +
    " mappingRevision=" + mappingConfig.revision + " mode=" + MODE + (appClient ? " client=" + appClient : ""));

  var body = typeof $response === "object" && $response ? $response.body : undefined;
  var foundSkusInThisResp = [];
  try {
    foundSkusInThisResp = collectOriginalSkus(body) || [];
  } catch (error) {
    console.log("[g1-acq] SKU collection unavailable");
  }

  // Only rewrite on /ai? (or /plans /subscribe) so batchexecute RPCs don't overwrite the last mapping execution summary with 0 hits!
  var isTargetEndpoint = /^https:\/\/one\.google\.com\/(?:u\/\d+\/)?(?:ai|plans|subscribe|upsell|about\/plans)(?:[/?#]|$)/.test(url);

  var mappings = Object.create(null);
  var hits = 0;
  var annualHits = 0;
  var out = body;

  if (isTargetEndpoint && typeof body === "string" && !configError) {
    // Use strict token boundary (excluding backslash!) so trailing \" in WIZ_global_data JSON is NEVER swallowed!
    out = body.replace(
      /(^|[^A-Za-z0-9._@%-])((?:g1\.|com\.google\.(?:one|gemini|GoogleMobile)\.)[A-Za-z0-9._-]+)(?=$|[^A-Za-z0-9._-])/g,
      function (match, before, id) {
        var rule = mappingEngine.resolve(id, mappingConfig);
        if (!rule) return match;
        var targetSku = rule.to;
        if (mappingConfig.status === "default" && targetSku === "com.google.one.30tb.m" && appClient === "GoogleMobile") {
          targetSku = "com.google.GoogleMobile.30tb.m";
        }
        var isAnnual = id.indexOf(SOURCE_PREFIX) === 0 && id.length > SOURCE_PREFIX.length;
        if (!mappings[id]) mappings[id] = { id: id, to: targetSku, count: 0, fallback: false };
        mappings[id].count += 1;
        hits += 1;
        if (isAnnual) annualHits += 1;
        return before + targetSku;
      }
    );
  }

  var sources = Object.keys(mappings).sort().map(function (id) {
    return mappings[id];
  });

  // Always save live debug log entry for every one.google.com response
  try {
    saveDebugLog(url, body, isTargetEndpoint, foundSkusInThisResp, sources, hits, mappingConfig);
  } catch (e) {}

  if (!isTargetEndpoint) {
    $done({});
    return;
  }
  var record = {
    schemaVersion: 1,
    version: VERSION,
    mode: MODE,
    updatedAt: new Date().toISOString(),
    mappingRevision: mappingConfig.revision,
    mappingUpdatedAt: mappingConfig.updatedAt,
    mappingStatus: mappingConfig.status,
    sourcePrefix: SOURCE_PREFIX,
    target: mappingConfig.target,
    targetOrigin: mappingConfig.targetOrigin,
    hitCount: hits,
    annualHitCount: annualHits,
    matchedFrom: sources,
    status: configError ? "config-error" : typeof body !== "string" ? "non-text" : hits ? "rewritten" : "no-match"
  };

  try {
    if (typeof $persistentStore !== "undefined" &&
        typeof $persistentStore.write === "function") {
      if (!$persistentStore.write(JSON.stringify(record), TEST_KEY)) {
        console.log("[g1-acq] local record write failed");
      }
    }
  } catch (error) {
    console.log("[g1-acq] local record unavailable");
  }

  console.log("[g1-acq] " + VERSION + " hits=" + hits + " annualHits=" + annualHits + " mode=" + MODE);
  sources.forEach(function (source) {
    console.log("[g1-acq] " + source.id + " -> " + source.to + " x" + source.count);
  });
  $done(hits ? { body: out } : {});

  function collectOriginalSkus(originalBody) {
    var now = new Date().toISOString();
    var saved = {};
    try {
      if (typeof $persistentStore !== "undefined" && typeof $persistentStore.read === "function") {
        saved = JSON.parse($persistentStore.read(SCAN_KEY) || "{}");
      }
    } catch (error) {
      saved = {};
    }
    if (!saved || saved.schemaVersion !== 1) saved = {};

    var byId = Object.create(null);
    var ids = [];
    var validId = /^(?:g1\.|com\.google\.(?:one|gemini|GoogleMobile)\.)[A-Za-z0-9._-]{1,160}$/;
    var oldRows = Array.isArray(saved.skus) ? saved.skus : [];
    oldRows.slice(0, SCAN_LIMIT).forEach(function (row) {
      if (!row || typeof row.id !== "string" || !validId.test(row.id) || byId[row.id]) return;
      var count = Number(row.count);
      byId[row.id] = {
        id: row.id,
        count: isFinite(count) && count > 0 ? Math.floor(count) : 0,
        lastSeen: typeof row.lastSeen === "string" ? row.lastSeen.slice(0, 32) : ""
      };
      ids.push(row.id);
    });

    var isText = typeof originalBody === "string";
    var found = Object.create(null);
    var hitCount = 0;
    var addedCount = 0;
    var omittedCount = 0;
    var truncated = saved.truncated === true;
    if (isText) {
      var text = originalBody.replace(/\\u002e|\\x2e|&#0*46;|&#x0*2e;|&period;/gi, ".");
      var token = /(^|[^A-Za-z0-9._@%-])((?:g1\.|com\.google\.(?:one|gemini|GoogleMobile)\.)[A-Za-z0-9._-]+)(?=$|[^A-Za-z0-9._-])/g;
      var match;
      while ((match = token.exec(text)) !== null) {
        var id = match[2];
        if (!validId.test(id)) continue;
        found[id] = (found[id] || 0) + 1;
        hitCount += 1;
        if (!byId[id]) {
          if (ids.length >= SCAN_LIMIT) {
            truncated = true;
            if (found[id] === 1) omittedCount += 1;
            continue;
          }
          byId[id] = { id: id, count: 0, lastSeen: now };
          ids.push(id);
          addedCount += 1;
        }
        byId[id].count += 1;
        byId[id].lastSeen = now;
      }
    }

    var candidateCount = Object.keys(found).length;
    var bodyType = isText ? "text" : "non-text";
    var status = responseStatus(bodyType, candidateCount, addedCount, omittedCount);
    var recentResponses = [];
    var oldResponses = Array.isArray(saved.recentResponses) ? saved.recentResponses : [];
    oldResponses.slice(-RECENT_LIMIT).forEach(function (row) {
      var event = priorResponse(row);
      if (event) recentResponses.push(event);
    });
    recentResponses.push({
      at: now,
      path: safeRoute(url),
      bodyType: bodyType,
      status: status,
      candidateCount: candidateCount,
      addedCount: addedCount,
      omittedCount: omittedCount
    });

    function priorCount(value) {
      var number = Number(value);
      return isFinite(number) && number > 0 ? Math.floor(number) : 0;
    }
    var state = {
      schemaVersion: 1,
      version: VERSION,
      mode: MODE,
      updatedAt: now,
      scannedResponses: priorCount(saved.scannedResponses) + (isText ? 1 : 0),
      matchedResponses: priorCount(saved.matchedResponses) + (hitCount > 0 ? 1 : 0),
      nonTextResponses: priorCount(saved.nonTextResponses) + (isText ? 0 : 1),
      recentResponses: recentResponses.slice(-RECENT_LIMIT),
      limit: SCAN_LIMIT,
      truncated: truncated,
      skus: ids.sort().map(function (id) { return byId[id]; })
    };
    var stored = false;
    try {
      if (typeof $persistentStore !== "undefined" && typeof $persistentStore.write === "function") {
        stored = $persistentStore.write(JSON.stringify(state), SCAN_KEY);
      }
    } catch (error) {
      stored = false;
    }

    console.log("[g1-acq] " + VERSION + " status=" + status + " addedCount=" + addedCount +
      " candidates=" + candidateCount + " omittedCount=" + omittedCount +
      " occurrences=" + hitCount + " saved=" + (stored ? "yes" : "no") + " mode=" + MODE);
    return Object.keys(found).sort().map(function (k) { return k + " (x" + found[k] + ")"; });
  }

  function saveDebugLog(reqUrl, respBody, isTarget, skusFound, rewSources, rewHits, cfg) {
    if (typeof $persistentStore === "undefined" || typeof $persistentStore.read !== "function") return;
    var logs = [];
    try {
      var parsed = JSON.parse($persistentStore.read(DEBUG_KEY) || "[]");
      if (Array.isArray(parsed)) logs = parsed;
    } catch (e) { logs = []; }
    var statusCode = (typeof $response === "object" && $response && $response.status) ? $response.status : 200;
    var ctype = "";
    try {
      if ($response && $response.headers) {
        var hkeys = Object.keys($response.headers);
        for (var i = 0; i < hkeys.length; i++) {
          if (hkeys[i].toLowerCase() === "content-type") { ctype = String($response.headers[hkeys[i]]); break; }
        }
      }
    } catch (e) {}
    var rpcMatch = /[?&]rpcids=([^&#]+)/.exec(reqUrl);
    var shortUrl = reqUrl.replace(/^https:\/\/one\.google\.com/, "");
    var isJsError = /^\/_\/[^?#]+\/jserror(?:\?|$)/.test(shortUrl);
    if (!isJsError && shortUrl.length > 220) shortUrl = shortUrl.slice(0, 220) + "...";
    var snippet = "";
    var country = "";
    var currency = "";
    if (isJsError) {
      try {
        snippet = "[JSERROR URL] " + decodeURIComponent(shortUrl);
        if ($request && typeof $request.body === "string" && $request.body) {
          snippet += " | [REQ BODY] " + decodeURIComponent($request.body).slice(0, 300);
        }
      } catch (e) {
        snippet = "[JSERROR] " + shortUrl;
      }
    } else if (typeof respBody === "string") {
      var cMatch = /\\?"([A-Z]{2,3})\\?",\[\[\\?"g1\.ios\./.exec(respBody) || /\[\[null,null,\\?"([A-Z]{2,3})\\?"/.exec(respBody);
      if (cMatch) country = cMatch[1];
      var curMatch = /\[\[\\?"g1\.ios\.[^"]+\\?"[^\]]*\],\[\\?"([A-Z]{3})\\?"/.exec(respBody);
      if (curMatch) currency = curMatch[1];
      var skuIdx = respBody.search(/g1\.|com\.google\.(?:one|gemini|GoogleMobile)\./);
      if (skuIdx >= 0) {
        snippet = respBody.slice(Math.max(0, skuIdx - 40), Math.min(respBody.length, skuIdx + 200));
      } else {
        snippet = respBody.slice(0, 180);
      }
      snippet = snippet.replace(/\s+/g, " ");
    }
    logs.push({
      at: new Date().toISOString(),
      method: (typeof $request === "object" && $request && $request.method) ? String($request.method) : "GET",
      status: statusCode,
      url: shortUrl,
      rpcids: rpcMatch ? decodeURIComponent(rpcMatch[1]) : "",
      country: country,
      currency: currency,
      contentType: ctype.slice(0, 60),
      bodyLen: typeof respBody === "string" ? respBody.length : -1,
      isTargetEndpoint: !!isTarget,
      foundSkus: skusFound.slice(0, 20),
      rewritten: rewSources.map(function (s) { return s.id + " -> " + s.to + " (x" + s.count + ")"; }),
      hitCount: rewHits,
      activeRulesCount: (cfg && Array.isArray(cfg.rules)) ? cfg.rules.filter(function (r) { return r.enabled; }).length : 0,
      snippet: snippet
    });
    if (logs.length > DEBUG_LIMIT) logs = logs.slice(-DEBUG_LIMIT);
    $persistentStore.write(JSON.stringify(logs), DEBUG_KEY);
  }

  function safeRoute(requestUrl) {
    var path = requestUrl.replace(/^https:\/\/one\.google\.com/, "").split(/[?#]/)[0];
    path = path.replace(/\/+$/, "") || "/";
    if (path === "/" || path === "/ai" || path === "/plans") return path;
    if (/^\/_\/[^?#]+\/data\/batchexecute$/.test(path)) return "/_/…/data/batchexecute";
    return "[другой путь one.google.com]";
  }

  function responseStatus(bodyType, candidateCount, addedCount, omittedCount) {
    if (bodyType === "non-text") return "non-text";
    if (addedCount > 0) return "new-skus";
    if (omittedCount > 0) return "limit-reached";
    return candidateCount > 0 ? "known-skus" : "no-skus";
  }

  function priorResponse(row) {
    if (!row || typeof row !== "object" || Array.isArray(row)) return null;
    if (typeof row.at !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(row.at) ||
        !isFinite(Date.parse(row.at)) || new Date(row.at).toISOString() !== row.at) return null;
    if (row.path !== "/" && row.path !== "/ai" && row.path !== "/plans" &&
        row.path !== "/_/…/data/batchexecute" && row.path !== "[другой путь one.google.com]" &&
        row.path !== "[其他 one.google.com 路径]") return null;
    if (row.bodyType !== "text" && row.bodyType !== "non-text") return null;

    function counter(value, maximum) {
      if (typeof value !== "number" || !isFinite(value)) return null;
      return Math.max(0, Math.min(maximum, Math.floor(value)));
    }
    var candidateCount = counter(row.candidateCount, MAX_EVENT_COUNT);
    if (candidateCount === null) return null;
    var addedCount = counter(row.addedCount, Math.min(SCAN_LIMIT, candidateCount));
    if (addedCount === null) return null;
    var omittedCount = counter(row.omittedCount, candidateCount - addedCount);
    if (omittedCount === null) return null;
    if (row.bodyType === "non-text" && (candidateCount || addedCount || omittedCount)) return null;
    if (row.status !== responseStatus(row.bodyType, candidateCount, addedCount, omittedCount)) return null;
    return {
      at: row.at,
      path: row.path,
      bodyType: row.bodyType,
      status: row.status,
      candidateCount: candidateCount,
      addedCount: addedCount,
      omittedCount: omittedCount
    };
  }
})();

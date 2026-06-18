# Technische SEO-Fixes – Umsetzungsprotokoll Teil 2 (2026-06-18)

Umgesetzt wurden die Maßnahmen **6–9** des SEO-Audits („Diese Woche / Mittel").
Domain: `https://spartywind.com` (non-www ist die kanonische Hauptversion).

---

## Maßnahme 6 – Canonical serverseitig + Slash-konsistent, Content im View-Source

**Ziel:** Genau ein Canonical pro Seite, einheitliche Slash-Strategie, und
Title/Description/Canonical bereits im serverseitig gerenderten HTML (nicht erst
nach der Hydration).

**Geändert:** `src/app/seo.server.ts`
- Neue gemeinsame Helfer `parsePath()` und `buildUrl(lang, rest)`; daraus erzeugen
  Canonical und hreflang dieselbe URL → keine widersprüchlichen Signale.
- Slash-Strategie: Sprach-Root mit trailing slash (`/de/`, `/en/`), alle Unterseiten
  ohne (`/de/about/angular`).

**Geändert:** `src/app/transloco-loader.server.ts`
- Lädt die Übersetzungen weiterhin **synchron** (`readFileSync`), aber jetzt
  produktionsrobust über mehrere Kandidatenpfade (zuerst
  `<server-bundle>/../browser/assets/i18n`, dann cwd-basierte Pfade). In Produktion
  wird nur der `browser`-Build deployed – der bisherige Pfad `cwd/src/assets/i18n`
  hätte dort gefehlt → Title/Description wären leer im View-Source geblieben.

**Verifiziert (SSR :3500, Werte im initialen HTML / View-Source):**
| URL | HTTP | canonical | title / description |
|---|---|---|---|
| `/de/` | 200 | `https://spartywind.com/de/` | „Spartywind – Moderner Angular UI Starter" / DE-Beschreibung |
| `/en/` | 200 | `https://spartywind.com/en/` | vorhanden |
| `/de/about/angular` | 200 | `https://spartywind.com/de/about/angular` | vorhanden |

---

## Maßnahme 7 – hreflang de / en / x-default

**Geändert:** `src/app/seo.server.ts` – neue Methode `setHreflang(enabled)`:
- Entfernt zuerst alte `link[rel="alternate"][hreflang]`-Tags (kein Duplikat/Stale
  beim Client-Navigieren), erzeugt dann je Sprache einen Alternate plus `x-default`
  (zeigt auf die DE-Variante).
- Wird aus `updateMeta()` aufgerufen und **nur für indexierbare Inhaltsseiten**
  gesetzt (`index !== false`); App-/Auth-/Admin-Seiten erhalten kein hreflang.

**Verifiziert (im SSR-HTML):**
- `/de/` →
  `de=https://spartywind.com/de/ ; en=https://spartywind.com/en/ ; x-default=https://spartywind.com/de/`
- `/de/about/angular` →
  `de=.../de/about/angular ; en=.../en/about/angular ; x-default=.../de/about/angular`
- `/de/login` → **kein** hreflang (korrekt, da `noindex`).

---

## Maßnahme 8 – Nginx: Timeouts / gzip / Cache / Asset-`=404` + Fehlerseite

Die in M2 eingeführten Punkte (gzip, Proxy-Timeouts 5s/30s, `immutable`-Caching mit
`try_files $uri =404` statt Dateinamen-Fallback, `proxy_intercept_errors off`) sind
bereits aktiv. Ergänzt wurde nun:

**Geändert:** `nginx.conf`
- `error_page 502 503 504 /nginx-50x.html;` + interne `location = /nginx-50x.html`
  mit `X-Robots-Tag: noindex` und `Cache-Control: no-store`.
  → Greift **nur**, wenn der Node-SSR-Upstream komplett nicht erreichbar ist
  (bei laufendem Node liefert dieser dank `proxy_intercept_errors off` seine eigene
  500-Seite aus, s. M9).

**Neu:** `public/nginx-50x.html` – statische, noindexierte Wartungs-/Fehlerseite
(wird in den `browser`-Build kopiert und damit unter dem Nginx-`root` ausgeliefert).

---

## Maßnahme 9 – SSR-Error-Middleware + Logging in `server.ts`

**Problem:** `server.ts` hatte keinen Error-Handler. Render-Fehler/Reject führten
zu unkontrollierten Antworten bzw. Prozessabstürzen (→ 502/5xx in GSC).

**Geändert:** `src/server.ts`
- Zentrale Express-Error-Middleware (`(err, req, res, next)`):
  - strukturiertes Logging `[SSR][500] METHOD URL -> stack`,
  - saubere **HTTP 500**-Antwort mit `X-Robots-Tag: noindex`, `Cache-Control: no-store`
    und einer minimalen, `noindex`-markierten HTML-Fehlerseite,
  - respektiert `res.headersSent`.
- `process.on('unhandledRejection')` und `process.on('uncaughtException')` loggen,
  statt den Prozess unkontrolliert zu beenden → weniger 502.

---

## Build- & Laufzeit-Verifikation

- `npm run build` → erfolgreich (Prerender `/de`, `/en`), Lint sauber.
- SSR lokal (`PORT=3500 node dist/spartywind/server/server.mjs`):
  - Canonical + hreflang + robots wie oben tabelliert,
  - `/de/gibtsnicht-xyz` → HTTP 404,
  - Title/Description synchron im initialen HTML vorhanden.

## Offene Punkte (nicht Teil von M6–M9, siehe Haupt-Audit D/H)

- JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`) im SSR-HTML.
- GSC-Revalidierung / Sitemap-Neueinreichung.
- Optionaler Nginx-301 von Unterseiten-Trailing-Slash auf die slash-lose Variante.

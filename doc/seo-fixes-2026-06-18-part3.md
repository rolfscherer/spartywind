# Technische SEO-Fixes – Umsetzungsprotokoll Teil 3 (2026-06-18)

Umgesetzt wurden die Maßnahmen **10–13** des SEO-Audits („Danach / Niedrig-Mittel").
Domain: `https://spartywind.com` (non-www ist die kanonische Hauptversion).

---

## Maßnahme 10 – JSON-LD (`Organization` / `WebSite` / `BreadcrumbList`) im SSR-HTML

**Geändert:** `src/app/seo.server.ts`

- Neue Helfer `setJsonLd(id, data)` schreiben/ersetzen `<script type="application/ld+json">`
  im `<head>`; das Attribut `data-seo` macht jeden Block eindeutig (kein Duplikat
  beim Client-Navigieren, `data === null` entfernt ihn).
- `setGlobalStructuredData()` setzt seitenübergreifend **`Organization`** (Name, URL,
  Logo `/favicon.svg`) und **`WebSite`** (Name, URL, `inLanguage: [de, en]`).
- `setBreadcrumb(enabled)` erzeugt aus dem Pfad eine **`BreadcrumbList`**
  (Home → … → aktuelle Seite). Wird nur für indexierbare Unterseiten gesetzt
  (nicht für Sprach-Root, nicht für noindex-Seiten) und sonst entfernt.
- Aufruf zentral aus `updateMeta()` → alle Seiten, die `SeoService` nutzen, erhalten
  die Daten automatisch im **serverseitig gerenderten** HTML.

**Verifiziert (SSR :3500, im initialen HTML):**
| URL | Organization | WebSite | BreadcrumbList |
|---|---|---|---|
| `/de/` | ✔ | ✔ | – (Sprach-Root, korrekt) |
| `/de/about/angular` | ✔ | ✔ | ✔ Home → About → Angular |
| `/de/ui/accordion` | ✔ | ✔ | – (noindex, korrekt) |

`BreadcrumbList` für `/de/about/angular`:
`Home (/de/) → About (/de/about) → Angular (/de/about/angular)` mit korrekten Positionen.

---

## Maßnahme 11 – `/ui/*`-Demoseiten bewusst `noindex` (dünner Content)

**Problem:** ~56 generische Komponenten-Demoseiten (`/de/ui/*`, `/en/ui/*`) mit
dünnem, austauschbarem Inhalt → „Gecrawlt – zurzeit nicht indexiert", verdünnen Relevanz.

**Geändert:**
- `src/app/seo.server.ts`: zentrale Indexierbarkeits-Entscheidung in `updateMeta()`:
  `indexable = data.index !== false && !isUiDemoPage()`. `isUiDemoPage()` erkennt
  `/:lang/ui/...` anhand des Pfades. Damit sind **alle** UI-Seiten automatisch
  `noindex, follow` – ohne 56 Komponenten einzeln anzufassen. `noindex`-Seiten
  erhalten konsequenterweise auch **kein** hreflang und **keine** BreadcrumbList.
- `public/sitemap.xml`: alle `/ui/*`-Einträge entfernt; ein erklärender Kommentar
  bleibt. Verbleibend: Sprach-Roots, Feature-/Showcase-Seiten, `themes/*`,
  `about/*`, `legal-notice`.

**Verifiziert:** `/de/ui/accordion` → `robots: noindex, follow` (HTTP 200).

---

## Maßnahme 12 – Core Web Vitals: `@defer`, NgOptimizedImage, Bundle, brotli

- **`@defer`:** bereits aktiv (Sidebar, Header, Toaster via `@defer (on idle)`) – belassen.
- **`NgOptimizedImage`:** **nicht anwendbar.** Es gibt keine statischen Raster-Bilder
  im Projekt. Vorhandene Bilder sind ausschließlich:
  - `/favicon.svg` (SVG – wird von `NgOptimizedImage` nicht optimiert), und
  - externe Avatare (`https://github.com/*.png`) über die spartan-ng-Direktive
    `hlmAvatarImage` (dynamische `[src]`, inkompatibel mit `ngSrc`).
  → Kein Handlungsbedarf; sobald eigene Raster-Bilder hinzukommen, `NgOptimizedImage`
  einsetzen.
- **Bundle:** Build erzeugt kleinen Initial-Bundle; alle Feature-/UI-Seiten sind
  lazy-chunked (Routen via `loadComponent`/`loadChildren`). Größte Lazy-Chunks
  (`data-table` ~103 kB, `date-picker` ~99 kB) werden nur bei Bedarf geladen.
- **brotli:** `nginx.conf` um einen `brotli`-Block ergänzt (`brotli on`,
  `brotli_static on`, `brotli_types` analog zu gzip). gzip bleibt als Fallback aktiv.
  > Voraussetzung: Modul `ngx_brotli` muss geladen sein
  > (`load_module .../ngx_http_brotli_*_module.so;`). Fehlt das Modul, den Block
  > auskommentieren, sonst schlägt `nginx -t` fehl. (Kommentar steht in der Datei.)

---

## Maßnahme 13 – Interne Verlinkung erhöhen (Orphan Pages)

**Problem (kritisch):** Die Sidebar (komplette Navigation) wird im Layout
(`app.html`) via `@defer (on idle)` geladen. In Angular SSR rendert `@defer` auf
dem Server nur den `@placeholder` – die **Sidebar-Links sind also NICHT im
SSR-HTML**. Dadurch enthielt das serverseitige HTML praktisch **keine internen
Links** → alle Inhaltsseiten (`/about/*`, Feature-Seiten, `themes`) waren
faktisch Orphan Pages für Googlebot.

**Geändert:**
- Neu: `src/app/components/footer/footer.component.ts` – semantischer `<footer>`
  mit `<a routerLink>`-Links zu allen indexierbaren Inhaltsseiten (Application-,
  Technologies-/`about/*`-, Themes-Gruppe + Sprachwechsel-Link). Verwendet die
  bestehenden `common.sidebar.*`-Transloco-Keys, `OnPush`, `class`-Bindings.
- `src/app/app.ts` + `src/app/app.html`: `FooterComponent` eingebunden – **nicht
  deferred**, direkt im Content-Bereich nach `<router-outlet>`. Damit stehen die
  Links im initialen HTML.
- Bewusst **nicht** verlinkt: `/ui/*` (noindex), `login/profile/settings/admin/*`.

**Verifiziert (SSR :3500):** jede getestete Seite (`/de/`, `/de/about/angular`,
`/de/ui/accordion`) enthält genau **einen `<footer>`** und **6 crawlbare
`/de/about/*`-Links** plus die übrigen Inhaltsseiten-Links im initialen HTML.

---

## Build- & Laufzeit-Verifikation

- `npm run build` → erfolgreich (Prerender `/de`, `/en`), Lint sauber.
- SSR lokal (`PORT=3500 node dist/spartywind/server/server.mjs`):
  - JSON-LD `Organization`/`WebSite` auf allen Seiten, `BreadcrumbList` auf Unterseiten,
  - `/de/ui/*` → `noindex, follow`,
  - Footer mit crawlbaren `<a>`-Links im initialen HTML.

## Offene Punkte (siehe Haupt-Audit F/H)

- GSC: bereinigte Sitemap neu einreichen; betroffene URLs neu validieren.
- Optional: brotli-Modul auf dem Server installieren/aktivieren.
- Optional: eigentliche Inhalts-/Content-Qualität der Feature-Seiten (Audit-Abschnitt 10).

# Installationsanleitung – Spartywind (Linux / Production)

Diese Anleitung beschreibt das Deployment der Angular-SSR-Anwendung **Spartywind**
auf einem Linux-Server (Ubuntu/Debian) mit **Nginx** als Reverse Proxy,
**PM2** als Prozessmanager und **Let's Encrypt/Certbot** für HTTPS.

Die Anwendung besteht aus **zwei** Node-Prozessen:

| Prozess            | Quelle                              | Port (lokal) | Nginx-Route   |
|--------------------|-------------------------------------|--------------|---------------|
| Angular SSR        | `dist/spartywind/server/server.mjs` | `3500`       | `location /`  |
| REST-API (`server/`) | `server/dist/index.js`            | `3501`       | `location /api/` |

Kanonische Domain: **`https://spartywind.com`** (non-www). `www` und `http` werden
per 301 auf diese Domain weitergeleitet.

---

## 0. Voraussetzungen

- Linux-Server (Ubuntu 22.04+/Debian 12+) mit Root-/sudo-Zugriff
- Auf die Domain (`spartywind.com` **und** `www.spartywind.com`) zeigende A/AAAA-DNS-Einträge
- Geöffnete Ports **80** und **443** (Firewall)
- **Node.js 20 LTS oder neuer** (Angular 21 erfordert mind. Node 20)
- **npm 11+** (siehe `packageManager` in `package.json`)

---

## 1. System vorbereiten

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl nginx
```

### Node.js 20 LTS installieren (NodeSource)

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v        # erwartet: v20.x oder höher
npm -v
```

### PM2 global installieren

```bash
sudo npm install -g pm2
```

---

## 2. Quellcode holen

```bash
sudo mkdir -p /opt/spartywind
sudo chown "$USER":"$USER" /opt/spartywind
cd /opt/spartywind
git clone <DEIN_REPO_URL> .
# oder: vorhandenes Build-Artefakt per scp/rsync hochladen
```

> Hinweis: Build wird im Folgenden auf dem Server ausgeführt. Alternativ kann
> der Build in CI erfolgen und nur `dist/` + `server/dist/` deployt werden.

---

## 3. Frontend (Angular SSR) bauen

```bash
cd /opt/spartywind
npm ci                 # exakte Abhängigkeiten aus package-lock.json
npm run build          # erzeugt dist/spartywind/{browser,server}
```

Ergebnis nach dem Build:

- `dist/spartywind/browser/` – statische Assets (inkl. `robots.txt`, `sitemap.xml`)
- `dist/spartywind/server/server.mjs` – SSR-Node-Server
- prerendered Routen `/de`, `/en`

---

## 4. Backend (REST-API) bauen

```bash
cd /root/dev/spartywind/server
npm ci
npm audit fix
npm run build          # tsc -> server/dist/index.js
```

### `.env` für die API setzen (WICHTIG)

Die Datei `server/.env` enthält JWT-Secrets. Die im Repo enthaltenen Werte sind
**nur Platzhalter** und MÜSSEN für Production durch echte, sichere Secrets ersetzt
werden:

```bash
cd /opt/spartywind/server
nano .env
```

```dotenv
# PORT wird in Production durch PM2 (ecosystem.config.cjs -> 3501) überschrieben.
PORT=3501
ACCESS_TOKEN_SECRET=<langes-zufaelliges-secret>
REFRESH_TOKEN_SECRET=<anderes-langes-zufaelliges-secret>
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
```

Sichere Secrets z. B. erzeugen mit:

```bash
openssl rand -hex 48
```

> `.env` niemals mit echten Secrets ins Git committen.

---

## 5. Statische Dateien an den Nginx-Root kopieren

Nginx erwartet den Browser-Build unter `/var/www/html/spartywind.com/browser`
(siehe `nginx.conf` → `root`). Robots/Sitemap werden ebenfalls von dort ausgeliefert.

```bash
sudo mkdir -p /var/www/html/spartywind.com
sudo rsync -a --delete /root/dev/spartywind/dist/spartywind/browser/ \
  /var/www/html/spartywind.com/browser/
sudo chown -R www-data:www-data /var/www/html/spartywind.com
```

---

## 6. Node-Prozesse mit PM2 starten

Die mitgelieferte `ecosystem.config.cjs` startet SSR (`:3500`) und API (`:3501`)
mit den korrekten Ports passend zur Nginx-Konfiguration.

```bash
cd /root/dev/spartywind
pm2 start ecosystem.config.cjs
pm2 status                       # beide Apps "online"?
pm2 logs spartywind-ssr --lines 50
```

### PM2 beim Booten automatisch starten

```bash
pm2 save
pm2 startup systemd              # gibt einen sudo-Befehl aus -> ausführen
```

Schnelltest, dass SSR direkt antwortet (vor Nginx):

```bash
curl -I http://127.0.0.1:3500/de/
curl -I http://127.0.0.1:3500/de/gibtsnicht-xyz   # erwartet: HTTP/1.1 404
```

---

## 7. Nginx konfigurieren

Die fertige Konfiguration liegt im Repo unter `nginx.conf`. Diese als
Site einbinden:

```bash
sudo cp /opt/spartywind/nginx.conf /etc/nginx/sites-available/spartywind.com
sudo ln -sf /etc/nginx/sites-available/spartywind.com \
  /etc/nginx/sites-enabled/spartywind.com
sudo rm -f /etc/nginx/sites-enabled/default   # Default-Site entfernen
```

### brotli (optional)

`nginx.conf` enthält einen `brotli`-Block. Dieser funktioniert nur, wenn das
Modul `ngx_brotli` geladen ist. Falls nicht installiert:

- entweder `ngx_brotli` installieren, **oder**
- den `brotli`-Block in `nginx.conf` auskommentieren (gzip ist als Fallback aktiv),
  sonst schlägt `nginx -t` fehl.

### Konfiguration testen

```bash
sudo nginx -t
```

> `nginx -t` schlägt zunächst fehl, wenn noch keine SSL-Zertifikate existieren
> (Pfade `/etc/letsencrypt/live/spartywind.com/...`). Diese werden in Schritt 8
> erzeugt. Bei Bedarf zuerst nur den Port-80-Block aktiv lassen, Certbot laufen
> lassen und danach die volle Config aktivieren.

---

## 8. HTTPS mit Let's Encrypt / Certbot

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d spartywind.com -d www.spartywind.com
```

Certbot legt die Zertifikate unter
`/etc/letsencrypt/live/spartywind.com/{fullchain,privkey}.pem` ab – exakt die
Pfade, die `nginx.conf` erwartet. Automatische Erneuerung prüfen:

```bash
sudo systemctl status certbot.timer
sudo certbot renew --dry-run
```

Abschließend neu laden:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

---

## 9. Deployment verifizieren (curl)

```bash
# www -> non-www (genau 1 Hop, 301)
curl -I https://www.spartywind.com/
# http -> https
curl -I http://spartywind.com/
# Startseite / Sprache
curl -I https://spartywind.com/de/
# Soft-404-Test (MUSS 404 sein)
curl -I https://spartywind.com/de/gibtsnicht-xyz
# SSR-HTML enthält Title/Description/Canonical/robots?
curl -s https://spartywind.com/de/ | grep -Ei "<title>|name=.description|rel=.canonical|name=.robots|hreflang"
# noindex auf App-Seiten
curl -s https://spartywind.com/de/login | grep -i "robots"
# robots.txt & sitemap.xml
curl -I https://spartywind.com/robots.txt
curl -s https://spartywind.com/sitemap.xml | head -n 20
```

Erwartete Ergebnisse: `www`/`http` → genau ein `301`; Inhaltsseiten `200` mit
Canonical/hreflang/`index, follow`; nicht existierende URLs `404`; `/de/login`
mit `noindex, follow`.

---

## 10. Updates / Re-Deploy

```bash
cd /opt/spartywind
git pull
npm ci && npm run build
cd server && npm ci && npm run build && cd ..
sudo rsync -a --delete dist/spartywind/browser/ /var/www/html/spartywind.com/browser/
sudo chown -R www-data:www-data /var/www/html/spartywind.com
pm2 reload ecosystem.config.cjs        # 0-Downtime-Reload der Node-Prozesse
sudo systemctl reload nginx
```

---

## 11. Fehlersuche

| Symptom                         | Ursache / Prüfung                                                        |
|---------------------------------|--------------------------------------------------------------------------|
| `502 Bad Gateway`               | SSR/API-Prozess down oder falscher Port → `pm2 status`, `pm2 logs`       |
| SSR läuft auf `:4000`           | `PORT` nicht gesetzt → über `ecosystem.config.cjs` starten (`PORT=3500`) |
| `nginx -t` schlägt fehl         | fehlende Zertifikate (Schritt 8) oder fehlendes `ngx_brotli`-Modul       |
| Seiten ohne Inhalt / leeres HTML| SSR-Prozess prüfen; Nginx darf keinen `index.csr.html`-Fallback nutzen   |
| `404`/`5xx` häufen sich         | `sudo tail -n 100 /var/log/nginx/error.log`, `pm2 logs`                  |
| Build: `An error occurred while extracting routes` / `this.manifest.allowedHosts is not iterable` | Versions-Drift der `@angular/*`-Pakete (z. B. `@angular/ssr` 21.2.x, aber `@angular/build` 21.1.x). **Lösung:** `npm ci` statt `npm install` verwenden (hält das Lockfile, alle Pakete auf `21.1.4`). Falls schon gedriftet: `rm -rf node_modules package-lock.json && npm install` mit den exakt gepinnten Versionen aus `package.json`, danach `npm run build`. |

Wichtige Logs:

```bash
pm2 logs                                  # Node SSR + API
sudo tail -n 100 /var/log/nginx/error.log
sudo tail -n 100 /var/log/nginx/access.log
```

---

## 12. Nach dem Go-Live (Google Search Console)

- bereinigte **Sitemap neu einreichen** (`https://spartywind.com/sitemap.xml`)
- Fehler neu validieren: *Seite mit Weiterleitung*, *Serverfehler 5xx*, *Soft 404*
- `/de/`, `/en/` und eine `/about/*`-Seite per „URL-Prüfung → Live testen“ prüfen
  (gerendertes HTML muss Title/Description/Canonical enthalten)

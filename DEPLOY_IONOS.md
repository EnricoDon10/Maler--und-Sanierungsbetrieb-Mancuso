# Deployment auf IONOS

> **Vor dem ersten Produktivdeployment festlegen:** Das Remote-Zielverzeichnis
> ist unten durchgängig als `{{REMOTE_MALERBETRIEB_DIRECTORY}}` markiert. Es
> wurde für dieses Projekt noch nicht geprüft/festgelegt und darf nicht
> geraten werden — bitte einmalig mit dem Betreiber/IONOS-Webspace abgleichen
> (z. B. `Websites/malerbetrieb-mancuso`) und danach konsequent verwenden.
>
> **Kein Passwort speichern** — weder in dieser Datei noch im Projekt oder in
> Git. Das SFTP-/SSH-Passwort wird ausschließlich interaktiv eingegeben.

## Phase 1 — lokal testen

```powershell
Set-Location 'C:\Users\enric\dev\GitHub\Malerbetrieb Mancuso'

npm run lint
npm run typecheck
npm run test:e2e
npm run build
```

Erst wenn alle vier Befehle fehlerfrei durchlaufen, weitermachen.

```powershell
Set-Location 'C:\Users\enric\dev\GitHub\Malerbetrieb Mancuso\out'
```

Der geprüfte Übergabestand wird zusätzlich unter `export/out/` abgelegt.
Für den Upload ist ausschließlich dieser statische Inhalt vorgesehen; kein
Node-Server, keine Datenbank und kein `.env`-File werden benötigt.

Vor dem Upload prüfen, dass `out` existiert und `index.html` den aktuellen
Build enthält (Zeitstempel kontrollieren).

## Phase 2 — SFTP-Upload

Bekannte IONOS-Verbindung aus dem bestehenden Deployment-Verfahren:

```powershell
sftp -P 22 su8995@access-5021047713.webspace-host.com
```

Passwort eingeben (keine Zeichen werden angezeigt). Nach erfolgreicher
Anmeldung erscheint `sftp>`.

Remote-Zielverzeichnis öffnen und kontrollieren:

```text
cd {{REMOTE_MALERBETRIEB_DIRECTORY}}
pwd
```

Lokalen Exportordner setzen und kontrollieren:

```text
lcd "C:/Users/enric/dev/GitHub/Malerbetrieb Mancuso/out"
lpwd
```

Upload starten und abwarten, bis alle Übertragungen abgeschlossen sind:

```text
put -r *
ls -la
bye
```

Erwartete Dateien/Ordner nach dem Upload u. a.:

```text
index.html
404.html
_next
favicon.svg
robots.txt
sitemap.xml
impressum/
datenschutz/
```

## Phase 3 — Webserverberechtigungen setzen

```powershell
ssh -p 22 su8995@access-5021047713.webspace-host.com
```

Auf dem Server:

```bash
cd ~/{{REMOTE_MALERBETRIEB_DIRECTORY}}

find . -type d -exec chmod 755 {} \;
find . -type f -exec chmod 644 {} \;
```

Kontrolle:

```bash
ls -ld _next _next/static
find _next/static -maxdepth 2 -name "*.css" -exec ls -l {} \;
```

Verzeichnisse sollten `drwxr-xr-x`, Dateien `-rw-r--r--` zeigen. Danach:

```bash
exit
```

## Phase 4 — kontrollieren

Website in einem privaten Browserfenster öffnen (oder `Strg + F5`) und prüfen:

- Startseite lädt vollständig, inkl. Fonts, Bildplatzhalter und Motion.
- Mobile Navigation öffnet/schließt korrekt, Escape funktioniert.
- Header-CTA, Hero-CTA und Kontaktformular sind erreichbar.
- Telefonlink (`tel:`) funktioniert, sobald echte Nummer in `site.ts` gesetzt ist.
- Google Maps bleibt ohne Consent blockiert und wird erst nach „Externe Medien"
  geladen; `Cookie-Einstellungen` im Footer bleibt erreichbar.
- Das Kontaktformular behauptet ohne konfigurierten Transport keinen Versand.
- `/impressum/` und `/datenschutz/` laden direkt per URL (kein 404 durch
  Static Export) und auch nach Browser-Refresh.
- Keine fehlenden `_next`-Assets, keine Console-Errors.
- Kein horizontaler Overflow auf Mobile/Desktop.

## Kurzfassung zum Kopieren

```powershell
Set-Location 'C:\Users\enric\dev\GitHub\Malerbetrieb Mancuso'
npm run lint
npm run typecheck
npm run test:e2e
npm run build
Set-Location 'C:\Users\enric\dev\GitHub\Malerbetrieb Mancuso\out'
sftp -P 22 su8995@access-5021047713.webspace-host.com
```

Innerhalb von SFTP:

```text
cd {{REMOTE_MALERBETRIEB_DIRECTORY}}
lcd "C:/Users/enric/dev/GitHub/Malerbetrieb Mancuso/out"
put -r *
ls -la
bye
```

Berechtigungen:

```powershell
ssh -p 22 su8995@access-5021047713.webspace-host.com
```

```bash
cd ~/{{REMOTE_MALERBETRIEB_DIRECTORY}}
find . -type d -exec chmod 755 {} \;
find . -type f -exec chmod 644 {} \;
exit
```

Ein Update nur veröffentlichen, wenn `npm run lint`, `npm run typecheck`,
`npm run test:e2e` und `npm run build` erfolgreich durchgelaufen sind.

## Sicherheitshinweise

- SFTP-/SSH-Passwort niemals in diesem Repository speichern.
- Vor jedem Upload prüfen, dass `{{REMOTE_MALERBETRIEB_DIRECTORY}}` korrekt
  aufgelöst ist — kein Upload in ein geratenes oder falsches Verzeichnis.
- Windows-Sicherheitswarnungen bei blockierten Dateien nicht pauschal umgehen.

# Mancuso – IONOS Release Manifest

Dieser Ordner ist der geprüfte Übergabepunkt für den statischen IONOS-Upload.

Letzter geprüfter Export: 18.08.2026 · 49 Dateien · 2,814,830 Bytes.

- `out/` enthält den zuletzt mit `next build` erzeugten Static Export.
- Uploadziel ist der Inhalt von `out/` in das zuvor verifizierte IONOS-
  Webspace-Verzeichnis.
- Es werden keine Server-Runtime, Datenbank, Secrets oder Build-Tools benötigt.
- `public/.htaccess` wird durch den Export mitgeführt und muss auf dem
  Apache-Webspace aktiv sein.

Vor Veröffentlichung müssen die offenen Betreiberangaben in
`docs/MISSING_INFORMATION.md` und der Status in
`docs/FINAL_LAUNCH_REPORT.md` abgearbeitet werden.

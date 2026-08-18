# IONOS Deployment – statischer Export

1. `npm run lint`, `npm run typecheck`, `npm run build` und `npm run test:e2e`
   erfolgreich ausführen.
2. Den Inhalt von `export/out/` per SFTP in das verifizierte IONOS-
   Zielverzeichnis hochladen.
3. Keine Zugangsdaten im Repository speichern. Das Remote-Verzeichnis nicht
   aus Platzhaltern erraten.
4. HTTPS, direkte Unterseiten-Aufrufe, `.htaccess`, Consent-Flow, Map-Block,
   Formularstatus und Browserkonsole auf der Produktionsdomain prüfen.

Die ausführliche, interaktive Upload-Anleitung steht in
[`DEPLOY_IONOS.md`](../DEPLOY_IONOS.md).

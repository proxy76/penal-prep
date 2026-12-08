# Penal PG1 – antrenament

Aplicație web statică (fără backend) pentru pregătirea examenului **Drept penal. Partea generală I**.
Interfața e gândită pentru telefon. Progresul se salvează doar local, în `localStorage`.

## Ce conține

- **Teste pe capitole.** Sunt 7 capitole: principii și izvoare, aplicarea legii în timp, aplicarea legii în spațiu, infracțiunea, cauzele justificative și de neimputabilitate, pedepsele, măsurile de siguranță.
  - Răspunsul corect vine din cheia caietului de seminar sau din baremul oficial.
  - Explicațiile sunt **citate textual** din manual, cu numărul paginii.
- **Simulare de examen** în formatul modelelor:
  - 6 grile, câte una din fiecare zonă a materiei;
  - 2 subiecte teoretice;
  - o speță;
  - total 10 puncte.
- **Modele oficiale:** sept. 2024, ian. 2025, sept. 2025 și sept. 2026.
- **Corectare ca în barem.**
  - O grilă valorează 0,5 p și se punctează doar dacă alegi exact variantele corecte.
  - La teorie și spețe îți bifezi singur elementele din baremul oficial.

Materialele sursă (PDF-urile) **nu** fac parte din repo. `.gitignore` le exclude.

## Structură

```
public/            aplicația (se servește ca atare)
  index.html
  css/style.css
  js/core.js       registrul global PP
  js/app.js        SPA cu rutare pe hash
  data/            capitole, grile (q-*.js), subiecte și spețe (exams.js)
deploy/            config nginx + cloudflared + script de deploy
```

## Rulare locală

```bash
cd public && python3 -m http.server 8765
# http://localhost:8765
```

## Deploy (Ubuntu VM + Cloudflare Tunnel) pe pen.razvanradulescu.ro

1. Clonează repo-ul pe VM și instalează serverul web:
   ```bash
   git clone <repo> ~/penal-prep
   sudo apt install -y nginx rsync
   ```
2. Configurează nginx să asculte doar local, pe portul 8088:
   ```bash
   sudo cp ~/penal-prep/deploy/nginx-pen.conf /etc/nginx/sites-available/pen
   sudo ln -s /etc/nginx/sites-available/pen /etc/nginx/sites-enabled/pen
   sudo nginx -t && sudo systemctl reload nginx
   ```
3. Publică fișierele cu `~/penal-prep/deploy/deploy.sh`. Scriptul copiază `public/` în `/var/www/pen`.
4. Configurează Cloudflare Tunnel:
   - Adaugă regula din `deploy/cloudflared-config.yml` în `/etc/cloudflared/config.yml`.
   - Creează înregistrarea DNS și repornește serviciul:
   ```bash
   cloudflared tunnel route dns <TUNNEL_NAME> pen.razvanradulescu.ro
   sudo systemctl restart cloudflared
   ```
5. La fiecare actualizare rulează din nou `deploy/deploy.sh`.

Alternativ, poți sări peste nginx. În acest caz, setează în cloudflared `service: http://127.0.0.1:8088` și pornește un server static oarecare pe acel port, de exemplu `python3 -m http.server 8088 --bind 127.0.0.1 -d /var/www/pen` ca serviciu systemd.

# Deployment guide — Digimark Technologies

Next.js 16 (App Router) + Node 20+. Two supported targets.

---

## A. Hostinger VPS (recommended for this app)

Requirements: Ubuntu 22.04/24.04, root or sudo SSH, a domain pointed at the server IP.

```bash
# 1. Server basics
apt update && apt upgrade -y
apt install -y nginx git curl
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
npm i -g pm2

# 2. Clone the repo
mkdir -p /var/www && cd /var/www
git clone <REPO_URL> digimark
cd digimark

# 3. Build
npm ci
npm run build

# 4. Run with PM2
pm2 start "npm run start -- -p 3000" --name digimark
pm2 save && pm2 startup
```

Nginx site (`/etc/nginx/sites-available/digimark`):

```nginx
server {
  listen 80;
  server_name yourdomain.com www.yourdomain.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_cache_bypass $http_upgrade;
  }
}
```

```bash
ln -s /etc/nginx/sites-available/digimark /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
apt install -y certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Updates: `cd /var/www/digimark && git pull && npm ci && npm run build && pm2 restart digimark`.

Environment variables (optional, for lead notifications):

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=info@digimarktechnologies.com
CONTACT_FROM_EMAIL=Digimark Website <website@yourdomain.com>
CONTACT_WEBHOOK_URL=...
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

Add them in `/var/www/digimark/.env.production` before `npm run build`.

---

## B. Hostinger shared / Cloud hosting (Node.js app)

Shared plans need **Node.js support enabled in hPanel** (Website → Advanced → Node.js).
If the plan has no Node.js selector, use the VPS route above — Next.js cannot run on PHP-only hosting.

1. hPanel → **Node.js** → create application:
   - Application root: `domains/yourdomain.com/public_html` (or a subfolder)
   - Application URL: your domain
   - Application startup file: `node_modules/next/dist/bin/next` (or use a custom `server.js`)
   - Node version: 20+
2. Upload the project (Git or File Manager / SFTP).
3. In hPanel terminal or SSH: `npm ci && npm run build`.
4. Set the start command to `next start -p $PORT` using the port hPanel assigns.

> `next.config.ts` already sets `output` defaults; add `output: "standalone"` only if your host runs a custom `server.js`.

---

## C. Vercel (current preview)

The repository deploys as-is: import the repo in Vercel, framework preset **Next.js**, add the env vars above, attach the domain in **Settings → Domains**.

---

## Post-deploy checklist

- [ ] Domain resolves (A record / nameservers)
- [ ] SSL active (https)
- [ ] `/sitemap.xml`, `/robots.txt`, `/llms.txt` reachable
- [ ] Contact form + chat lead POST returns `{"ok":true}`
- [ ] Set `RESEND_API_KEY` / `CONTACT_TO_EMAIL` so enquiries reach the inbox
- [ ] Remove `noindex` (`src/lib/preview.ts`) only when launch is approved

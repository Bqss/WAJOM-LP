# Deploy Wajom Landing + Blog (VPS + Caddy)

Panduan deploy ke VPS produksi yang memakai **Caddy** dan folder project di `/home/admin/WAJOM-LP` (sesuaikan kalau nama foldernya lain).

## Arsitektur

| Bagian | Jenis | Proses | Port | Domain |
|---|---|---|---|---|
| `apps/landing` | Astro SSR (Node standalone) | PM2 `wajom-landing` (`dist/server/entry.mjs`) | `3001` (default, cukup bind lokal) | `wajom.co` |
| `apps/blog` | Astro static | Caddy langsung dari `apps/blog/dist` | tidak ada | `blog.wajom.co` |
| Portal `wajom` | Repo terpisah | PM2 / proses portal | `6544` (cek env portal) | `portal.wajom.co` |

- Landing dan blog dibangun sekaligus oleh workflow deploy.
- Blog **tidak punya port** karena hasil build-nya statis (`apps/blog/dist`); Caddy menyajikan filenya.
- HTTPS otomatis diurus Caddy (selama DNS sudah mengarah ke VPS dan port 80/443 terbuka).

## 1. Persiapan server (sekali saja)

Butuh: Node 22 (v22.23.2 ke atas; engine strict dimatikan di `.npmrc`), pnpm `10.34.9`, PM2, Caddy, git.

```bash
node -v

# pnpm tanpa install global
npx --yes pnpm@10.34.9 --version

# PM2 dan Caddy (Ubuntu/Debian)
sudo npm install -g pm2
sudo apt install -y caddy git
```

Clone repo ke folder user `admin`:

```bash
cd /home/admin
git clone https://github.com/Bqss/WAJOM-LP.git WAJOM-LP
cd /home/admin/WAJOM-LP
```

> **Penting sebelum deploy pertama:** saat panduan ini dibuat, `apps/` di repo lokal masih belum di-commit (`git status` menunjukkan `?? apps/`) dan `src/` lama sudah dihapus. Commit dan push dulu semua perubahan ke branch `master`, karena workflow server menjalankan `git pull origin master`.
> Cek di server: `git ls-files apps | wc -l` harus lebih dari 0.

## 2. Environment

File `.env` tidak masuk git. Buat di server dari contoh:

```bash
cd /home/admin/WAJOM-LP
cp apps/landing/.env.example apps/landing/.env
cp apps/blog/.env.example apps/blog/.env
nano apps/landing/.env
nano apps/blog/.env
```

### `apps/landing/.env`

```env
PUBLIC_API_BASE_URL=https://portal.wajom.co
PORT=3001
HOST=127.0.0.1
ORIGIN=https://wajom.co
GTM_ID=<GTM_ID>
META_PIXEL_ID=<META_PIXEL_ID>
META_CAPI_ENABLED=true
META_CAPI_ACCESS_TOKEN=<token Meta CAPI>
META_CAPI_TEST_EVENT_CODE=
```

Catatan:
- Karena Caddy ada di server yang sama, `HOST=127.0.0.1` lebih aman — port 3001 tidak terbuka ke publik. Kalau perlu diakses dari luar, baru pakai `0.0.0.0` dan batasi firewall.
- `ecosystem.config.cjs` membaca file ini saat PM2 start (Astro standalone tidak membaca `.env` otomatis saat runtime).
- Kalau `apps/landing/.env` tidak ada saat deploy GitHub Actions, workflow akan menyalin dari `.env` root lama (kompatibilitas). Lebih baik pakai `apps/landing/.env` langsung.

### `apps/blog/.env`

```env
PUBLIC_SITE_URL=https://blog.wajom.co
PUBLIC_LANDING_URL=https://wajom.co
PUBLIC_PORTAL_URL=https://portal.wajom.co
```

## 3. Build dan jalankan landing

```bash
cd /home/admin/WAJOM-LP
npx --yes pnpm@10.34.9 install --frozen-lockfile
npx --yes pnpm@10.34.9 --filter @wajom/landing build
npx --yes pnpm@10.34.9 --filter @wajom/blog build
```

Jalankan landing lewat PM2:

```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup   # jalankan perintah sudo yang ditampilkan
pm2 status
```

Cek landing lokal di server:

```bash
curl -I http://127.0.0.1:3001
```

## 4. Caddy

Edit `/etc/caddy/Caddyfile`:

```caddy
wajom.co, www.wajom.co {
	encode zstd gzip
	reverse_proxy 127.0.0.1:3001
}

blog.wajom.co {
	encode zstd gzip
	root * /home/admin/WAJOM-LP/apps/blog/dist
	try_files {path} {path}/ {path}.html {path}/index.html =404
	file_server
}
```

Caddy otomatis menerbitkan dan memperpanjang sertifikat HTTPS untuk kedua domain. Pastikan DNS `wajom.co`, `www.wajom.co`, dan `blog.wajom.co` sudah mengarah ke IP VPS, lalu:

```bash
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
sudo systemctl status caddy --no-pager
```

Firewall: cukup buka 80 dan 443. Port 3001 tidak perlu dibuka.

### Izin folder untuk user `caddy`

Caddy berjalan sebagai user `caddy`, jadi dia harus bisa membaca `/home/admin/WAJOM-LP/apps/blog/dist` dan melewati folder induknya. Tes:

```bash
sudo -u caddy test -r /home/admin/WAJOM-LP/apps/blog/dist/index.html && echo "OK bisa dibaca Caddy"
```

Kalau gagal:

```bash
# Opsi 1: beri izin travesal pada folder home dan isi repo
sudo chmod o+x /home/admin /home/admin/WAJOM-LP /home/admin/WAJOM-LP/apps /home/admin/WAJOM-LP/apps/blog
sudo chmod -R o+rX /home/admin/WAJOM-LP/apps/blog/dist

# Opsi 2: ACL (lebih rapi)
sudo setfacl -m u:caddy:x /home/admin
sudo setfacl -R -m u:caddy:rX /home/admin/WAJOM-LP/apps/blog/dist
```

Kalau folder project berada di luar `/home/admin`, sesuaikan path di Caddyfile dan perintah izin di atas.

## 5. Deploy berikutnya

### Otomatis (GitHub Actions)

Workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) jalan setiap push ke `master`:

- `git pull origin master`
- copy `.env` root ke `apps/landing/.env` hanya jika belum ada
- `pnpm install --frozen-lockfile`
- build landing dan blog
- `pm2 delete` + `pm2 start ecosystem.config.cjs` (nama app dari `PM2_APP_NAME`, default `wajom-landing`)
- `pm2 save`

Secret yang harus ada di repo GitHub (**Settings → Secrets and variables → Actions**):

| Secret | Isi |
|---|---|
| `VPS_HOST` | IP/host VPS |
| `VPS_USER` | `admin` |
| `VPS_PORT` | port SSH |
| `VPS_SSH_KEY` | private key SSH |
| `APP_DIR` | `/home/admin/WAJOM-LP` |
| `PM2_APP_NAME` | `wajom-landing` |

Blog ikut ter-update otomatis karena hasil build-nya ada di folder yang sama dengan `root` Caddy.

### Manual di server

```bash
cd /home/admin/WAJOM-LP
git pull origin master
npx --yes pnpm@10.34.9 install --frozen-lockfile
npx --yes pnpm@10.34.9 --filter @wajom/landing build
npx --yes pnpm@10.34.9 --filter @wajom/blog build
pm2 delete "${PM2_APP_NAME:-wajom-landing}" || true
pm2 start ecosystem.config.cjs
pm2 save
```

> Setelah mengubah `.env`, wajib `pm2 delete` lalu `pm2 start ecosystem.config.cjs`. `pm2 restart` biasa tidak membaca ulang env dari `ecosystem.config.cjs`.

## 6. Cek setelah deploy

```bash
pm2 status
pm2 logs wajom-landing --lines 50
sudo caddy validate --config /etc/caddy/Caddyfile
curl -I https://wajom.co
curl -I https://wajom.co/course
curl -I https://wajom.co/checkout
curl -I https://blog.wajom.co
curl -I https://blog.wajom.co/sitemap-index.xml
curl -I https://blog.wajom.co/rss.xml
```

Yang dicek manual di browser:
- `https://wajom.co` tampil normal di desktop dan HP.
- `https://wajom.co/course` dan `https://wajom.co/checkout` sesuai saklar `registrationOpen` di `apps/landing/src/lib/data/course.ts` (sekarang `false` = pendaftaran ditutup).
- `https://blog.wajom.co` menampilkan 17 artikel, gambar cover, halaman artikel, kategori, dan pencarian.
- Reveal GSAP, autoplay section, dan menu berjalan.
- Tidak ada error di console browser.

## 7. Portal `wajom` (repo terpisah)

Landing membutuhkan API di `https://portal.wajom.co`. Setelah perubahan terakhir, portal juga harus di-deploy/restart:

- `GET /api/v1/class-participant/:id` hanya mengirim `whatsapp_group_url` jika status peserta `Paid`.
- `POST /api/v1/class-register` tidak lagi mengirim link grup sebelum bayar.
- Pastikan env produksi portal:
  - `WHATSAPP_GROUP_URL` = link grup WhatsApp peserta yang benar (sekarang hanya dari sini sumbernya).
  - `APP_URL` / `LANDING_PAGE_BASE_URL` mengarah ke domain produksi.
  - Kredensial CHIP, database, dan Resend sesuai produksi.
- Webhook CHIP: `https://portal.wajom.co/api/chip/class-callback`.

## 8. Kalau kelas mau dibuka lagi

1. Update tanggal, jam, harga (dan nama jika perlu) di `apps/landing/src/lib/data/course.ts`.
2. Update course yang sesuai di `wajom/app/constants/courses.ts` (repo portal).
3. Set `registrationOpen: true` di `apps/landing/src/lib/data/course.ts`.
4. Deploy landing + portal.
5. Lakukan satu pembelian percobaan sungguhan lewat CHIP dan cek:
   - peserta masuk halaman `/checkout/result` status sukses,
   - token masuk dan e-mel terkirim,
   - link grup hanya muncul setelah `Paid`.

## Troubleshooting

| Gejala | Cek |
|---|---|
| `wajom.co` 502 | `pm2 status`, `pm2 logs wajom-landing`, `curl -I http://127.0.0.1:3001`; pastikan `PORT` di env/ecosystem sama dengan `reverse_proxy` Caddy dan `HOST=127.0.0.1` (atau `0.0.0.0`). |
| `blog.wajom.co` 502 | Caddy masih `reverse_proxy` ke port. Ganti blok blog ke `root` + `file_server` seperti di atas. |
| Blog 403 / blank | Izin baca user `caddy`: cek `sudo -u caddy test -r .../apps/blog/dist/index.html`, lalu jalankan perbaikan izin di bagian 4. |
| Blog 404 di artikel | `root` harus ke `/home/admin/WAJOM-LP/apps/blog/dist` dan ada `try_files {path} {path}/ {path}.html {path}/index.html =404`. |
| Env tidak berubah | `pm2 delete <nama>` lalu `pm2 start ecosystem.config.cjs`, bukan `pm2 restart`. |
| Tracking Meta mati | `META_CAPI_ACCESS_TOKEN` dan `META_CAPI_ENABLED` harus terbaca saat PM2 start; cek `pm2 env <id>` atau log server. |
| Checkout gagal / API error | Cek `PUBLIC_API_BASE_URL=https://portal.wajom.co`, log PM2 landing, dan log portal `wajom`. |
| Deploy Actions gagal di `git pull` | Pastikan `apps/` sudah ter-commit dan push ke `master`, dan secret `APP_DIR` = `/home/admin/WAJOM-LP`. |
| Caddy tidak terbitkan HTTPS | Cek `sudo journalctl -u caddy -n 50`, pastikan DNS mengarah ke VPS dan port 80/443 terbuka. |

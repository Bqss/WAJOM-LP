---
id: 18
slug: "cara-melihat-rekod-trace-agent-ai"
title: "Cara Melihat Rekod Balasan (Trace) & Analitik Agent AI"
description: "Panduan menyemak setiap mesej yang diproses oleh Agent AI, menapis status balasan di menu Trace dan membaca laporan token di tab Analitik."
category: "Agent AI"
duration: "4 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-melihat-rekod-trace-agent-ai/"
---

Agent AI merekodkan setiap mesej yang masuk daripada pelanggan WhatsApp, supaya anda sentiasa tahu apa yang berlaku. Melalui **Trace** dan **Analitik**, anda boleh tahu mesej mana yang berjaya dijawab, mesej mana yang sengaja dilangkau, sebab mesej sandaran (_fallback_) dihantar, dan berapa token yang ditolak untuk setiap balasan.

## Prasyarat

✅ Agent AI sedang aktif, atau pernah menerima mesej daripada pelanggan.

✅ Akaun anda mempunyai akses ke instance WhatsApp di portal Wajom.

---

## 1. Membuka Halaman Trace

1. Buka portal Wajom di [portal.wajom.co](https://portal.wajom.co) dan masuk ke instance WhatsApp anda.
2. Di bar navigasi Agent AI di bahagian atas, klik tab **Jejak** ("Trace" dalam tangkapan skrin).

![Navigasi ke menu Trace di Agent AI](/images/agent-ai/trace-00-navigasi.png)

1. Sistem akan membuka log aktiviti mesej. Penunjuk hijau **Live** bermaksud mesej sedang dipantau secara langsung (_real-time_).

---

## 2. Menapis Rekod Mesej Mengikut Status

Di bahagian atas halaman Trace, gunakan panel penapis untuk mencari rekod perbualan pelanggan:

![Panel penapis rekod mesej di menu Trace](/images/agent-ai/trace-01-filter.png)

1. **Status**: Pilih status balasan yang anda mahu semak:
   - **Semua**: Memaparkan semua mesej masuk.
   - **Dibalas**: Mesej yang berjaya dijawab seperti biasa oleh model AI.
   - **Balasan sandaran**: Mesej yang dibalas dengan mesej sandaran kerana AI tidak menemui jawapan atau berlaku masalah.
   - **Dilangkau**: Mesej yang sengaja tidak dibalas oleh ejen (contohnya kerana waktu kerja, senarai kenalan yang dikecualikan atau kata kunci jeda).
   - **Gagal**: Mesej yang mengalami masalah teknikal semasa proses penghantaran.
   - **Dihentikan**: Balasan yang dihentikan oleh seseorang sebelum siap. Chat yang sedang dijeda dipaparkan sebagai **Dilangkau**.
   - **Diproses**: Mesej yang masih menunggu giliran untuk diproses oleh model AI.
2. **Kenalan** ("Kontak" dalam tangkapan skrin): Masukkan nombor WhatsApp pelanggan (contoh: `0123456789`) untuk melihat rekod nombor itu sahaja.
3. **Dari tarikh** ("Dari tanggal") & **Hingga tarikh** ("Sampai tanggal"): Tentukan julat tarikh rekod yang mahu disemak.
4. Klik butang biru **Guna** ("Terapkan") untuk menapis rekod, atau klik **Kosongkan penapis** ("Hapus filter") untuk memulakan carian semula.

---

## 3. Menyemak Butiran Log dan Token Digunakan

Di bawah panel penapis, jadual **Trace** memaparkan butiran setiap mesej mengikut lajur:

![Jadual log mesej masuk dan penggunaan token](/images/agent-ai/trace-02-log.png)

Setiap baris rekod memaparkan:

- **Masa** ("Waktu" dalam tangkapan skrin): Waktu tepat mesej diterima oleh pelayan Wajom.
- **Kenalan** ("Kontak"): Nombor WhatsApp pelanggan yang menghantar mesej.
- **Status**: Label status pemprosesan (_Dibalas_, _Balasan sandaran_ atau _Dilangkau_).
- **Perbualan** ("Alasan / Pesan Masuk"): Mesej asal yang ditaip oleh pelanggan, atau sebab bot melangkau mesej itu.
- **Masa balas** ("Waktu Balas"): Tempoh bot membalas (_latency_) dalam saat (contoh: `1.8s`).
- **Token digunakan** ("Token"): Jumlah baki token AI yang ditolak untuk menghasilkan balasan itu.

> **Tip**: Klik mana-mana baris dalam jadual Trace untuk membuka panel butiran di sebelah. Di situ anda boleh menyemak butiran balasan itu.

---

## 4. Menganalisis Prestasi di Tab Analitik

Untuk melihat gambaran penuh prestasi dalam tempoh tertentu:

1. Buka tab **Analitik** di bar navigasi Agent AI.
2. Pilih julat masa di sudut kanan atas: **24 jam**, **7 hari** atau **30 hari**.

![Laporan prestasi chat dan penggunaan token di tab Analitik](/images/agent-ai/trace-03-analitik.png)

### Metrik Ringkasan Chat:

- **Jumlah dikendalikan** ("Total ditangani" dalam tangkapan skrin): Jumlah keseluruhan chat yang masuk ke nombor WhatsApp perniagaan anda.
- **Dibalas**, **Dilangkau** ("Dilewati") dan **Gagal**: Menunjukkan sejauh mana bot berkesan melayan pelanggan secara automatik.
- **Purata masa balas** ("Rata-rata waktu balas"): Purata tempoh yang diambil bot untuk membalas chat.
- **Pelanggan unik** & **Pelanggan baharu** ("Pelanggan baru"): Bilangan kenalan berbeza yang berbual dengan pembantu anda.

### Butiran Penggunaan Baki Token:

- **Jumlah baki ditolak**: Jumlah token yang digunakan untuk semua balasan berbayar.
- **Purata setiap balasan**: Purata token bagi satu balasan. Angka ini membantu anda menganggar jumlah token yang perlu ditambah nanti.
- **Cache hit**: Peratusan prompt sistem dan pangkalan pengetahuan yang dibaca dari cache pelayan. Semakin tinggi angkanya, semakin jimat kos token anda.
- **Pecahan token**: Pembahagian token antara _Input_, _Input dari cache_, _Output_ dan _Reasoning_.

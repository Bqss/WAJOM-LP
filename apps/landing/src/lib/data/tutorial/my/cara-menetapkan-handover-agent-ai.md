---
id: 22
slug: "cara-menetapkan-handover-agent-ai"
title: "Cara Menetapkan Penyerahan (Handover) kepada Admin"
description: "Panduan menyerahkan perbualan daripada Agent AI kepada admin apabila pelanggan meminta bantuan manusia atau bot tidak dapat menjawab."
category: "Agent AI"
duration: "4 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-menetapkan-handover-agent-ai/"
---

Agent AI boleh menjawab kebanyakan soalan secara automatik. Namun, ada masanya pelanggan perlu dilayan oleh staf anda sendiri, contohnya apabila ada aduan, urusan khas atau soalan di luar pangkalan pengetahuan.

Ciri **Handover** memastikan perbualan itu diserahkan dengan lancar kepada admin WhatsApp anda, tanpa membuat pelanggan rasa diabaikan.

## Prasyarat

✅ Nombor WhatsApp admin yang bertugas sudah disediakan dalam format kod negara (contoh: `60123456789`).

✅ Akaun anda mempunyai akses ke instance WhatsApp di portal Wajom.

---

## 1. Membuka Menu Automasi (Automation)

1. Buka menu **Agent AI** di portal Wajom.
2. Di bar navigasi atas, klik tab **Automasi** ("Automation").
3. Di halaman ini, cari dua kad untuk penyerahan kepada admin:
   - **Panggil admin**: Serah chat apabila pelanggan meminta bantuan manusia atau dikesan sedang membuat aduan.
   - **Panggil admin apabila ejen tidak dapat menjawab** ("Panggil admin saat agen tidak bisa menjawab" dalam tangkapan skrin): Serah chat secara automatik (_fallback handover_) apabila AI tidak menemui jawapan dalam pangkalan pengetahuan.

![Kad automasi untuk penyerahan kepada admin](/images/agent-ai/handover-01-overview.png)

---

## 2. Menetapkan Panggil Admin (Human Request Handover)

Gunakan ciri ini untuk mengesan bila pelanggan mahu bercakap dengan manusia:

1. Pada kad **Panggil admin**, klik butang **Tetapkan** ("Atur") untuk membuka borang tetapan.
2. Borang Panggil admin akan dibuka di bawah kad itu:

![Borang tetapan Panggil admin](/images/agent-ai/handover-02-panggil-admin.png)

1. Tetapkan perkara penting berikut:
   - **Bila admin dipanggil** ("Kapan admin dipanggil" dalam tangkapan skrin): Tulis situasi yang memerlukan admin (contoh: _"pelanggan mengadu barang rosak"_, _"minta bercakap dengan manusia"_ atau _"mahu berunding harga"_). Tekan kekunci **Enter** untuk menambah situasi. Biarkan kosong jika ia terpakai untuk semua permintaan bercakap dengan admin.
   - **Siapa yang diberitahu** ("Siapa yang diberi tahu"):
     - _Semua admin_: Semua nombor yang didaftarkan menerima notifikasi serentak.
     - _Bergilir-gilir (Round Robin)_: Notifikasi dihantar kepada admin yang didaftarkan secara adil dan bergilir.
     - _Ikut situasi_: Pilih kumpulan admin tertentu berdasarkan topik aduan pelanggan.
   - **Nombor WhatsApp admin**: Daftarkan nombor WhatsApp staf yang akan menerima notifikasi.
   - **Mesej untuk admin** ("Pesan untuk admin"): Format notifikasi ke WhatsApp admin. Anda boleh menggunakan pemboleh ubah `{name}` (nama pelanggan), `{phone}` (nombor pelanggan), `{reason}` (sebab admin dipanggil), `{user_message}` (mesej terakhir pelanggan) dan `{context}` (ringkasan fakta memori).
   - **Mesej untuk pelanggan** ("Pesan untuk pelanggan"): Tulis mesej automatik yang menenangkan pelanggan (contoh: _"Mohon tunggu sebentar ya, kami sedang sambungkan anda kepada admin kami 🙏"_).
   - **Hentikan ejen sementara untuk pelanggan ini** ("Hentikan agen sementara untuk pelanggan ini"): Tandakan kotak ini supaya bot berhenti membalas pelanggan itu buat sementara waktu, dan admin boleh menyambung perbualan tanpa gangguan bot.
2. Klik butang **Simpan**, kemudian hidupkan suis pada kad sehingga statusnya **Aktif**.

---

## 3. Menetapkan Panggil Admin Apabila Ejen Tidak Dapat Menjawab (Fallback Handover)

Gunakan ciri ini supaya pelanggan tidak tertunggu-tunggu apabila AI menerima soalan di luar pengetahuannya:

1. Pada kad **Panggil admin apabila ejen tidak dapat menjawab**, klik butang **Tetapkan** ("Atur").
2. Borang tetapan akan dibuka:

![Borang tetapan Panggil admin apabila ejen tidak dapat menjawab](/images/agent-ai/handover-03-fallback.png)

1. Lengkapkan ruangan berikut:
   - **Nombor WhatsApp admin**: Biarkan kosong untuk menggunakan nombor admin yang sama dengan kad _Panggil admin_, atau masukkan nombor lain khas untuk kes ini.
   - **Mesej untuk admin** ("Pesan untuk admin" dalam tangkapan skrin): Tulis format amaran segera (contoh: _"[AMARAN FALLBACK] Ejen tidak dapat menjawab soalan daripada {phone}: {user_message}"_).
   - **Mesej untuk pelanggan** ("Pesan untuk pelanggan"): Tulis permohonan maaf dan maklumkan bahawa pasukan anda sedang menguruskannya.
   - **Hentikan ejen sementara untuk pelanggan ini**: Tandakan kotak ini untuk menghentikan bot buat sementara waktu dalam chat itu.
2. Klik butang **Simpan**, kemudian hidupkan suis pada kad.

---

## 4. Menetapkan Sandaran Serah Tugas di Tab Tetapan

Tetapan ini memastikan setiap permintaan penyerahan sentiasa ada penerima, walaupun nombor admin pada kad automasi tidak aktif:

1. Buka tab **Tetapan** ("Settings") di bar navigasi Agent AI.
2. Skrol ke bawah sehingga anda jumpa kad **Notifikasi admin**.

![Tetapan sandaran serah tugas di tab Tetapan](/images/agent-ai/handover-04-settings-cadangan.png)

1. Dalam ruangan **Nombor WhatsApp admin** ("Nomor WhatsApp admin" dalam tangkapan skrin), pastikan nombor admin utama sudah diisi dengan betul (format kod negara tanpa +, contohnya `60123456789`).
2. Hidupkan suis **Sandaran serah tugas** ("Cadangan handover"):
   - Jika ada pelanggan yang memerlukan bantuan admin tetapi tiada nombor penerima yang aktif, notifikasi akan dihantar secara automatik ke nombor admin utama ini.
3. Klik butang biru **Simpan notifikasi**.

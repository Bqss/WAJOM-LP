---
id: 16
slug: "cara-mengaktifkan-agent-ai"
title: "Cara Mengaktifkan & Konfigurasi Asas Agent AI"
description: "Panduan menghidupkan suis Agent AI, menetapkan identiti perniagaan, tahap ketelitian, skop perbualan, waktu kerja dan jeda sebelum membalas."
category: "Agent AI"
duration: "5 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-mengaktifkan-agent-ai/"
---

Panduan ini membantu anda mengaktifkan Agent AI dari awal. Mula-mula, hidupkan suis di tab Ringkasan dan tetapkan identiti perniagaan di Persona. Kemudian, buat tetapan operasi di tab Peraturan (_skop_, _cara ejen mula membalas_, _waktu kerja_, _jeda sebelum membalas_, _senarai pengecualian_ dan _kata kunci kawalan_). Akhir sekali, laraskan cara ejen membalas di tab Tetapan (_Tahap ketelitian AI_, _Balas dalam beberapa mesej_ dan _Notifikasi admin_).

## Prasyarat

✅ Peranti WhatsApp anda berstatus **Connected** di portal Wajom.

✅ Akaun anda mempunyai baki token AI yang mencukupi.

> **Alert**: Nombor WhatsApp yang sama tidak boleh menjalankan Chat AI dan Agent AI serentak. Pastikan Chat AI sudah dimatikan sebelum anda beralih ke Agent AI.

---

## 1. Menghidupkan Suis Agent AI

1. Buka menu **Agent AI** di portal Wajom, kemudian pilih tab **Ringkasan**.
2. Pada kad utama **Agent AI**, cari suis status di sebelah kanan kad.
3. Klik suis itu sehingga ia beralih ke kanan untuk menghidupkan Agent AI.
4. Status kad akan bertukar kepada **Aktif** dan Agent AI terus sedia melayan chat pelanggan.

![Menghidupkan suis Agent AI di tab Ringkasan](/images/agent-ai/aktivasi-01-toggle.png)

---

## 2. Menetapkan Identiti Perniagaan (Company Name)

Buka tab **Persona** di bar navigasi Agent AI:

1. Di bahagian **01 Identiti** ("Identitas" dalam tangkapan skrin), isi dua ruangan utama:
   - **Nama perniagaan** ("Nama bisnis"): Masukkan nama jenama atau kedai anda (contoh: `Kedai Kopi Senja` atau `Wajom`). AI menggunakan nama ini semasa menyapa pelanggan.
   - **Nama syarikat** ("Nama perusahaan"): Masukkan nama syarikat anda yang berdaftar (contoh: `Senja Sdn Bhd`).
2. Semak paparan di panel **Pratonton** di sebelah kanan skrin.
3. Klik butang biru **Simpan** untuk menyimpan perubahan identiti.

![Tetapan identiti perniagaan di tab Persona](/images/agent-ai/aktivasi-02-identitas.png)

---

## 3. Memilih Tahap Ketelitian AI (Engine Version)

Buka tab **Tetapan** di navigasi Agent AI.

Di bahagian **01 Tahap ketelitian AI** ("Tingkat ketelitian AI" dalam tangkapan skrin), pilih tahap penaakulan AI mengikut keperluan perniagaan anda:

![Pilihan tahap ketelitian AI](/images/agent-ai/aktivasi-03-ketelitian.png)

- **Jimat (0.8×)** ("Hemat"): Paling jimat baki token. Sesuai untuk kedai dalam talian yang menerima soalan lazim biasa.
- **Default (1×)**: Seimbang antara kepintaran jawapan dan penjimatan token. Pilihan yang disyorkan untuk kegunaan harian.
- **Pintar (1.5×)**: Lebih teliti dalam menganalisis soalan panjang, aduan atau perundingan berperingkat.
- **Max (2×)**: Tahap penaakulan tertinggi untuk kes rumit, analisis dokumen atau rundingan khas.

---

## 4. Menetapkan Pemecahan Mesej (Response Settings)

Masih di tab **Tetapan**, skrol ke bahagian **02 Balas dalam beberapa mesej** ("Balas dalam beberapa pesan" dalam tangkapan skrin).

Ciri ini memecahkan jawapan AI yang panjang kepada beberapa mesej pendek yang dihantar satu demi satu, seperti orang menaip di WhatsApp.

![Tetapan balas dalam beberapa mesej](/images/agent-ai/aktivasi-04-split-pesan.png)

1. Hidupkan suis **Balas dalam beberapa mesej**.
2. Tetapkan perkara berikut:
   - **Maksimum bilangan mesej** ("Maksimal jumlah pesan"): Had pecahan mesej (pilih 1 hingga 5 mesej, nilai asal `3`).
   - **Maksimum aksara setiap mesej** ("Maksimal karakter per pesan"): Had panjang teks bagi setiap mesej (pilih 100 hingga 1,000 aksara, nilai asal `500`).
   - **Jeda antara mesej (saat)** ("Jeda antar pesan (detik)"): Masa menunggu sebelum mesej seterusnya dihantar (0 hingga 10 saat, nilai asal `2` saat).
   - **Tunjukkan "sedang menaip..."** (dalam tangkapan skrin: Tampilkan "sedang mengetik..."): Jika dihidupkan, pelanggan nampak nombor anda sedang menaip semasa AI menyediakan balasan.

---

## 5. Menentukan Skop Perbualan (Scope)

Buka tab **Peraturan** di bar navigasi Agent AI.

Di bahagian **01 Di mana ejen membalas** ("Di mana agen membalas" dalam tangkapan skrin), tentukan jenis chat yang boleh dibalas oleh bot secara automatik:

![Pemilihan skop perbualan Agent AI](/images/agent-ai/aktivasi-05-scope.png)

- **Chat peribadi** ("Chat pribadi"): Bot hanya membalas perbualan satu lawan satu (_direct message_). Ini pilihan paling selamat.
- **Kumpulan** ("Grup"): Bot hanya membalas perbualan dalam kumpulan WhatsApp yang anda pilih.
- **Semua**: Bot membalas chat peribadi dan kumpulan WhatsApp sekali gus.

---

## 6. Menetapkan Masa Ejen Mula Membalas (Activation Mode)

Di bahagian **02 Bila ejen mula membalas** ("Kapan agen mulai membalas" dalam tangkapan skrin) pada tab **Peraturan**:

![Cara Agent AI mula membalas](/images/agent-ai/aktivasi-06-mode.png)

- **Sentiasa** ("Selalu"): Agent AI terus membalas setiap mesej masuk tanpa perlu kata kunci. Pilihan terbaik untuk khidmat pelanggan automatik 24/7.
- **Dengan kata kunci**: Ejen hanya mula membalas selepas pelanggan menghantar kata kunci tertentu (contoh: `hai admin`, `info harga`, `menu`).

---

## 7. Menetapkan Waktu Kerja (Schedule)

Tetapan ini membuatkan Agent AI hanya membalas pada waktu operasi rasmi perniagaan anda:

1. Di tab **Peraturan**, cari bahagian **03 Waktu kerja** ("Jam kerja" dalam tangkapan skrin).
2. Klik suisnya sehingga bertukar biru.
3. Ruangan waktu kerja akan muncul di bawahnya:
   - **Buka**: Masukkan waktu mula operasi (contoh: `08:00`).
   - **Tutup**: Masukkan waktu tamat operasi (contoh: `21:00`).
   - **Zon waktu** ("Zona waktu"): Pilih zon waktu akaun anda, iaitu `Asia/Kuala_Lumpur` untuk Malaysia. Tangkapan skrin menunjukkan `Asia/Jakarta (WIB)` sebagai contoh.
4. Di luar waktu yang ditetapkan, Agent AI tidak akan menghantar balasan automatik.

![Tetapan waktu kerja Agent AI](/images/agent-ai/aktivasi-07-jam-kerja.png)

---

## 8. Menetapkan Jeda Sebelum Membalas (Chatbot Limit / Batch Delay)

Pelanggan selalu menaip mesej secara terputus-putus, contohnya 3 chat pendek berturut-turut. Dengan jeda ini, Agent AI menunggu beberapa saat untuk mengumpulkan semua mesej itu, kemudian membalas sekali gus:

1. Cari bahagian **04 Jeda sebelum membalas (saat)** ("Jeda sebelum membalas (detik)" dalam tangkapan skrin) di tab **Peraturan**.
2. Masukkan tempoh menunggu dalam ruangan yang disediakan (0–60 saat, disyorkan `3` hingga `5` saat).
3. Bot akan menunggu selama tempoh itu sebelum menyediakan jawapan.

![Tetapan jeda sebelum membalas](/images/agent-ai/aktivasi-07-jeda-membalas.png)

---

## 9. Mengecualikan Kenalan (Exclude Lists)

Tetapan ini menghalang Agent AI daripada membalas nombor admin dalaman, ketua atau pembekal anda:

1. Cari bahagian **05 Kecualikan kenalan dalam senarai** ("Kecualikan kontak dari list" dalam tangkapan skrin) di tab **Peraturan**.
2. Hidupkan suisnya.
3. Klik ruangan pemilihan senarai kenalan, kemudian pilih senarai yang mahu dikecualikan (contohnya senarai `Admin Dalaman` atau `Pasukan Pengurusan`).
4. Nombor dalam senarai itu tidak akan dibalas secara automatik oleh bot.

![Tetapan senarai kenalan yang dikecualikan](/images/agent-ai/aktivasi-08-exclude-lists.png)

---

## 10. Menetapkan Kata Kunci Kawalan (Jeda, Sambung dan Abaikan)

Dengan kata kunci kawalan, pasukan anda boleh menjeda, menyambung atau mengabaikan bot terus dari ruang chat WhatsApp:

### Jenis Tindakan Kata Kunci:

- **Jeda (Pause)**: Bot berhenti membalas chat pelanggan ini buat sementara waktu. Berguna semasa admin sedang melayan pelanggan sendiri, supaya bot tidak mencelah.
- **Sambung (Resume)** ("Lanjutkan" dalam tangkapan skrin): Bot aktif semula dan terus membalas chat pelanggan itu selepas admin selesai.
- **Abaikan (Ignore)**: Mesej yang mengandungi kata kunci ini dilangkau dan tidak dibalas oleh bot.

### Langkah Menambah Kata Kunci Kawalan:

1. Di bahagian **06 Kata kunci kawalan** ("Kata kunci kontrol" dalam tangkapan skrin), lengkapkan borang berikut:
   - **Kata kunci**: Tulis perkataan kawalan (contoh: `stop bot` atau `cakap dengan admin`).
   - **Tindakan**: Pilih `Jeda`, `Sambung` atau `Abaikan`.
   - **Cara padanan**: Pilih `Sama tepat` ("Sama persis") jika kata kunci hanya berkuat kuasa apabila keseluruhan mesej sama dengan perkataan itu. Pilih `Mengandungi perkataan` ("Mengandung kata") jika ia berkuat kuasa apabila ayat dalam mesej mempunyai perkataan itu.
2. Klik butang **Tambah**.

![Borang menambah kata kunci kawalan](/images/agent-ai/aturan-08-tambah-kata-kunci.png)

1. Kata kunci yang berjaya ditambah akan muncul dalam senarai kata kunci aktif di bawah borang:

![Senarai kata kunci kawalan yang aktif](/images/agent-ai/aturan-09-daftar-kata-kunci.png)

---

## 11. Menetapkan Mesej Sandaran dan Notifikasi Admin ke WhatsApp

Buka semula tab **Tetapan**:

![Tetapan notifikasi admin dan sandaran serah tugas](/images/agent-ai/handover-04-settings-cadangan.png)

### Mesej Sandaran (Fallback Message)

Di bahagian **Mesej sandaran**, tulis ayat yang menenangkan pelanggan. Mesej ini dihantar secara automatik jika rangkaian terganggu atau AI kehabisan token. Teks asalnya dalam bahasa Indonesia (_"Maaf, saya belum bisa menjawab sekarang. Admin kami akan segera membantu ya 🙏"_), jadi tukar kepada ayat anda sendiri. Contohnya: _"Maaf, saya belum dapat menjawab sekarang. Admin kami akan membantu sebentar lagi ya 🙏"_.

### Notifikasi Admin ke WhatsApp

Pada kad **Notifikasi admin**:

1. Masukkan nombor admin dalam ruangan **Nombor WhatsApp admin** ("Nomor WhatsApp admin" dalam tangkapan skrin). Gunakan format kod negara tanpa tanda +, contohnya `60123456789`.
2. Hidupkan notifikasi yang anda perlukan:
   - **Baki rendah** ("Saldo menipis"): Notifikasi apabila baki token jatuh di bawah had selamat.
   - **Baki habis** ("Saldo habis"): Notifikasi segera apabila baki habis dan bot berhenti membalas.
   - **Balasan gagal berturut-turut** ("Balasan gagal beruntun"): Notifikasi jika 3 balasan gagal berturut-turut.
   - **Enjin/WhatsApp terputus** ("Engine/WhatsApp terputus"): Notifikasi jika sambungan WhatsApp terputus.
   - **Ringkasan harian**: Laporan aktiviti 24 jam terakhir yang dihantar setiap hari pada waktu tertentu (contoh: `21:00`).
   - **Sandaran serah tugas** ("Cadangan handover"): Notifikasi penyerahan chat dihantar ke nombor ini jika tiada admin lain yang ditetapkan.
3. Klik butang biru **Simpan notifikasi**.

---
id: 27
slug: "cara-mengatur-web-extractor-agent-ai"
title: "Cara Membaca Laman Web dalam Masa Nyata dengan Web Extractor"
description: "Panduan membolehkan Agent AI membaca kandungan laman web luar (web scraping) secara langsung untuk maklumat FAQ, harga atau stok terkini."
category: "Agent AI"
duration: "5 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-mengatur-web-extractor-agent-ai/"
---

Ciri **Web Extractor** membolehkan Agent AI membaca kandungan laman web luar secara langsung (*real-time scraping*) semasa perbualan WhatsApp berlangsung. Ciri ini amat berguna jika maklumat perniagaan anda, seperti senarai harga, stok, jadual penerbangan atau artikel FAQ, kerap dikemas kini di laman web rasmi syarikat. Anda tidak perlu lagi mengemas kini pangkalan pengetahuan secara manual satu demi satu.

Panduan ini menunjukkan cara menyambungkan Web Extractor langkah demi langkah. Contohnya menggunakan halaman FAQ di `https://berangkatinumrah.id/faqs`.

## Prasyarat

> **Tip**: URL laman web sasaran boleh diakses secara umum, tanpa captcha atau halaman log masuk.

> **Tip**: Akaun anda mempunyai akses ke instance WhatsApp di portal Wajom ([portal.wajom.co](https://portal.wajom.co)).

---

## 1. Memilih Web Extractor di Menu Integrasi

1. Buka menu **Agent AI** di portal Wajom ([portal.wajom.co](https://portal.wajom.co)), kemudian klik tab **Integrasi** ("Tools" dalam portal versi Indonesia).
2. Pada kad **Integrasi** di bahagian bawah, klik butang **Tambah Integrasi**.
3. Dalam tetingkap pilihan sambungan data, pilih kad **Web Extractor** (berlabel _Scraper_) yang ditandakan dengan kotak merah:

![Memilih Web Extractor dalam tetingkap pilihan sambungan data](/images/agent-ai/web-extractor-01-pilih.png)

---

## 2. Menetapkan URL & Parameter (Langkah 1)

Tetingkap Web Extractor akan dibuka pada langkah **1 Setup URL & Parameters**:

![Borang tetapan URL dan parameter Web Extractor](/images/agent-ai/web-extractor-02-modal.png)

Lengkapkan maklumat berikut:

1. **Nama Integrasi**:
   Beri nama yang mudah dikenali, contohnya: `FAQ Berangkatin Umrah`.
2. **Penerangan untuk AI**:
   Terangkan bila AI perlu memanggil alat ini:
   *Contoh:*
   > *"Panggil alat ini apabila bakal jemaah bertanya soalan lazim tentang syarat umrah, pembuatan pasport, vaksinasi, bayaran baki atau kemudahan hotel dari laman web Berangkatin Umrah."*
3. **Allowed Hosts (Domain yang Dibenarkan)** ("Domain yang Diizinkan" dalam tangkapan skrin):
   Demi keselamatan, bot hanya boleh mengakses domain yang anda daftarkan di sini. Masukkan domain laman web rasmi anda (tanpa `https://`):
   ```text
   berangkatinumrah.id
   ```
4. **Mod URL Website** ("Mode URL Website") & **URL Template Sasaran** ("URL Template Target"):
   * Pilih **URL Tetap (Static Page)**, kerana kita menyasarkan satu halaman FAQ yang tetap.
     *(Pilih **URL Dinamik dengan Parameter** jika URL anda menggunakan parameter slug `{{slug}}`, contohnya untuk katalog produk `https://kedaisaya.com/produk/{{slug}}`).*
   * Masukkan pautan penuh dalam **URL Template Sasaran**:
     ```text
     https://berangkatinumrah.id/faqs
     ```
5. **Timeout & Cache TTL**:
   * **Timeout (ms)**: `10000` (had masa 10 saat untuk mengambil data daripada pelayan laman web).
   * **Cache TTL (saat)** ("Cache TTL (detik)"): `60` saat. Hasil bacaan disimpan sementara supaya bot tidak membebani pelayan laman web anda apabila banyak mesej masuk serentak.
6. Klik butang hijau **Terus ke JSON Mapper** ("Lanjut ke JSON Mapper").

---

## 3. Langkah 2: JSON Mapper & AI Scrape

Di langkah kedua, anda menentukan elemen HTML yang mahu diambil dan mengesahkan hasilnya satu demi satu:

### A. Fetch Halaman Sample

Pastikan URL sasaran boleh diakses dan dimuatkan oleh pelayan Wajom:

![Fetch Halaman Sample](/images/agent-ai/web-extractor-03-fetch-sample.png)

1. Semak URL sampel sasaran (`https://berangkatinumrah.id/faqs`).
2. Klik butang **Fetch Halaman** yang ditandakan dengan kotak merah.
3. Sistem akan memuatkan kod HTML halaman sasaran dan mengesahkan struktur dokumennya.

---

### B. Analisa Auto-AI Mapping

Gunakan AI untuk mengesan bekas (*container*) dan menyusun pemilih (*selector*) secara automatik:

![Analisa Auto-AI Mapping](/images/agent-ai/web-extractor-04-auto-ai.png)

1. Masukkan selector bagi bekas yang membungkus senarai soal jawab dalam ruangan **Root/Item Selector** (contoh: `.faq-item` atau `#faqs`).
2. Beri petunjuk dalam ruangan **Hint tambahan untuk AI** (contoh: *"Ambil senarai soalan dan jawapan FAQ umrah"*).
3. Klik butang **Analisa HTML → Generate Mapping JSON** yang ditandakan dengan kotak merah.

---

### C. JSON Mapper (Manual / Edit)

Semak atau sunting pasangan medan yang dihasilkan:

![JSON Mapper untuk suntingan manual](/images/agent-ai/web-extractor-05-json-mapper.png)

1. Pilih jenis struktur data: **Array List of Objects** (kerana halaman FAQ mempunyai senarai soalan yang berulang).
2. Semak baris pemetaan medan (*field mapping*):
   * **JSON Key:** Nama data untuk AI (contoh: `pertanyaan` dan `jawaban`).
   * **CSS Selector:** Selector bagi elemen HTML tertentu (contoh: `h4.faq-question` dan `div.faq-answer`).
   * **Atribut:** Jenis teks yang diambil (`Text`).
3. Klik butang **+ Tambah Field Manual** jika anda mahu menambah medan lain.

---

### D. Preview Output JSON

Sebelum menyimpan alat ini, uji dahulu untuk memastikan datanya dibaca dengan tepat:

![Preview Output JSON](/images/agent-ai/web-extractor-06-preview-json.png)

1. Klik butang **Jalankan Mapper Test** yang ditandakan dengan kotak merah.
2. Semak data JSON dalam kotak pratonton dan pastikan teks soalan serta jawapan dibaca dengan betul:
   ```json
   [
     {
       "pertanyaan": "Berapa lama masa berlaku paspor untuk daftar umrah?",
       "jawaban": "Paspor wajib berlaku minimal 7 bulan sebelum tanggal keberangkatan."
     },
     {
       "pertanyaan": "Apakah ada syarat vaksinasi khusus?",
       "jawaban": "Wajib vaksin Meningitis dan vaksin Covid-19 dosis lengkap."
     }
   ]
   ```
3. Jika data sudah tepat, klik butang hijau **Tambah Integrasi** di sudut kanan bawah untuk menyimpan alat ini.

---

## 4. Menguji Balasan Agent AI di Playground

Selepas integrasi disimpan:

1. Buka tab [Cuba (Playground)](/tutorials/simulasi-playground-agent-ai).
2. Hantar mesej ujian sebagai bakal jemaah:
   > *"Assalamualaikum, pasport saya sah lagi 5 bulan sahaja. Boleh tak daftar umrah?"*
3. Agent AI akan memanggil Web Extractor, membaca data terkini dari `https://berangkatinumrah.id/faqs` dan memberi jawapan yang tepat:
   > *"Waalaikumussalam Tuan/Puan. Mengikut syarat rasmi Berangkatin Umrah, pasport mesti sah sekurang-kurangnya **7 bulan** sebelum tarikh penerbangan. Jika tinggal 5 bulan, kami sarankan Tuan/Puan memperbaharui pasport dahulu ya. Ada apa-apa lagi yang boleh kami bantu? 😊"*

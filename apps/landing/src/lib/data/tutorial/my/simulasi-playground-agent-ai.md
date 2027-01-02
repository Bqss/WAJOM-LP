---
id: 17
slug: "simulasi-playground-agent-ai"
title: "Cara Menguji Interaksi di Playground Agent AI"
description: "Panduan berbual dengan Agent AI dalam mod simulasi di Playground, tanpa menghantar mesej ke WhatsApp sebenar."
category: "Agent AI"
duration: "3 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/simulasi-playground-agent-ai/"
---

Halaman **Uji cuba** (_Playground_) ialah ruang simulasi untuk anda berbual terus dengan Agent AI, seolah-olah anda seorang pelanggan. Di sini anda boleh menguji kepintaran balasan, menyemak jawapan daripada pangkalan pengetahuan, mencuba tindakan khas (API atau Google Sheets) dan menilai gaya bahasa sebelum bot diaktifkan untuk pelanggan.

![Paparan simulasi uji cuba di Playground Agent AI](/images/agent-ai/playground-01-simulasi.png)

## Kelebihan Menggunakan Playground

✅ **Selamat & berasingan**: Mesej yang dihantar di Playground tidak akan sampai ke nombor WhatsApp mana-mana pelanggan.

✅ **Boleh digunakan semasa Agent AI dimatikan**: Anda masih boleh menguji bot di Playground walaupun suis utama Agent AI belum dihidupkan.

✅ **Uji media & gambar**: Anda boleh menghantar lampiran gambar untuk menguji kebolehan AI membaca gambar.

---

## 1. Membuka Halaman Uji Cuba

1. Buka menu **Agent AI** di portal Wajom.
2. Di bar navigasi atas, klik tab **Cuba** ("Uji coba" dalam tangkapan skrin).
3. Di bahagian tengah skrin, anda akan nampak tetingkap perbualan simulasi.

---

## 2. Menghantar Mesej Simulasi

1. Dalam ruangan mesej di bahagian bawah (_"Tulis sebagai pelanggan…"_), taip soalan atau senario yang anda mahu uji:
   - Soalan lazim tentang waktu operasi atau lokasi.
   - Soalan harga atau stok produk dalam katalog.
   - Permintaan untuk bercakap dengan admin (menguji ciri serahan kepada admin atau _handover_).
   - Permintaan yang memerlukan tindakan khas, seperti menjejak status pesanan atau semakan di Google Sheets.
2. Klik butang **Hantar** atau tekan kekunci **Enter**.
3. Agent AI akan memproses mesej anda dan memaparkan balasan terus di skrin.

> **Tip**: Perbualan di halaman Uji cuba menggunakan baki token AI seperti chat biasa, kerana model AI tetap memproses data sebenar. Walau bagaimanapun, metrik perbualan ujian direkodkan secara berasingan dan tidak dimasukkan dalam analitik chat pelanggan.

---

## 3. Menguji Lampiran Gambar

Jika anda sudah menghidupkan pilihan **Baca gambar** di tab [Tetapan](/tutorials/cara-mengaktifkan-agent-ai#4-menetapkan-pemecahan-mesej-response-settings):

1. Klik butang **Lampirkan gambar** di sebelah ruangan mesej.
2. Muat naik foto produk atau resit pembayaran.
3. Hantar mesej ujian, contohnya: _"Berapa harga produk seperti dalam foto ini?"_
4. Semak sama ada Agent AI dapat mengenali gambar itu dan menjawab mengikut pangkalan pengetahuan anda.

---

## 4. Memulakan Semula Sesi Uji Cuba (Mula Semula)

Jika anda sudah selesai menguji satu topik dan mahu mencuba senario baharu dengan konteks yang bersih:

1. Klik butang **Mula semula** di sudut kanan atas skrin.
2. Semua mesej di halaman Uji cuba akan dikosongkan serta-merta.

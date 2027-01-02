---
id: 20
slug: "cara-mengatur-knowledge-agent-ai"
title: "Cara Mengurus Pangkalan Pengetahuan (Knowledge) Agent AI"
description: "Panduan lengkap mengurus pangkalan pengetahuan Agent AI: had saiz token, menambah bahagian mengikut topik dan menampal teks panjang untuk FAQ atau SOP."
category: "Agent AI"
duration: "4 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-mengatur-knowledge-agent-ai/"
---

Pangkalan pengetahuan (_Knowledge_) ialah rujukan utama yang dibaca oleh Agent AI setiap kali ia menyediakan balasan untuk pelanggan WhatsApp anda. Simpan semua maklumat perniagaan anda di sini: profil perniagaan, katalog produk, harga, polisi pemulangan, nombor akaun bank untuk pembayaran dan soalan lazim (FAQ).

## Prasyarat

✅ Teks maklumat produk, panduan perkhidmatan atau soalan lazim perniagaan anda sudah disediakan.

✅ Akaun anda mempunyai akses ke instance WhatsApp di portal Wajom.

---

## 1. Memahami Saiz dan Had Token Pengetahuan

1. Buka menu **Agent AI** di portal Wajom, kemudian klik tab **Pengetahuan** ("Knowledge" dalam tangkapan skrin).
2. Di bahagian atas skrin, lihat kad **Saiz pengetahuan** ("Ukuran pengetahuan"):

![Penunjuk saiz token pengetahuan di tab Pengetahuan](/images/agent-ai/knowledge-01-ukuran.png)

### Had Token Pengetahuan:

- **Unit ukuran**: Sistem mengira saiz pengetahuan dalam **token** (purata 1 token bersamaan 4 aksara teks).
- **Bacaan penuh (0 – 40,000 token)**: Jika jumlah pengetahuan anda di bawah **40,000 token**, AI akan membaca semua isinya setiap kali membalas. Jadi, jawapan lebih tepat dan tiada maklumat yang terlepas.
- **Had maksimum (sehingga 200,000 token)**: Sistem boleh menyimpan pengetahuan sehingga **200,000 token**.

---

## 2. Menambah Bahagian Pengetahuan (Tambah Bahagian)

Susun pengetahuan anda mengikut topik, contohnya _Soalan Lazim Penghantaran_, _Cara Membuat Pesanan_ atau _Terma & Syarat_:

1. Di sudut kanan atas halaman Pengetahuan, klik butang biru **Tambah bahagian** ("Tambah bagian" dalam tangkapan skrin).
2. Borang untuk menambah pengetahuan akan dibuka di skrin:

![Borang Tambah bahagian pengetahuan](/images/agent-ai/knowledge-02-tambah-bagian.png)

1. Lengkapkan borang:
   - **Tajuk** ("Judul"): Beri nama topik yang jelas (contoh: `Soalan Lazim Waktu Operasi & Penghantaran`).
   - **Isi**: Tulis maklumat dengan teratur. Gunakan format soal jawab atau senarai (_bullet points_) supaya mudah difahami oleh model AI.
2. Klik butang **Simpan**. Bahagian baharu itu akan terus disenaraikan pada kad **Bahagian pengetahuan**.

---

## 3. Menampal Teks Panjang (Tampal Teks Panjang)

Gunakan cara ini jika anda sudah mempunyai dokumen SOP yang panjang, katalog lengkap atau artikel polisi dari laman web:

1. Klik butang **Tampal teks panjang** ("Tempel teks panjang" dalam tangkapan skrin) di sebelah butang _Tambah bahagian_.
2. Tetingkap untuk menampal teks akan muncul:

![Tetingkap Tampal teks panjang untuk import pantas](/images/agent-ai/knowledge-03-tempel-teks.png)

1. Tampal (_paste_) teks dokumen anda ke dalam ruangan yang disediakan.
2. Klik butang **Lihat pembahagian** ("Lihat pembagian"). Sistem akan membahagikan teks itu kepada beberapa bahagian dan menunjukkan anggaran jumlah tokennya.
3. Semak hasilnya, kemudian klik butang **Tambah** untuk memasukkannya ke dalam pangkalan pengetahuan ejen anda.

---

## 4. Petua Menyusun Pengetahuan yang Berkesan untuk Agent AI

> **Tip**: Amalkan tiga perkara ini supaya ejen anda menjawab dengan tepat.

- **Gunakan format soal jawab (Q&A)**: Tulis soalan pelanggan seperti yang biasa mereka tanya di WhatsApp, kemudian beri jawapan rasmi yang ringkas dan padat.
- **Nyatakan hadnya**: Jika sesuatu produk sudah habis atau promosi hanya sah pada tarikh tertentu, tulis dengan jelas dalam pengetahuan.
- **Kemas kini dengan kerap**: Padam atau ubah bahagian yang sudah tidak terpakai supaya Agent AI tidak memberi maklumat lapuk kepada bakal pembeli.

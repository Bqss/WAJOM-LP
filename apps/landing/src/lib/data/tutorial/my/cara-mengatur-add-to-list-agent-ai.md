---
id: 23
slug: "cara-mengatur-add-to-list-agent-ai"
title: "Cara Memasukkan Pelanggan ke Senarai Kenalan (Add to List)"
description: "Panduan menetapkan automasi yang memasukkan nombor pelanggan ke senarai kenalan Wajom mengikut situasi perbualan."
category: "Agent AI"
duration: "3 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-mengatur-add-to-list-agent-ai/"
---

Ciri **Masukkan ke senarai kenalan** (_Add to list_) membolehkan Agent AI memasukkan pelanggan ke senarai kenalan tertentu di Wajom secara automatik apabila syarat perbualan dipenuhi. Contohnya, pelanggan yang baru bertanya dimasukkan ke senarai _"Prospek Baharu"_, manakala pelanggan yang selesai membeli dimasukkan ke senarai _"Pelanggan Baharu"_.

Kemudian, anda boleh menggunakan senarai ini untuk broadcast promosi, mesej sequence (_drip campaign_) atau retargeting.

## Prasyarat

✅ Anda sudah mempunyai sekurang-kurangnya satu senarai kenalan di menu **Management** > **List** Wajom.

✅ Akaun anda mempunyai akses ke instance WhatsApp di portal Wajom.

---

## 1. Mencari Kad Masukkan ke Senarai Kenalan

1. Buka menu **Agent AI** di portal Wajom, kemudian klik tab **Automasi** ("Automation").
2. Skrol ke bawah sehingga anda jumpa kad **Masukkan ke senarai kenalan** ("Masukkan ke daftar kontak" dalam tangkapan skrin). Penerangannya berbunyi _"Ejen menyimpan pelanggan ke senarai kenalan tertentu apabila syarat dipenuhi, contohnya selepas membuat pesanan."_
3. Klik butang **Tetapkan** pada kad itu untuk membuka borang tetapan. Selepas borang dibuka, butang yang sama bertukar menjadi **Tutup tetapan**, seperti dalam kotak merah di bawah ("Tutup pengaturan").

![Kad Masukkan ke senarai kenalan dan butang tetapannya](/images/agent-ai/add-list-01-card.png)

1. Jika belum ada peraturan, klik butang **+ Tambah peraturan** untuk membuat peraturan baharu (_Peraturan 1_).

---

## 2. Mengisi Syarat Bila Pelanggan Dimasukkan

Dalam ruangan **Bila pelanggan dimasukkan** ("Kapan pelanggan dimasukkan" dalam tangkapan skrin), tulis syarat atau situasi perbualan dalam ayat biasa. Model AI membaca ayat ini semasa memproses chat pelanggan untuk memutuskan bila kenalan perlu dimasukkan ke senarai:

![Ruangan untuk menulis bila pelanggan dimasukkan](/images/agent-ai/add-list-02-kapan.png)

_Contoh Ayat Syarat:_

- _"pelanggan sudah mengesahkan pesanan dan menghantar bukti pembayaran"_
- _"pelanggan berminat dengan kopi arabika dan meminta nombor akaun bank"_
- _"bakal jemaah bertanya jadual penerbangan umrah pakej jimat"_

---

## 3. Memilih Senarai Kenalan Sasaran

Dalam menu pilihan **Senarai kenalan sasaran** ("Daftar kontak tujuan" dalam tangkapan skrin), tentukan senarai Wajom yang akan menyimpan nombor pelanggan itu:

![Menu pilihan senarai kenalan sasaran](/images/agent-ai/add-list-03-tujuan.png)

1. Klik menu pilihan dan pilih nama senarai anda (contohnya `Pembeli Kopi`, `Prospek Webinar` atau `Pelanggan VIP`).
2. Setiap kali syarat dalam langkah 2 dipenuhi, nombor WhatsApp pelanggan akan disimpan secara automatik ke senarai ini.

---

## 4. Menambah Data Tambahan yang Disimpan (Pilihan)

Gunakan **Data tambahan yang disimpan (pilihan)** jika anda mahu Agent AI mengambil data tertentu daripada chat pelanggan, seperti alamat penghantaran, nama pemesan atau saiz barang:

![Bahagian untuk menambah data tambahan kenalan](/images/agent-ai/add-list-04-extra.png)

1. Klik butang **+ Tambah data**.
2. Isi **Nama medan** (_custom field_) dan pilih **Sumber nilai**, iaitu dari mana nilainya diambil (contohnya daripada mesej pelanggan, atau diambil oleh ejen daripada chat).
3. Maklumat ini akan disimpan secara automatik dalam profil kenalan pelanggan di Wajom.

---

## 5. Menetapkan Pilihan Kemas Kini Kenalan

Di bahagian bawah borang, lihat kotak pilihan **Kemas kini data jika kenalan sudah wujud** ("Perbarui data jika kontak sudah ada" dalam tangkapan skrin):

![Pilihan kemas kini data jika kenalan sudah wujud](/images/agent-ai/add-list-05-checkbox.png)

- **Tandakan**: Jika nombor pelanggan sudah ada dalam senarai, data profilnya dikemas kini dengan maklumat terbaharu daripada perbualan ini.
- **Jangan tandakan**: Jika nombor sudah ada dalam senarai, data lama dikekalkan dan bot tidak membuat apa-apa perubahan.

---

## 6. Menyimpan Tetapan dan Menghidupkan Automasi

1. Klik butang biru **Simpan** di sudut kanan bawah borang.

![Butang Simpan untuk peraturan senarai kenalan](/images/agent-ai/add-list-06-save.png)

1. Selepas disimpan, semak semula kad **Masukkan ke senarai kenalan**.
2. Hidupkan suis di sebelah kanan kad sehingga bertukar biru (**Aktif**).
3. Mulai sekarang, setiap pelanggan yang memenuhi syarat perbualan akan terus dimasukkan ke senarai sasaran secara automatik.

---
id: 25
slug: "cara-mengatur-pesan-susulan-agent-ai"
title: "Cara Menetapkan Mesej Susulan Automatik (Daily List) Agent AI"
description: "Panduan menetapkan mesej peringatan automatik apabila pelanggan berhenti membalas chat dalam tempoh tertentu."
category: "Agent AI"
duration: "3 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-mengatur-pesan-susulan-agent-ai/"
---

Ciri **Mesej susulan** (_Follow-up Reminders / Daily List_) membantu anda mengekalkan minat bakal pembeli secara automatik. Kadang-kadang pelanggan berhenti membalas selepas Agent AI memberi maklumat seperti harga, sebut harga atau pautan pembayaran. Bot boleh menghantar mesej peringatan yang mesra selepas tempoh yang anda tetapkan.

## Prasyarat

✅ Ayat mesej peringatan atau strategi susulan perniagaan anda sudah disediakan.

✅ Akaun anda mempunyai akses ke instance WhatsApp di portal Wajom.

---

## 1. Mencari Kad Mesej Susulan

1. Buka menu **Agent AI** di portal Wajom, kemudian klik tab **Automasi** ("Automation").
2. Skrol ke bawah sehingga anda jumpa kad **Mesej susulan** ("Pesan susulan" dalam tangkapan skrin). Penerangannya berbunyi _"Jika pelanggan berhenti membalas, ejen menghantar mesej peringatan selepas tempoh menunggu yang anda tetapkan."_
3. Klik butang **Tetapkan** pada kad itu untuk membuka borang tetapan. Selepas borang dibuka, butang yang sama bertukar menjadi **Tutup tetapan**, seperti dalam kotak merah di bawah ("Tutup pengaturan").

![Kad Mesej susulan dan butang tetapannya](/images/agent-ai/daily-01-card.png)

---

## 2. Memilih Jenis Mesej Susulan dan Penghantar Terakhir

Di bahagian atas borang tetapan:

![Pilihan jenis mesej susulan dan penghantar terakhir](/images/agent-ai/daily-02-jenis-pesan.png)

1. **Jenis mesej susulan** ("Jenis pesan susulan" dalam tangkapan skrin):
   - **Teks tetap**: Anda menulis sendiri isi mesej peringatan.
   - **Ditulis oleh ejen** ("Ditulis agen"): Model AI menulis mesej susulan yang sesuai dengan perbualan terakhir pelanggan.
2. **Hantar susulan jika mesej terakhir daripada** ("Kirim susulan jika pesan terakhir dari"):
   - **Balasan ejen sendiri** ("Agen"): Peringatan hanya dihantar jika mesej terakhir dalam chat dihantar oleh bot.
   - **Balasan ejen atau balasan admin**: Peringatan dihantar sama ada mesej terakhir dihantar oleh bot atau oleh admin anda.

---

## 3. Menentukan Urutan Mesej dan Tempoh Menunggu

Di bahagian **Urutan mesej** ("Urutan pesan" dalam tangkapan skrin), susun mesej peringatan anda bersama tempoh menunggunya:

![Tetapan urutan mesej dan tempoh menunggu susulan](/images/agent-ai/daily-03-urutan-pesan.png)

1. Klik butang **+ Tambah mesej** ("+ Tambah pesan") untuk menambah peringatan dalam urutan (_Mesej 1_, _Mesej 2_ dan seterusnya).
2. Tentukan tempoh menunggu (contohnya `2 jam`, `6 jam` atau `24 jam` sejak mesej terakhir).
3. Tulis mesej susulan yang semula jadi dan mesra. _Contoh:_
   > _"Hai! Nak tanya, sempat tak tengok butiran tawaran kami tadi? Kalau perlukan bantuan atau nak ubah pakej, beritahu kami ya 😊"_
4. Mesej seterusnya hanya dihantar jika pelanggan masih belum membalas.

---

## 4. Menetapkan Waktu Hantar Mesej Susulan (Pilihan)

Gunakan tetapan ini supaya mesej susulan tidak dihantar pada tengah malam atau waktu yang tidak sesuai:

![Tetapan waktu hantar mesej susulan](/images/agent-ai/daily-04-jam-kirim.png)

1. Di bahagian **Waktu hantar (pilihan)** ("Jam kirim (opsional)" dalam tangkapan skrin), klik butang **+ Tambah waktu hantar** ("+ Tambah jam kirim").
2. Tentukan julat waktu yang dibenarkan (contohnya dari `09:00` hingga `20:00`).
3. Jika tempoh menunggu tamat pada waktu malam, sistem akan menahan mesej itu dan menghantarnya apabila waktu hantar bermula pada hari berikutnya.

---

## 5. Menyimpan Tetapan dan Menghidupkan Automasi

1. Skrol ke bahagian paling bawah borang dan klik butang biru **Simpan**.
2. Kembali ke kad **Mesej susulan** di tab Automasi.
3. Klik suis di sebelah kanan kad sehingga statusnya **Aktif**.
4. Agent AI akan memantau tempoh senyap dalam chat secara automatik dan menghantar mesej susulan mengikut jadual yang anda tetapkan.

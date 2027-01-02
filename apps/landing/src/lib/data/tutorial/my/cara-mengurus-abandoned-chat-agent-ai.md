---
id: 24
slug: "cara-mengurus-abandoned-chat-agent-ai"
title: "Cara Mengurus Chat yang Terbiar (Abandoned Chat) Agent AI"
description: "Panduan mengesan prospek yang berhenti membalas chat dan memindahkan mereka secara automatik ke senarai kenalan untuk susulan."
category: "Agent AI"
duration: "3 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-mengurus-abandoned-chat-agent-ai/"
---

Dalam urusan jualan di WhatsApp, bakal pelanggan kerap berhenti membalas di tengah perbualan. Contohnya, selepas ditanya alamat penghantaran atau butiran pesanan. Keadaan ini dipanggil **Chat yang terbiar** (_Abandoned chat_).

Dengan ciri ini, Agent AI mengesan pelanggan yang senyap melebihi tempoh tertentu, kemudian memindahkan mereka secara automatik ke senarai khas. Pasukan jualan anda boleh menghubungi mereka semula (_re-engagement_).

## Prasyarat

✅ Senarai untuk menyimpan prospek yang tertangguh (contoh: `Follow-up Abandoned Chat`) sudah dicipta di menu **Management** > **List**.

✅ Akaun anda mempunyai akses ke instance WhatsApp di portal Wajom.

---

## 1. Mencari Kad Chat yang Terbiar

1. Buka menu **Agent AI** di portal Wajom, kemudian klik tab **Automasi** ("Automation").
2. Skrol ke bawah sehingga anda jumpa kad **Chat yang terbiar** ("Chat yang terabaikan" dalam tangkapan skrin). Penerangannya berbunyi _"Pelanggan yang tidak membalas dalam tempoh tertentu dipindahkan ke senarai kenalan supaya anda boleh menghubungi mereka semula."_
3. Klik butang **Tetapkan** pada kad itu untuk membuka borang tetapan. Selepas borang dibuka, butang yang sama bertukar menjadi **Tutup tetapan**, seperti dalam kotak merah di bawah ("Tutup pengaturan").

![Kad Chat yang terbiar dan butang tetapannya](/images/agent-ai/abandoned-01-card.png)

1. Jika belum ada peraturan, klik butang **+ Tambah peraturan** untuk membuat peraturan baharu (_Peraturan 1_).

---

## 2. Menetapkan Peraturan Pengesanan dan Pemindahan Kenalan

Borang peraturan akan dibuka di bawah kad:

![Borang peraturan Chat yang terbiar](/images/agent-ai/abandoned-02-rule-card.png)

Lengkapkan perkara berikut:

1. **Selepas berapa jam tanpa balasan** ("Setelah berapa jam tanpa balasan" dalam tangkapan skrin):
   Masukkan tempoh senyap yang menjadi ukuran (1 hingga 8760 jam, disyorkan `2` hingga `6` jam). Jika pelanggan tidak membalas mesej terakhir melebihi tempoh ini, sistem akan memindahkan kenalan itu.
2. **Pindahkan ke senarai** ("Pindahkan ke daftar"):
   Pilih senarai yang akan menyimpan prospek tertangguh ini (contoh: `Prospek Tergantung` atau `Susulan Pasukan Jualan`).
3. **Kecualikan kenalan dalam senarai ini (pilihan)** ("Kecualikan kontak di daftar ini (opsional)"):
   Pilih senarai kenalan yang tidak boleh dipindahkan (contohnya `Pelanggan VIP` atau `Sudah Bayar`, supaya mereka tidak diganggu).
4. **Catatan (pilihan)** ("Catatan (opsional)"):
   Tambah catatan dalaman untuk pasukan anda.
5. **Buang daripada senarai lama semasa dipindahkan** ("Hapus dari daftar lama saat dipindahkan"):
   Tandakan pilihan ini jika anda mahu nombor itu dibuang secara automatik daripada senarai lama selepas berjaya dipindahkan ke senarai sasaran.
6. Klik butang biru **Simpan**.

---

## 3. Menghidupkan Suis Automasi

1. Di tab Automasi, semak semula kad **Chat yang terbiar**.
2. Klik suis di sebelah kanan kad sehingga statusnya **Aktif**.
3. Mulai sekarang, prospek yang tidak menyambung perbualan akan dikumpulkan secara automatik dalam senarai sasaran. Anda boleh menghubungi mereka semula dengan broadcast berjadual atau mesej sequence yang berisi tawaran khas.

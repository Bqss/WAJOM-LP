---
title: "Cara latih Agent AI WhatsApp ikut gaya bahasa bisnes anda"
description: "Panduan cara latih Agent AI WhatsApp di Wajom: tetapkan persona, susun knowledge tepat, masukkan contoh dialog dan uji di Playground supaya tidak robotik."
date: "2026-12-21"
updated: "2027-01-02"
category: "Agent AI"
author: "Wajom Team"
cover: "/covers/wajom/cara-latih-agent-ai-gaya-bahasa-anda.webp"
coverAlt: "Ayat kaku \"Produk tersebut masih tersedia.\" dipotong dan diganti dengan balasan mesra \"Ada lagi kak! Nak saya simpankan satu?\""
featured: false
popular: false
---

Cara latih Agent AI WhatsApp supaya tidak kedengaran seperti robot ialah dengan memberi empat perkara yang jelas: persona yang menggambarkan gaya komunikasi anda, pangkalan pengetahuan (Knowledge) yang padat dan terkini, contoh dialog sebenar pelanggan Malaysia, serta peraturan handover yang tegas. Tanpa empat asas ini, AI cenderung memberi jawapan terlalu panjang dan berbunyi seperti risalah umum.

Anda mungkin sudah ada gaya layanan yang mesra di WhatsApp. Tetapi jika Agent AI hanya diberi nama produk dan harga, ia tidak tahu cara anda berbual dengan pembeli butik di Bangi atau prospek hartanah di Ipoh.

## Sebelum mula cara latih Agent AI WhatsApp: punca jawapan kaku

Jika jawapan ujian anda terasa pelik atau terlalu formal, selalunya ia berpunca daripada salah satu kekurangan ini:

- Tiada had panjang jawapan, menyebabkan AI menulis lima perenggan untuk soalan ringkas.
- Tiada panduan panggilan pelanggan seperti "sis", "puan", "tuan" atau nama pendek.
- Knowledge bercampur aduk antara harga lama, nota dalaman dan promosi yang sudah tamat.
- Tiada arahan jelas bila AI perlu berhenti menerangkan dan memanggil admin manusia.

## Langkah 1: Tentukan persona yang spesifik

Persona ialah watak dan sempadan kerja Agent AI anda. Tulis dalam ayat yang ringkas dan mudah difahami. Pecahkan kepada tiga bahagian:

- **Identiti dan peranan:** Contohnya, "Anda ialah pembantu khidmat pelanggan untuk Butik Seri Ayu di Shah Alam. Tugas anda membantu pelanggan memilih saiz, menerangkan harga dan kos pos."
- **Nada dan panjang jawapan:** Contohnya, "Guna Bahasa Melayu Malaysia yang santai dan sopan. Panggil pelanggan 'sis' atau 'puan'. Hadkan setiap balasan kepada 2 hingga 3 ayat pendek, dan tanya maksimum satu soalan sahaja di hujung mesej."
- **Batasan tegas:** Contohnya, "Jangan reka diskaun sendiri. Jangan sebut harga atau warna yang tiada dalam Knowledge. Jika tidak pasti, maklumkan anda akan semak dengan admin."

Anda boleh merujuk susun atur borang persona di tutorial [cara tetapkan persona dan gaya jawapan Agent AI](https://wajom.co/tutorials/cara-mengatur-persona-gaya-chat-agent-ai).

## Langkah 2: Susun Knowledge mengikut topik, bukan lambakan fail

Kualiti maklumat dalam Knowledge jauh lebih penting daripada jumlah perkataan. Apabila anda memuat naik dokumen panjang yang penuh dengan nota tidak berkaitan, penggunaan token meningkat dan risiko jawapan bercanggah juga bertambah.

Susun Knowledge anda kepada bahagian bertopik yang bersih:

1. Senarai produk atau pakej berserta harga RM terkini.
2. Maklumat penghantaran, tempoh siap atau lokasi kedai.
3. Polisi penting seperti pertukaran saiz, deposit atau tempoh jaminan.
4. Soalan lazim (FAQ) yang benar-benar kerap ditanya pelanggan setiap minggu.

Rujuk panduan [cara mengatur Knowledge Agent AI](https://wajom.co/tutorials/cara-mengatur-knowledge-agent-ai) untuk memahami had kapasiti token dan cara menyusun bahagian bertopik dengan kemas.

## Langkah 3: Masukkan contoh dialog sebenar untuk objection biasa

Contoh daripada sejarah chat anda sendiri membantu AI mengikut rentak ayat anda. Buang nama dan butiran peribadi pelanggan dahulu. Tidak perlu banyak; sediakan empat hingga lima pasangan dialog yang mewakili soalan paling kritikal:

| Situasi pelanggan | Arah jawapan yang anda mahu | Perkara yang perlu dielakkan |
| --- | --- | --- |
| "Mahal sangat la" | Akui bajet pelanggan, terangkan nilai utama atau cadangkan pakej asas | Terus bagi diskaun atau berhujah panjang |
| "Boleh pos hari ini?" | Nyatakan waktu cut-off pos dengan jelas (contohnya sebelum jam 2 petang) | Berjanji tanpa merujuk jadual sebenar |
| "Nanti saya fikir dulu" | Beri ruang dengan sopan dan tanya jika ada bahagian kurang jelas | Mendesak pelanggan buat keputusan segera |
| "Barang saya sampai rosak" | Mohon maaf ringkas dan terus aktifkan handover kepada admin | Minta pelanggan ulang cerita berkali-kali |

Contoh pasangan dialog yang boleh diletakkan dalam arahan:

> **Pelanggan:** Boleh kurang sikit tak harga pakej katering ni?
>
> **Agent AI:** Terima kasih sebab tanya. Harga RM18 seorang ini sudah termasuk peralatan hidangan dan staf pramusaji. Kalau bajet tuan lebih rendah, kami ada pakej asas RM15 seorang tanpa pramusaji. Nak saya kongsikan menunya?

## Langkah 4: Tetapkan peraturan handover sebelum diaktifkan

Agent AI tidak perlu mengendalikan semua perbualan sampai habis. Dalam tab Automasi Agent AI Wajom, aktifkan **Panggil admin** untuk kes sensitif seperti aduan, rundingan harga pukal atau permintaan bercakap dengan staf, dan aktifkan **Fallback handover** jika soalan tiada dalam Knowledge.

Dengan cara ini, apabila pelanggan sudah bersedia membayar atau memerlukan keputusan manusia, admin menerima notifikasi di WhatsApp. Tandakan **Hentikan ejen sementara untuk pelanggan ini** supaya bot tidak membalas semasa admin mengambil alih.

## Langkah 5: Uji di Playground dan halusi melalui Trace

Jangan terus lepaskan Agent AI kepada semua prospek iklan tanpa ujian. Gunakan **Playground** di Wajom untuk mensimulasikan 10 soalan paling kerap, termasuk soalan perangkap seperti bertanya produk yang tidak anda jual atau menaip dalam bahasa rojak. Ujian di Playground menggunakan baki token AI seperti chat biasa.

Selepas diaktifkan selama seminggu, buka tab Trace untuk membaca perbualan sebenar dan perbaiki satu kekurangan pada satu masa. Baca panduan [cara baca laporan Trace Agent AI](/post/cara-baca-laporan-trace-agent-ai) untuk rutin semakan mingguan, atau lihat bagaimana Agent AI digunakan oleh kedai online dalam artikel [chatbot AI WhatsApp kedai online](/post/chatbot-ai-whatsapp-kedai-online).

Jika anda mahu melatih Agent AI pertama anda, daftar [trial percuma Wajom](https://portal.wajom.co/register) selama 7 hari, termasuk 10,000 token AI, dan uji jawapannya di Playground.

## Soalan lazim

### Berapa lama masa diambil untuk melatih Agent AI di Wajom?

Ia bergantung pada bahan anda. Jika senarai harga, polisi dan 10 hingga 15 soalan lazim sudah siap, anda boleh terus mengisi Persona dan Knowledge, kemudian menguji di Playground. Peringkat yang mengambil masa ialah membaiki jawapan selepas melihat chat sebenar.

### Bolehkah Agent AI ikut gaya bahasa santai seperti guna "sis", "tuan" atau "okay"?

Boleh. Anda hanya perlu nyatakan secara jelas dalam tetapan Persona tentang panggilan pilihan, tahap kesantaian bahasa dan sertakan beberapa contoh ayat yang biasa anda gunakan sendiri di WhatsApp.

### Apa perlu buat jika harga produk atau promosi berubah?

Buka semula bahagian Knowledge yang berkaitan di portal Wajom, kemas kini angka harga atau padam promosi lama, simpan perubahan, dan uji satu soalan harga di Playground untuk memastikan AI terus menggunakan maklumat terbaharu.

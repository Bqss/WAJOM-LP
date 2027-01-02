---
title: "Cara baca laporan Trace Agent AI untuk perbaiki jawapan"
description: "Panduan membaca laporan Trace Agent AI dan tab Analitik di Wajom untuk mengesan balasan sandaran, memantau penggunaan token dan memperbaiki skrip AI."
date: "2026-12-10"
updated: "2027-01-02"
category: "Agent AI"
author: "Wajom Team"
cover: "/covers/wajom/cara-baca-laporan-trace-agent-ai.webp"
coverAlt: "Senarai Trace dengan tiga soalan pelanggan: dua berstatus Dibalas, dan soalan tukar size berstatus Balasan sandaran."
featured: false
popular: false
---

Laporan Trace Agent AI di Wajom ialah rekod masa nyata (real-time) bagi setiap mesej WhatsApp yang diterima dan diproses oleh Agent AI, termasuk status balasan, masa balas, penggunaan token serta sebab di sebalik setiap jawapan. Dengan menyemak Trace bersama tab Analitik setiap minggu, anda boleh mengesan soalan yang gagal dijawab dan membetulkan Knowledge atau arahan Persona sebelum menjejaskan jualan.

Agent AI yang menjawab dengan baik pada minggu pertama masih perlu dipantau. Perubahan kecil pada stok, promosi baharu atau gaya soalan pelanggan boleh menyebabkan jawapan AI mula tersasar.

## Kenapa angka ringkasan sahaja tidak mencukupi

Tab **Analitik** di Wajom memberi gambaran besar bagi tempoh 24 jam, 7 hari atau 30 hari: jumlah chat dikendalikan, bilangan mesej dibalas, dilangkau atau gagal, purata masa balas, pelanggan unik serta pecahan penggunaan token (termasuk kadar **Cache hit** yang membantu menjimatkan kos token).

Namun angka sahaja tidak memberitahu punca. Jika anda nampak 12 mesej berstatus **Balasan sandaran** atau **Dilangkau** minggu ini, anda perlu membuka tab **Jejak (Trace)** untuk membaca perbualan sebenar dan memahami apa yang berlaku.

## Maksud setiap status dalam laporan Trace Agent AI

Apabila anda membuka menu Trace di portal Wajom, gunakan penapis **Status**, nombor **Kenalan** atau julat **Tarikh** untuk terus fokus kepada rekod yang penting. Berikut ialah maksud setiap status yang dipaparkan:

| Status di Trace | Apa yang berlaku | Tindakan yang disarankan |
| --- | --- | --- |
| Dibalas | Agent AI berjaya menjawab mesej pelanggan seperti biasa | Semak sampel rawak untuk pastikan nada kekal sopan dan tepat |
| Balasan sandaran | AI tidak menemui jawapan dalam Knowledge atau berlaku isu pemprosesan | Baca soalan pelanggan dan tambah maklumat yang kurang ke dalam Knowledge |
| Dilangkau | Bot sengaja tidak membalas (luar waktu kerja, kenalan dikecualikan atau chat sedang dijeda) | Sahkan tetapan waktu kerja dan senarai pengecualian memang betul, dan admin sudah menyambung chat yang dijeda |
| Dihentikan | Balasan dihentikan oleh seseorang sebelum siap | Pastikan ada staf yang membalas pelanggan tersebut |
| Gagal | Berlaku masalah teknikal semasa penghantaran mesej | Semak status sambungan nombor WhatsApp di Instance Info |
| Diproses | Mesej masih menunggu giliran | Tunggu sebentar, kemudian semak semula |

## Cara semak butiran penaakulan dan penggunaan token

Satu kelebihan utama jadual Trace ialah anda boleh mengklik mana-mana baris perbualan untuk membuka panel butiran di sebelah. Di situ anda akan melihat:

1. **Mesej asal pelanggan:** Baca tepat apa yang pelanggan taip, termasuk singkatan atau bahasa rojak tempatan.
2. **Konteks penaakulan (reasoning) dan memori:** Lihat bagaimana AI membuat keputusan jawapan dan fakta memori mana yang dirujuknya.
3. **Masa balas (latency):** Contohnya `1.8s`, bagi memastikan pelanggan tidak menunggu terlalu lama.
4. **Token digunakan:** Jumlah baki token yang ditolak untuk balasan tersebut. Jika satu jawapan menggunakan token terlalu tinggi, semak sama ada Knowledge anda terlalu panjang atau mengandungi teks lama yang tidak perlu.

Untuk panduan navigasi skrin demi skrin, anda boleh merujuk tutorial [cara semak rekod Trace dan analitik token Agent AI](https://wajom.co/tutorials/cara-melihat-rekod-trace-agent-ai).

## Empat corak masalah yang kerap ditemui dalam Trace

Semasa membaca rekod Trace, cari empat corak ini dahulu:

- **Jawapan terlalu panjang:** Pelanggan cuma tanya "Buka hari Ahad ke?", tetapi AI membalas tiga perenggan termasuk sejarah syarikat. Penyelesaiannya: ketatkan arahan panjang jawapan dalam Persona.
- **Maklumat lapuk dalam Knowledge:** Promosi hujung bulan sudah tamat tetapi AI masih menyebut diskaun RM20 kerana baris lama belum dipadam daripada Knowledge.
- **AI meneka soalan di luar skop:** Pelanggan bertanya polisi penghantaran ke Singapura yang tiada dalam nota, tetapi AI tetap cuba menjawab. Penyelesaiannya: tulis dalam Persona bahawa ia tidak boleh meneka, tambah maklumat yang kurang, dan aktifkan Fallback Handover untuk soalan yang tidak dapat dijawab.
- **Kadar Cache hit rendah atau baki token cepat susut:** Rujuk tab Analitik untuk melihat purata token setiap balasan dan kemaskan susunan Knowledge agar lebih padat dan bertopik.

## Rutin semakan 20 minit setiap minggu

Anda tidak perlu membaca semua ratusan mesej. Gunakan rutin ringkas ini bersama admin anda setiap Jumaat atau Isnin pagi:

1. Tapis Trace kepada status **Balasan sandaran** dan **Gagal** bagi 7 hari terakhir.
2. Pilih 5 perbualan **Dibalas** secara rawak, terutamanya yang berakhir dengan pelanggan senyap.
3. Kenal pasti satu atau dua pembetulan sahaja (contohnya tambah satu soalan lazim tentang caj COD atau pendekkan ayat sapaan).
4. Simpan perubahan, kemudian uji semula soalan yang sama di **Playground** untuk memastikan jawapannya sudah betul. Rujuk panduan [cara guna Playground Agent AI](https://wajom.co/tutorials/simulasi-playground-agent-ai).

Jika anda mendapati punca utama ialah gaya bahasa yang masih kedengaran kaku, ikuti langkah penambahbaikan dalam artikel [cara latih Agent AI WhatsApp](/post/cara-latih-agent-ai-gaya-bahasa-anda). Anda juga boleh menyemak semula semua keupayaan pemantauan di halaman [ciri-ciri Wajom](https://wajom.co/features) atau mula mencuba melalui [portal Wajom](https://portal.wajom.co/register).

## Soalan lazim

### Bolehkah saya cari rekod Trace untuk satu nombor pelanggan sahaja?

Boleh. Di bahagian penapis atas halaman Trace, masukkan nombor WhatsApp pelanggan tersebut di ruangan Kenalan dan klik Guna untuk melihat sejarah pemprosesan bagi nombor itu sahaja.

### Kenapa sesetengah mesej berstatus Dilangkau walaupun Agent AI aktif?

Status Dilangkau bermaksud ejen sengaja tidak membalas mengikut peraturan yang anda tetapkan sendiri, contohnya mesej masuk di luar waktu operasi, nombor tersebut berada dalam senarai dikecualikan, atau perbualan sedang dijeda.

### Bagaimana tab Analitik membantu saya menganggar kos token AI?

Tab Analitik memaparkan jumlah baki token yang ditolak serta purata token bagi setiap balasan dalam tempoh 24 jam, 7 hari atau 30 hari. Dengan angka purata itu, anda boleh menganggar bila masa sesuai untuk menambah baki token sebelum ia habis.

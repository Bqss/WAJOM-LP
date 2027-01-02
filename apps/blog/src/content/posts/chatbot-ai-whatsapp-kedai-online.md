---
title: "Chatbot AI WhatsApp kedai online: cara pilih dan guna"
description: "Panduan chatbot AI WhatsApp kedai online di Malaysia: beza bot kata kunci dan Agent AI, contoh perbualan butik serta cara serah chat kepada staf."
date: "2027-01-01"
category: "Agent AI"
author: "Wajom Team"
cover: "/covers/wajom/chatbot-ai-whatsapp-kedai-online.webp"
coverAlt: "Pelanggan menghantar gambar baju hijau dan bertanya \"ni brp? ada M?\", lalu chatbot membalas harga RM59 dan size M masih ada."
featured: true
popular: true
---

Chatbot AI WhatsApp kedai online ialah pembantu automatik berasaskan kecerdasan buatan yang memahami soalan pelanggan dalam bahasa harian Malaysia, merujuk maklumat produk anda dan membalas di WhatsApp selama 24 jam. Berbeza dengan bot menu bernombor biasa, ia mampu melayan soalan campuran Melayu-Inggeris, mengingati maklumat pelanggan serta memanggil staf manusia apabila melibatkan aduan atau bayaran.

Walaupun harga, carta saiz dan kos pos sudah ada pada kapsyen Instagram atau TikTok, pembeli tetap bertanya semula di WhatsApp. Jika anda seorang sahaja mengurus pembungkusan, kurier dan mesej pelanggan, mudah sekali ada chat yang terlepas pandang.

## Beza bot kata kunci biasa dengan chatbot AI WhatsApp kedai online

Bot menu ("Tekan 1 untuk harga, Tekan 2 untuk stok") berfungsi selagi pelanggan mengikut menu. Apabila pelanggan menaip ayat sendiri, perbezaan antara bot biasa dan Agent AI menjadi jelas.

| Ciri | Bot kata kunci biasa | Chatbot AI (seperti Agent AI Wajom) |
| --- | --- | --- |
| Cara faham soalan | Perlu kata kunci atau nombor tepat | Faham ayat santai, ejaan ringkas dan bahasa rojak |
| Sumber maklumat | Skrip tetap yang ditulis satu per satu | Baca pangkalan pengetahuan (FAQ, senarai harga, SOP) dan Google Sheets |
| Ingatan perbualan | Tidak ingat mesej minggu lepas | Ada memori pelanggan untuk sambung konteks |
| Bila soalan di luar skop | Diam atau ulang menu yang sama | Boleh panggil admin secara automatik melalui Human Handover |
| Sesuai untuk | Jawapan ringkas seperti lokasi atau pautan katalog | Kedai online dengan banyak SKU, variasi saiz, promosi dan soalan bertindih |

Kedua-duanya ada tempat masing-masing. Untuk kedai yang hanya menjual satu produk dengan harga tetap, bot biasa sudah memadai. Tetapi bagi butik pakaian, kedai produk bayi, penjual makanan sejuk beku atau kedai gajet yang mempunyai puluhan pilihan, chatbot AI lebih selesa untuk pelanggan.

## Apa yang chatbot AI boleh uruskan untuk kedai online anda

Apabila dilatih dengan data yang kemas, chatbot AI boleh mengambil alih sebahagian besar perbualan berulang setiap hari:

1. **Cadangan produk dan saiz:** Pelanggan tanya "tinggi 158cm berat 60kg sesuai saiz apa?" dan AI merujuk jadual saiz dalam pangkalan pengetahuan anda.
2. **Semakan harga, kombo dan kos pos:** AI menerangkan harga satu unit, harga kombo jimat serta beza caj penghantaran Semenanjung berbanding Sabah dan Sarawak.
3. **Semakan data dari Google Sheets atau sistem lain:** Melalui integrasi Google Sheets atau Custom Action (REST API dan webhook) di Wajom, Agent AI boleh menyemak rekod stok atau status tempahan tanpa staf perlu menyalin secara manual.
4. **Simpan prospek ke senarai secara automatik:** Dengan ciri **AI Add to List**, setiap pelanggan baharu yang bertanya tentang kategori produk tertentu boleh dimasukkan terus ke senarai khusus untuk susulan kemudian.
5. **Urus chat yang senyap:** Jika pelanggan berhenti membalas sebelum membuat pesanan, **Mesej susulan** boleh menghantar peringatan sopan dalam julat waktu yang anda pilih, manakala **Chat yang terbiar** memindahkan mereka ke senarai khas untuk dihubungi semula.

## Contoh perbualan chatbot AI untuk butik online

Contoh rekaan ini menunjukkan rupa perbualan apabila persona dan knowledge disusun dengan betul:

> **Pelanggan:** Sis, baju kurung sulam warna sage green saiz L ada lagi tak? Kalau pos ke Kuching berapa hari sampai?
>
> **Agent AI:** Hai sis, terima kasih sebab tanya. Untuk Baju Kurung Sulam warna Sage Green, harga RM159 sepasang. Penghantaran ke Kuching biasanya ambil masa 3 hingga 5 hari bekerja dengan caj pos RM15. Nak saya semakkan baki stok saiz L dulu?
>
> **Pelanggan:** Boleh, nak pakai hujung minggu depan. Boleh tukar saiz ke kalau ketat?
>
> **Agent AI:** Boleh tukar saiz dalam masa 7 hari selepas barang diterima, asalkan tag masih ada dan belum dibasuh ya. Saya sambungkan kepada admin kami sekarang untuk sahkan baki stok saiz L dan bantu proses tempahan sis.

Perhatikan dua perkara penting: jawapannya pendek (dua hingga tiga ayat sahaja) dan AI tahu bila perlu menyerahkan perbualan kepada admin supaya pelanggan tidak terkandas.

## Lima perkara wajib semak sebelum pilih chatbot AI WhatsApp

Jangan memilih sistem semata-mata kerana iklan yang menjanjikan jualan berganda dalam semalaman. Nilai platform berdasarkan keperluan operasi harian anda:

- **Sokongan Bahasa Melayu Malaysia yang semula jadi:** Uji sendiri sama ada AI mampu membalas dalam Bahasa Melayu tempatan yang mesra, bukan bahasa terlalu baku atau terjemahan pelik.
- **Ada ruang ujian (Playground):** Sebelum menghidupkan AI pada nombor utama, anda perlu ruang simulasi untuk menguji soalan sukar seperti pelanggan meminta diskaun atau mengadu barang rosak. Wajom menyediakan **Playground** untuk ujian ini.
- **Boleh semak log jawapan (Trace):** Anda mesti boleh membaca semula apa yang AI jawab dan kenapa ia menjawab begitu. Ciri **Trace** dan **Analitik** di Wajom memaparkan log setiap mesej, masa balas dan penggunaan token.
- **Kawalan serahan kepada manusia (Handover):** Pastikan bot boleh dihentikan sementara apabila admin mengambil alih, supaya pelanggan tidak menerima dua jawapan berbeza. Di Wajom, tandakan pilihan **Hentikan ejen sementara untuk pelanggan ini**.
- **Struktur kos yang telus:** Fahami kos langganan bulanan dan kos token AI. Di Wajom, pelan bermula RM49 sebulan untuk 1 nombor WhatsApp (RM89 untuk 3 nombor, RM149 untuk 5 nombor) dan semua ciri termasuk Agent AI tersedia dalam setiap pelan, manakala token AI ditambah mengikut penggunaan (contohnya 500,000 token dengan harga RM20).

## Cara sediakan Agent AI Wajom untuk kedai online dalam 5 langkah

Anda tidak memerlukan kemahiran pengaturcaraan untuk mula memasang chatbot AI bagi kedai online anda.

1. **Sambungkan nombor WhatsApp:** Daftar di [portal Wajom](https://portal.wajom.co/register) dan pautkan nombor kedai melalui kod QR atau pairing code.
2. **Tulis persona yang jelas:** Nyatakan nama kedai, panggilan pelanggan (contohnya sis, puan atau encik), had panjang jawapan dan larangan seperti "jangan beri diskaun sendiri". Rujuk panduan [cara latih Agent AI WhatsApp](/post/cara-latih-agent-ai-gaya-bahasa-anda).
3. **Isi Knowledge yang kemas:** Susun maklumat mengikut topik seperti senarai produk, harga, carta saiz, kadar pos dan polisi pertukaran. Elakkan menampal nota lama atau harga promosi yang sudah tamat. Anda boleh ikut tutorial [cara mengatur Knowledge Agent AI](https://wajom.co/tutorials/cara-mengatur-knowledge-agent-ai).
4. **Tetapkan Handover kepada admin:** Masukkan nombor WhatsApp staf yang bertugas dan nyatakan situasi wajib panggil admin seperti aduan barang rosak, permintaan bayaran pukal atau soalan di luar pengetahuan.
5. **Uji di Playground dan pantau di Trace:** Cuba tanya 10 soalan paling kerap daripada pelanggan anda. Selepas diaktifkan, luangkan 15 minit seminggu membaca [laporan Trace Agent AI](/post/cara-baca-laporan-trace-agent-ai) untuk memperhalusi jawapan.

Jika anda mahu mencuba dahulu sebelum melanggan pelan bulanan, trial percuma Wajom (RM0) memberi akses 7 hari atau sehingga kuota 100 mesej, 5 auto reply, 1 nombor dan 10,000 token AI digunakan. Maklumat penuh semua ciri boleh dilihat di halaman [ciri-ciri Wajom](https://wajom.co/features).

## Soalan lazim

### Bolehkah chatbot AI WhatsApp membaca gambar resit atau soalan gambar produk?

Ya, jika pilihan **Baca gambar** dihidupkan di tab Tetapan Agent AI. Anda boleh mengujinya dengan memuat naik gambar di Playground. Untuk resit bayaran, tetapkan handover supaya admin tetap menyemak wang masuk.

### Berapa kos guna chatbot AI WhatsApp untuk kedai online kecil?

Di Wajom, pelan 1 nombor WhatsApp berharga RM49 sebulan (atau RM499 setahun) dan sudah merangkumi semua ciri termasuk Agent AI, Smart Campaign dan Auto follow-up. Akaun baharu mendapat 10,000 token AI. Selepas itu, anda menambah token mengikut jumlah perbualan, bermula RM20 untuk 500,000 token.

### Adakah chatbot AI boleh jawab dalam bahasa rojak atau Bahasa Inggeris?

Boleh. Di tab Persona, pilih bahasa balasan **Automatik (ikut bahasa pelanggan)** atau tetapkan Bahasa Melayu sahaja. Terangkan juga gaya santai yang anda mahu dalam arahan tingkah laku, kemudian uji dengan beberapa ayat rojak.

### Apa berlaku jika pelanggan tanya soalan yang tiada dalam senarai FAQ saya?

Jika anda mengaktifkan Fallback Handover (panggil admin apabila ejen tidak dapat menjawab), pelanggan menerima mesej yang anda tulis sendiri (contohnya "kami semak dengan staf dahulu ya") dan admin menerima notifikasi di WhatsApp.

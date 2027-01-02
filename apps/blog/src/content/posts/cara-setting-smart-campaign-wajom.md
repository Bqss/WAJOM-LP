---
title: "Cara setting Smart Campaign Wajom untuk follow-up automatik"
description: "Panduan cara setting Smart Campaign Wajom: susun langkah mesej, pilih waktu hantar, guna variasi teks, kawal jeda dan pantau Jejak penghantaran."
date: "2027-01-02"
category: "Tutorial"
author: "Wajom Team"
cover: "/covers/wajom/cara-setting-smart-campaign-wajom.webp"
coverAlt: "Tiga langkah Smart Campaign: Selamat datang selepas 5 minit, Testimoni 1 hari kemudian, dan Tawaran istimewa pukul 8:00 malam."
featured: true
popular: true
---

Cara setting Smart Campaign Wajom ialah dengan memilih senarai kenalan, menyusun urutan langkah mesej, menetapkan waktu penghantaran (jeda, masa tetap atau tarikh tepat), menyemak draf, lalu menghidupkan suis Aktif. Setiap Smart Campaign bermula sebagai draf dan tidak menghantar sebarang mesej sebelum anda mengaktifkannya. Selepas aktif, setiap kenalan baharu yang masuk ke senarai didaftarkan secara automatik.

Smart Campaign menggantikan Evergreen Campaign dan Loop Message lama dalam satu tempat. Daripada mengingati bila perlu menghantar mesej Hari 1, Hari 3 dan Hari 7 kepada puluhan prospek berbeza, anda susun aliran kerja sekali sahaja dan biarkan setiap kenalan mengikut jadual mereka sendiri.

## Bila Smart Campaign paling sesuai digunakan

Smart Campaign sesuai untuk sebarang situasi yang memerlukan sentuhan berperingkat, bukan sekadar satu mesej promosi sekali lalu:

- Menyambut prospek baharu yang masuk dari Google Form, iklan atau senarai CSV.
- Menyusuli prospek yang sudah menerima katalog atau sebut harga tetapi belum membuat keputusan.
- Menghantar siri peringatan bayaran atau jadual kelas kepada peserta yang mendaftar.
- Memastikan seluruh pasukan jualan menggunakan urutan mesej yang seragam.

Satu senarai kenalan juga boleh mempunyai lebih daripada satu Smart Campaign, contohnya satu kempen untuk ucapan selamat datang dan satu lagi untuk kempen bermusim.

## Langkah demi langkah cara setting Smart Campaign Wajom

Pastikan nombor WhatsApp anda sudah bersambung di portal Wajom dan anda sudah mencipta sekurang-kurangnya satu senarai (List) kenalan.

### 1. Buka Smart Campaign dan tambah langkah pertama

Pilih senarai kenalan sasaran di portal Wajom, kemudian klik ikon bintang berkilau berlabel **Smart Campaign** di atas senarai kenalan dan tekan **Tambah langkah**. Tulis mesej anda dalam editor, sertakan gambar, video atau PDF jika perlu (satu langkah menyokong sehingga 10 mesej berturut-turut), dan semak rupanya pada kotak **Pratonton**.

### 2. Guna nama kenalan dan variasi ayat (spintax)

Untuk mengelakkan mesej kelihatan kaku dan serupa sepenuhnya bagi setiap penerima, gunakan dua alat di bawah editor:

- **Pemboleh ubah `[name]` dan `[phone]`:** Memasukkan nama kenalan secara automatik apabila mesej dihantar.
- **Variasi `{A|B}` (spintax):** Contohnya `{Hai|Salam|Selamat pagi} [name], terima kasih sebab hubungi kami.` Sistem akan memilih satu variasi secara rawak bagi setiap penerima.

### 3. Pilih waktu hantar yang sesuai

Untuk langkah pertama, kiraan masa bermula sejak kenalan didaftarkan ke kempen. Untuk langkah seterusnya, kiraan bermula selepas langkah sebelumnya selesai. Ada tiga pilihan waktu hantar:

| Pilihan waktu hantar | Cara ia berfungsi | Contoh penggunaan praktikal |
| --- | --- | --- |
| Jeda | Tunggu tempoh tertentu (minit, jam, hari atau minggu) | Hantar mesej pengenalan 5 minit selepas prospek masuk senarai |
| Masa tetap | Hantar pada slot jam, harian, mingguan atau bulanan berikutnya | Hantar tip produk pada jam 8 malam berikutnya |
| Tarikh tepat | Hantar pada satu tarikh dan masa tertentu sahaja | Pengumuman stok baharu pada 1 Februari, jam 9:00 pagi |

### 4. Susun 3 hingga 5 langkah dahulu

Walaupun satu Smart Campaign menyokong sehingga 50 langkah, untuk kempen pertama cukup mulakan dengan empat langkah yang jelas:

1. **Langkah 1 (Jeda 5 minit):** Ucap terima kasih dan sahkan apa yang prospek tanya.
2. **Langkah 2 (Jeda 1 hari):** Kongsi satu maklumat berguna seperti perbandingan pakej atau carta saiz.
3. **Langkah 3 (Jeda 2 hari):** Tanya soalan pilihan yang mudah dijawab.
4. **Langkah 4 (Jeda 4 hari):** Peringatan sopan berserta pilihan untuk berhenti.

Anda boleh merujuk [contoh skrip follow up WhatsApp](/post/contoh-skrip-follow-up-whatsapp) jika perlukan ilham ayat yang sedia disalin.

### 5. Laraskan tetapan penghantaran

Buka panel **Tetapan** sebelum mengaktifkan kempen dan semak perkara penting ini:

- **Cara ia berjalan:** Pilih **Sekali lalu** untuk urutan follow-up prospek, atau **Loop selamanya** untuk peringatan berulang (nota: pilihan Tarikh tepat tidak digunakan dalam mod Loop).
- **Zon waktu penghantaran:** Pastikan ditetapkan kepada **UTC+8 Kuala Lumpur**.
- **Maks mesej seminit dan Jeda antara kontak:** Tetapkan kadar yang sederhana dan beri jarak beberapa saat antara setiap kenalan supaya penghantaran tidak terlalu laju.
- **Bila jadual terlepas:** Pilih sama ada mahu **Langkau**, **Hantar susulan** (dengan had setiap kenalan) atau **Jadual semula** sekiranya sambungan WhatsApp terputus sementara.

### 6. Semak draf, aktifkan dan pantau di Jejak penghantaran

Baca semula semua langkah dalam kotak Pratonton untuk memastikan tiada salah ejaan atau harga lama. Setelah yakin, tukar suis daripada **Draf** kepada **Aktif**. Semua kenalan dalam senarai akan didaftarkan secara automatik. Klik **Daftarkan kontak semasa** jika anda mahu mendaftarkan mereka dengan segera.

Selepas kempen berjalan, klik butang **Jejak** untuk membuka **Jejak penghantaran**. Di situ anda boleh melihat status sebenar setiap mesej (Dihantar, Tertunda, Sampai ke peranti, Dibaca, Dilangkau atau Gagal) serta menyemak teks sebenar yang diterima oleh mana-mana kenalan.

Untuk panduan bergambar lengkap bagi setiap butang di skrin, rujuk tutorial [cara setting Smart Campaign](https://wajom.co/tutorials/cara-setting-smart-campaign). Jika anda mahu membina urutan pendidikan jangka panjang, baca juga [Evergreen Campaign WhatsApp](/post/evergreen-campaign-urutan-7-hari).

## Kesilapan biasa semasa setting Smart Campaign

- **Menghantar terlalu rapat dalam satu hari:** Memberi dua atau tiga mesej susulan pada hari yang sama mudah membuat prospek rasa tertekan.
- **Lupa menetapkan zon waktu Malaysia:** Mesej Masa tetap boleh keluar pada jam yang salah.
- **Mencampurkan terlalu banyak tawaran dalam satu mesej:** Fokus kepada satu idea bagi setiap langkah supaya prospek mudah membacanya di skrin telefon.

Mahu cuba membina draf Smart Campaign pertama anda? Anda boleh daftar [trial percuma Wajom](https://portal.wajom.co/register) selama 7 hari (RM0, had 100 mesej) atau bandingkan pelan di halaman [harga Wajom](https://wajom.co/pricing).

## Soalan lazim

### Adakah Smart Campaign terus menghantar mesej sebaik sahaja saya simpan langkah?

Tidak. Setiap Smart Campaign baharu bermula dalam status Draf. Tiada sebarang mesej akan dihantar sehingga anda sendiri menukar suis kepada Aktif.

### Adakah Smart Campaign berhenti sendiri apabila prospek membalas?

Tidak. Urutan diteruskan mengikut jadual walaupun prospek sudah membalas. Keluarkan kenalan itu daripada senarai apabila perbualan sudah bersambung. Jika anda mahu susulan yang berhenti sebaik sahaja pelanggan membalas, gunakan [Mesej susulan Agent AI](https://wajom.co/tutorials/cara-mengatur-pesan-susulan-agent-ai).

### Bolehkah saya import Evergreen Campaign atau Loop Message lama ke dalam Smart Campaign?

Boleh. Di halaman Smart Campaign, gunakan fungsi Import untuk memuat naik fail eksport daripada Evergreen Campaign atau Loop Message lama. Kempen yang diimport juga akan bermula sebagai draf untuk semakan anda dahulu.

### Apa berlaku jika saya matikan suis Aktif buat sementara waktu?

Penghantaran yang sedang tertunda akan ditahan dan akan disambung semula apabila anda menghidupkan kembali suis Aktif tersebut.

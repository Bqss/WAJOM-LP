---
id: 28
slug: "cara-mengintegrasikan-google-sheets-agent-ai"
title: "Cara Menyambungkan Google Sheets dengan Agent AI"
description: "Panduan menyambungkan Google Sheets kepada Agent AI untuk mencari data (Lookup), menambah baris (Append), mengemas kini (Update) dan memadam rekod (Delete)."
category: "Agent AI"
duration: "6 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-mengintegrasikan-google-sheets-agent-ai/"
---

Integrasi **Google Sheets** (*Google Sheets Connector*) membolehkan Agent AI bekerja terus dengan spreadsheet perniagaan anda dalam masa nyata. Semasa membalas mesej pelanggan di WhatsApp, pembantu maya anda boleh mencari data (*lookup/read*), merekod data baharu (*append*), mengemas kini baris (*update*) dan memadam rekod (*delete*) secara automatik.

## Prasyarat

> **Tip**: Akaun Google yang aktif dan mempunyai fail Google Spreadsheet.

> **Tip**: Spreadsheet sudah mempunyai tajuk lajur pada baris pertama (*header row*).

> **Tip**: Akaun anda mempunyai akses ke instance WhatsApp di portal Wajom ([portal.wajom.co](https://portal.wajom.co)).

---

## 1. Memilih Google Sheets di Menu Integrasi

Sebelum menetapkan operasi spreadsheet, buka tetingkap Google Sheets:

1. Buka menu **Agent AI** di portal Wajom ([portal.wajom.co](https://portal.wajom.co)), kemudian klik tab **Integrasi** ("Tools" dalam portal versi Indonesia).
2. Pada kad **Integrasi** di bahagian bawah, klik butang **Tambah Integrasi**.
3. Dalam tetingkap pilihan sambungan data, pilih kad **Google Sheets** (berlabel _Spreadsheet_) yang ditandakan dengan kotak merah:

![Memilih Google Sheets dalam tetingkap pilihan sambungan data](/images/agent-ai/gsheet-01-pilih.png)

---

## 2. Menyambungkan Akaun Google dan Memilih Jenis Operasi

Dalam borang **Tambah Google Sheets**, lihat bahagian **1 Sambungan & Operasi Tool** ("Koneksi & Operasi Tool" dalam tangkapan skrin):

![Menyambungkan akaun Google dan memilih jenis operasi tool](/images/agent-ai/gsheet-02-koneksi-operasi.png)

### Menyambungkan Akaun Google (Google OAuth)

1. Semak bahagian **Akaun Google** ("Akun Google"). Jika belum ada akaun yang disambungkan, klik butang **Sambungkan Google Sheets** ("Hubungkan Google Sheets").
2. Tetingkap pengesahan Google akan dibuka. Log masuk dengan akaun Google anda dan beri kebenaran (*permission*) supaya Wajom boleh mengakses Google Drive & Spreadsheet anda.
3. Selepas berjaya disambungkan, e-mel Google anda akan dipaparkan sebagai akaun aktif.

### Memilih Jenis Operasi Tool

Pilih operasi yang mahu dijalankan oleh bot dalam menu pilihan **Jenis Operasi Tool** ("Tipe Operasi Tool" dalam tangkapan skrin):

* **Lookup / Search**: Mencari dan membaca baris data dalam spreadsheet (contohnya menyemak baki kuota, stok atau harga).
* **Append**: Menambah baris data baharu di bahagian paling bawah spreadsheet (contohnya borang pesanan atau pendaftaran baharu).
* **Update**: Mengemas kini lajur pada baris yang sepadan (contohnya menukar status pembayaran).
* **Delete**: Memadam baris data berdasarkan parameter carian yang unik (contohnya pembatalan tempahan).

Lengkapkan **Nama Integrasi** (contoh: `Semak Kuota Umrah`) dan **Penerangan untuk AI** ("Deskripsi untuk AI") yang menerangkan bila bot perlu memanggil alat ini.

---

## 3. Menambah Integrasi Carian (Jenis Operasi: Lookup / Search)

Gunakan operasi **Lookup / Search** apabila AI perlu mencari atau membaca data daripada spreadsheet:

1. Dalam menu pilihan **Jenis Operasi Tool**, pilih **Lookup / Search**.
2. **Parameter Input AI**: Klik butang **Tambah Parameter** untuk menentukan data yang mesti dikumpulkan oleh AI daripada perbualan pelanggan (contohnya parameter `nama_pakej` dan `bulan_pelepasan`).
3. **Mapping Lajur & Syarat** ("Mapping Kolom & Kondisi" dalam tangkapan skrin): Padankan setiap parameter input dengan lajur spreadsheet, kemudian tetapkan **Syarat Filter Carian (Where Clause)** ("Kondisi Filter Pencarian (Where Clause)") dengan butang **+ Filter**:

![Menambah parameter input AI, mapping lajur dan syarat filter Lookup](/images/agent-ai/gsheet-03-operasi-lookup.png)

* Lajur `Pakej` sama dengan parameter `nama_pakej`.
* Lajur `Bulan` sama dengan parameter `bulan_pelepasan`.

---

## 4. Menentukan Lajur Hasil Lookup (Output Data ke AI)

Di bahagian **4 Lajur Hasil Lookup (Output Data ke AI)** ("Kolom Hasil Lookup (Output Data ke AI)" dalam tangkapan skrin), tentukan lajur spreadsheet yang datanya diberikan kepada AI untuk menjawab pelanggan:

![Menentukan lajur hasil Lookup untuk AI](/images/agent-ai/gsheet-06-kolom-hasil.png)

1. Klik butang **+ Hasil** yang ditandakan dengan kotak merah.
2. Tambah lajur yang diperlukan:
   * `baki_seat` (Lajur spreadsheet: `Baki_Seat`, jenis: Nombor).
   * `harga` (Lajur spreadsheet: `Harga`, jenis: Teks/Nombor).
   * `status_pendaftaran` (Lajur spreadsheet: `Status`, jenis: Teks).
3. Model AI akan membaca nilai daripada lajur ini, kemudian menulis balasan yang mesra dan kemas kepada pelanggan WhatsApp.
4. Klik butang **Tambah Integrasi** untuk menyimpan alat Lookup.

---

## 5. Menambah Operasi Append (Merekod Data Baharu)

Gunakan operasi **Append** untuk menambah baris data baharu ke spreadsheet secara automatik selepas pelanggan melengkapkan pendaftaran, tempahan atau borang melalui chat WhatsApp:

![Menambah operasi Append pada Google Sheets](/images/agent-ai/gsheet-04-operasi-append.png)

1. **Pilih Jenis Operasi Append**:
   Buka borang **Tambah Google Sheets**, kemudian pilih **Append** dalam menu pilihan **Jenis Operasi Tool**.
2. **Tentukan Nama Integrasi dan Penerangan**:
   * **Nama Integrasi:** `Rekod Pendaftaran Jemaah`
   * **Function ID:** `daftar_jemaah`
   * **Penerangan untuk AI:** *"Panggil alat ini selepas bakal jemaah memberikan data lengkap (nama, nombor WhatsApp, pakej dan bilangan orang) untuk disimpan ke spreadsheet."*
3. **Daftarkan Parameter Input AI**:
   Klik **Tambah Parameter** untuk setiap data yang mesti diambil oleh AI daripada perbualan pelanggan:
   * `nama_penuh` (jenis: Teks)
   * `nombor_wa` (jenis: Teks)
   * `pakej_pilihan` (jenis: Teks)
   * `bilangan_jemaah` (jenis: Nombor)
4. **Padankan dengan Lajur Spreadsheet**:
   Di bahagian **Mapping Lajur & Syarat** ("Mapping Kolom & Kondisi" dalam tangkapan skrin), padankan setiap parameter input AI dengan lajur spreadsheet yang betul (Lajur A, B, C, D). AI akan menambah data ini secara automatik di baris paling bawah spreadsheet.
5. **Simpan Integrasi**:
   Klik butang **Tambah Integrasi** untuk mengaktifkan alat Append.

---

## 6. Menambah Operasi Delete (Memadam Baris Data)

Gunakan operasi **Delete** apabila baris data dalam spreadsheet perlu dipadam secara automatik mengikut syarat tertentu (contohnya pembatalan tempahan atau pelanggan yang mahu berhenti melanggan):

![Menambah operasi Delete pada Google Sheets](/images/agent-ai/gsheet-05-operasi-delete.png)

1. **Pilih Jenis Operasi Delete**:
   Buka borang **Tambah Google Sheets**, kemudian pilih **Delete** dalam menu pilihan **Jenis Operasi Tool**.
2. **Tentukan Nama Integrasi dan Penerangan**:
   * **Nama Integrasi:** `Batal Tempahan Jemaah`
   * **Function ID:** `batal_tempahan`
   * **Penerangan untuk AI:** *"Panggil alat ini apabila jemaah mahu membatalkan tempahan dan memberikan nombor pesanan atau nombor WhatsApp yang didaftarkan."*
3. **Daftarkan Parameter Kunci Carian**:
   Klik **Tambah Parameter** dan daftarkan parameter unik sebagai rujukan baris yang akan dipadam:
   * `nombor_wa` (jenis: Teks) atau `booking_id` (jenis: Teks).
4. **Tentukan Baris yang Dipadam**:
   Di bahagian **Parameter Kunci Baris Padam** ("Parameter Kunci Baris Hapus" dalam tangkapan skrin), klik butang **+ Kunci** dan padankan lajur spreadsheet dengan parameter carian:
   * Lajur `Nombor_WA` sama tepat dengan parameter `nombor_wa`.
5. **Simpan Integrasi**:
   Klik butang **Tambah Integrasi** untuk mengaktifkan alat Delete.

---

## 7. Menguji Alat Ini di WhatsApp / Playground

Selepas integrasi disimpan dan statusnya aktif:

1. Buka tab [Cuba (Playground)](/tutorials/simulasi-playground-agent-ai).
2. Hantar mesej ujian:
   > *"Assalamualaikum, nak semak baki seat untuk pakej Umrah Reguler bulan November 2026 ya"*
3. AI akan:
   * Mengesan bahawa pelanggan mahu menyemak kuota.
   * Memanggil fungsi Google Sheets `Semak Kuota Umrah`.
   * Mengambil baki tempat duduk daripada spreadsheet anda dalam masa nyata.
   * Membalas mesej bakal jemaah dengan data kuota yang tepat dan sopan:
   > *"Waalaikumussalam! Untuk pakej Umrah Reguler bulan November 2026, masih ada **8 seat** dan pendaftaran masih dibuka ya. Nak kami bantu daftarkan sekarang? 😊"*

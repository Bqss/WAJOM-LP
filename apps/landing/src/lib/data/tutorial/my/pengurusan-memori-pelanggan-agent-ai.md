---
id: 19
slug: "pengurusan-memori-pelanggan-agent-ai"
title: "Cara Mengurus & Memadam Memori Pelanggan Agent AI"
description: "Panduan memahami cara memori perbualan 2 lapisan berfungsi, mencari data pelanggan, membetulkan fakta dan memadam memori ejen."
category: "Agent AI"
duration: "3 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/pengurusan-memori-pelanggan-agent-ai/"
---

Agent AI mempunyai memori pintar dua lapisan:

- **Memori Jangka Pendek**: Agent AI membaca **10 mesej terakhir** terus dari chat WhatsApp untuk memahami perbualan yang sedang berlangsung.
- **Memori Jangka Panjang (Fakta Pelanggan)**: Mesej yang lebih lama daripada 10 mesej terakhir diringkaskan secara automatik menjadi fakta pendek, contohnya nama panggilan, produk kegemaran, status pesanan dan janji yang pernah dibuat. Ringkasan ini disimpan di tab **Memori** dan dikemas kini secara automatik beberapa minit selepas chat senyap.

Kadang-kadang pelanggan meminta data perbualannya dipadam, atau maklumat urusan lama sudah tidak relevan. Dalam keadaan ini, anda boleh membetulkan fakta atau menyuruh ejen melupakan pelanggan itu.

## Prasyarat

✅ Pelanggan sudah beberapa kali berbual dengan Agent AI sehingga fakta memori terbentuk.

✅ Anda mempunyai akses pengurus ke papan pemuka Agent AI di portal Wajom.

---

## 1. Memahami Cara Memori Pelanggan Berfungsi

1. Buka menu **Agent AI** di portal Wajom.
2. Di bar navigasi atas, klik tab **Memori**.
3. Di bahagian atas halaman, baca kad penerangan **Cara ia berfungsi** ("Cara kerjanya" dalam tangkapan skrin):

![Penerangan cara memori pelanggan berfungsi di tab Memori](/images/agent-ai/memori-01-cara-kerja.png)

> **Tip**: Broadcast kempen, mesej sequence (_drip sequence_) dan balasan yang ditaip sendiri oleh admin di aplikasi WhatsApp turut dibaca oleh ejen. Jadi, Agent AI faham apa yang sedang dibalas oleh pelanggan.

---

## 2. Mencari Profil dan Memori Pelanggan

1. Pada kad **Pelanggan**, cari ruangan carian di sudut kanan atas yang berlabel **Cari nama, nombor atau fakta...**.
2. Masukkan nombor WhatsApp pelanggan (contoh: `60123456789`) atau nama kenalan (contoh dalam tangkapan skrin: `Budi Santoso`).
3. Sistem akan memaparkan kad memori pelanggan yang sepadan, bersama butiran berikut:
   - **Nama & nombor kenalan**.
   - **Senarai fakta ringkas**: Maklumat yang diingati AI daripada perbualan lepas (contohnya varian produk yang disukai, alamat pejabat atau tarikh pembelian terakhir).
   - **Situasi terkini** ("Situasi terakhir"): Catatan keadaan terakhir pelanggan (contohnya sedang menunggu stok baharu).
   - **Dikemas kini** ("Diperbarui"): Masa memori itu kali terakhir dikemas kini oleh sistem.

![Carian profil dan fakta memori pelanggan](/images/agent-ai/memori-02-cari-pelanggan.png)

---

## 3. Membetulkan Fakta atau Memadam Memori (Melupakan Pelanggan)

Setiap kad profil pelanggan mempunyai butang berikut:

### Membetulkan Fakta (Butang Sunting)

1. Jika ada fakta yang berubah (contohnya pelanggan bertukar alamat penghantaran atau saiz baju), klik butang **Sunting** ("Ubah" dalam tangkapan skrin).
2. Betulkan fakta yang salah atau tambah catatan baharu.
3. Klik **Simpan**. Agent AI akan menggunakan maklumat terkini ini dalam perbualan seterusnya.

### Memadam Memori (Butang Lupakan)

1. Jika pelanggan meminta datanya dipadam, atau anda mahu bermula semula tanpa rekod lama, klik butang merah **Lupakan**.
2. Sistem akan memadam semua fakta dan situasi terkini pelanggan itu daripada memori jangka panjang AI.
3. Selepas dipadam, Agent AI akan melayan pelanggan itu seperti pelanggan baharu, tanpa terpengaruh oleh perbualan lama.

---

## 4. Mengosongkan Rekod Perbualan di Simulasi Playground

Jika anda sedang mencuba senario baharu di tab **Cuba** (_Playground_, "Uji coba" dalam tangkapan skrin) dan mahu mengosongkan perbualan simulasi:

1. Buka tab **Cuba** di bar navigasi Agent AI.
2. Di sudut kanan atas skrin, cari butang **Mula semula**.
3. Klik butang **Mula semula** untuk mengosongkan semua rekod perbualan simulasi dan memulakan sesi baharu dengan konteks yang bersih.

![Halaman uji cuba Playground tempat anda memulakan semula simulasi](/images/agent-ai/playground-01-simulasi.png)

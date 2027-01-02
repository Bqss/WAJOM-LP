---
id: 26
slug: "cara-mengatur-custom-action-agent-ai"
title: "Cara Membina Tindakan Khas REST API & Webhook (Custom Action)"
description: "Panduan menyambungkan Agent AI ke pelayan luar melalui REST API dan webhook, untuk menyemak data pesanan atau menghantar data dalam masa nyata."
category: "Agent AI"
duration: "5 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/cara-mengatur-custom-action-agent-ai/"
---

Dengan ciri **Tindakan khas** (*Custom Action*), Agent AI anda boleh membuat lebih daripada sekadar membalas teks. Ia boleh memanggil pelayan atau sistem anda (*API call*) semasa perbualan berlangsung. Contohnya, ia boleh menyemak status penghantaran pesanan (nombor tracking), menyemak bilik hotel yang masih kosong atau menghantar data prospek baharu ke sistem CRM anda.

Panduan ini menunjukkan caranya langkah demi langkah, dengan contoh panggilan API untuk menyemak status pesanan.

## Prasyarat

> **Tip**: Endpoint REST API atau webhook anda aktif dan boleh diakses secara umum melalui protokol `https://`.

> **Tip**: Dokumentasi parameter URL, format pengepala (header) dan format respons JSON daripada API anda sudah sedia.

> **Tip**: Akaun anda mempunyai akses ke instance WhatsApp di portal Wajom ([portal.wajom.co](https://portal.wajom.co)).

---

## 1. Membuka Tab Integrasi dan Butang Tambah Tindakan

1. Buka menu **Agent AI** di portal Wajom ([portal.wajom.co](https://portal.wajom.co)).
2. Di bar navigasi atas, klik tab **Integrasi** ("Tools" dalam portal versi Indonesia).
3. Pada kad **Tindakan khas** ("Aksi khusus" dalam tangkapan skrin) di bahagian atas, cari butang biru **+ Tambah tindakan** ("+ Tambah aksi") yang ditandakan dengan kotak merah:

![Kad Tindakan khas dan butang Tambah tindakan di tab Integrasi](/images/agent-ai/custom-action-01-overview.png)

4. Klik butang **+ Tambah tindakan** untuk membuka tetingkap tetapan.

---

## 2. Mengisi Maklumat Asas Tindakan (Nama, Penerangan dan Jenis)

Di bahagian atas borang:

![Mengisi nama tindakan, penerangan dan jenis](/images/agent-ai/custom-action-02-info.png)

1. **Nama tindakan** ("Nama aksi" dalam tangkapan skrin):
   Masukkan nama ringkas dengan huruf kecil dan garis bawah (contoh: `semak_status_pesanan`).
2. **Bila ejen menggunakan tindakan ini** ("Kapan agen memakai aksi ini"):
   Terangkan dalam ayat biasa bila tindakan ini perlu dipanggil:
   *Contoh:*
   > *"Guna apabila pelanggan bertanya status pesanan, bungkusan atau nombor tracking. Perlukan nombor pesanan daripada pelanggan."*

   > **Tip**: Model AI membaca penerangan ini setiap kali mesej masuk, untuk menentukan sama ada permintaan pelanggan memerlukan panggilan API ini.
3. **Jenis**:
   * **Ambil data (API)**: Ejen mengambil maklumat daripada pelayan anda, kemudian meringkaskan data JSON itu dalam balasan kepada pelanggan.
   * **Hantar data (webhook)** ("Kirim data (webhook)"): Ejen menghantar data daripada perbualan ke sistem luar (contohnya untuk membuat pesanan baharu atau menyimpan tiket aduan).

---

## 3. Menentukan Kaedah HTTP dan Alamat URL Endpoint

Di bahagian tetapan sambungan:

![Menentukan kaedah HTTP dan alamat URL](/images/agent-ai/custom-action-03-url.png)

1. **Kaedah** ("Metode" dalam tangkapan skrin): Pilih kaedah HTTP yang sesuai: `GET`, `POST`, `PUT` atau `DELETE`.
2. **Alamat (URL)**: Masukkan URL endpoint yang lengkap, bermula dengan `https://`. Anda boleh memasukkan pemboleh ubah dinamik dengan kurungan berganda `{{nama_medan}}`:
   ```text
   https://api.kedaisaya.com/orders/{{order_id}}
   ```

> **Alert**: Demi keselamatan, sistem Wajom menyekat alamat tempatan atau IP rangkaian peribadi (seperti `localhost` atau `192.168.x.x`) secara automatik.

---

## 4. Menentukan Maklumat yang Dikumpul dan Menyimpan Tindakan

Di bahagian bawah borang:

![Menentukan maklumat yang dikumpul ejen dan butang Simpan](/images/agent-ai/custom-action-04-params.png)

1. **Header (pilihan)**:
   Klik **+ Tambah header** jika API anda memerlukan kunci API (*API Key*) atau Bearer token (contohnya `Authorization`: `Bearer token_rahsia_api_anda`).
2. **Maklumat yang dikumpul ejen** ("Isian yang dikumpulkan agen" dalam tangkapan skrin):
   Klik **+ Tambah medan** ("+ Tambah isian") untuk menentukan data yang mesti ditanya atau diambil oleh Agent AI daripada mesej pelanggan sebelum memanggil API:
   * **Nama medan**: Mesti sama tepat dengan nama dalam kurungan pada URL (contoh: `order_id`).
   * **Jenis**: Pilih jenis data (**Teks**, **Nombor** dan lain-lain).
   * **Penerangan**: *"Nombor pesanan yang diberikan oleh pembeli (contoh: ORD-12345)"*.
   * Jika pelanggan belum menyebut nombor pesanan, Agent AI akan bertanya nombor itu dahulu secara automatik sebelum memanggil API.
3. **Aktifkan tindakan ini** ("Aktifkan aksi ini"):
   Pastikan kotak pilihan ini ditandakan.
4. Klik butang biru **Simpan** di sudut kanan bawah tetingkap.

---

## 5. Menguji Tindakan di Playground

1. Buka tab [Cuba (Playground)](/tutorials/simulasi-playground-agent-ai).
2. Tulis mesej simulasi sebagai pembeli: *"Salam, tolong semak status pesanan saya dengan nombor order ORD-9921"*.
3. Agent AI akan mengesan bahawa tindakan ini diperlukan, mengambil nombor `ORD-9921`, memanggil API anda dan meringkaskan respons JSON dalam balasan yang kemas dan mudah dibaca.

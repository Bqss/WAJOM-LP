---
id: 14
slug: "gambaran-keseluruhan-agent-ai"
title: "Pengenalan & Gambaran Keseluruhan Agent AI"
description: "Kenali Agent AI Wajom, pembantu maya yang membalas mesej WhatsApp pelanggan dengan bijak, faham konteks perbualan dan mudah dipantau."
category: "Agent AI"
duration: "3 minit"
date: "29 Oktober 2026"
author: "Wajom Academy"
url: "https://wajom.co/tutorial/gambaran-keseluruhan-agent-ai/"
---

Agent AI ialah pembantu maya terbaharu daripada Wajom. Ia dibina khas untuk mengendalikan perbualan WhatsApp perniagaan anda secara automatik. Agent AI bukan sekadar menjawab soalan berdasarkan pangkalan pengetahuan (_knowledge base_). Ia juga boleh mengingati rekod pelanggan, menjalankan automasi perniagaan dan mengambil data daripada sistem luar. Setiap balasannya pula boleh anda semak semula melalui sistem jejak (_trace_).

![Ringkasan antara muka Agent AI](/images/agent-ai/01-overview.png)

## Memahami Antara Muka Agent AI

Apabila anda membuka menu instance WhatsApp di portal Wajom dan memilih **Agent AI**, anda akan nampak navigasi utama berikut:

```mermaid
flowchart LR
    A[Portal Agent AI] --> B[Ringkasan & Analitik]
    A --> C[Watak & Data]
    A --> D[Kawalan & Automasi]
    A --> E[Alat & Pemantauan]

B --> B1[Ringkasan: Status & Baki]
    B --> B2[Analitik: Prestasi & Token]

C --> C1[Persona: Identiti & Gaya]
    C --> C2[Pengetahuan: Maklumat Perniagaan]
    C --> C3[Katalog: Produk & Fail]
    C --> C4[Memori: Konteks Pelanggan]

D --> D1[Peraturan: Skop, Waktu & Jeda]
    D --> D2[Automasi: Serah Admin & Senarai]
    D --> D3[Tetapan: Ketelitian & Notifikasi]

E --> E1[Integrasi: API & Sambungan]
    E --> E2[Cuba: Simulasi Playground]
    E --> E3[Jejak: Log Rekod Mesej]
```

### Navigasi Tab Menu Agent AI

| Tab | Fungsi Utama |
| --- | --- |
| **Ringkasan** | Pantau status aktif atau tidak aktif bot, baki token AI, langkah permulaan dan metrik aktiviti 24 jam terakhir. |
| **Analitik** | Semak jumlah mesej yang dikendalikan, nisbah balasan berjaya dan gagal, trend penggunaan token harian, dan nisbah cache. |
| **Persona** | Tetapkan nama perniagaan, nama syarikat, arahan tingkah laku (_prompt_), bahasa balasan, gaya bercakap seperti manusia dan mesej alu-aluan. |
| **Pengetahuan** ("Knowledge" dalam tangkapan skrin) | Urus dokumen pengetahuan, soalan lazim, polisi kedai dan panduan harga yang dibaca AI semasa menyediakan jawapan. |
| **Katalog** | Simpan senarai produk CRM (harga, stok, foto) dan dokumen lampiran (risalah PDF, panduan harga) yang boleh dihantar oleh bot. |
| **Memori** | Lihat ringkasan fakta setiap pelanggan daripada chat lama, dan padam atau set semula memori bagi setiap pelanggan. |
| **Peraturan** ("Aturan") | Tentukan skop mesej (chat peribadi atau kumpulan), cara ejen mula membalas (semua mesej atau kata kunci), waktu operasi dan kata kunci untuk menjeda bot. |
| **Automasi** ("Automation") | Tetapkan penyerahan (_handover_) kepada admin, label automatik, simpanan kenalan ke senarai (_Add to list_) dan mesej susulan (_follow-up_). |
| **Integrasi** ("Tools") | Sambungkan _Tindakan khas_ (API webhook) dan penyambung data pihak ketiga (_Google Sheets_ dan _Web Extractor_). |
| **Cuba** ("Uji coba") | Ruang simulasi (_Playground_) untuk mencuba senario perbualan dengan Agent AI tanpa menghantar mesej ke WhatsApp sebenar. |
| **Jejak** ("Trace") | Log bagi setiap mesej masuk: status pemprosesan, masa balas, sebab jika dilangkau dan penggunaan token bagi setiap perbualan. |
| **Tetapan** ("Settings") | Laraskan tahap ketelitian AI (_temperature_), pemecahan mesej panjang, bacaan gambar dan audio, serta notifikasi ke WhatsApp admin. |

---

## Status Pengaktifan dan Baki Token

Di bahagian atas tab **Ringkasan**, anda boleh lihat dua perkara terpenting:

![Kad status Agent AI dan baki token](/images/agent-ai/02-toggle-agent-ai.png)

1. **Suis status Agent AI**: Menunjukkan sama ada pembantu automatik sedang membalas mesej pelanggan atau sedang dimatikan.
2. **Baki token AI** ("Saldo token AI" dalam tangkapan skrin): Menunjukkan baki kuota token yang tinggal dalam akaun anda. Setiap mesej yang diproses dan dibalas oleh AI akan menolak baki ini, mengikut tahap ketelitian yang anda pilih.

> **Tip**: Satu nombor WhatsApp di Wajom hanya boleh menjalankan **Chat AI** atau **Agent AI**. Kedua-duanya tidak boleh diaktifkan serentak pada nombor yang sama.

---

## 4 Langkah Memulakan Agent AI

Ikut urutan langkah berikut untuk menyediakan Agent AI anda dari awal sehingga sedia digunakan. Anda juga boleh melihatnya pada kad **Langkah permulaan** ("Langkah awal" dalam tangkapan skrin):

![Kad 4 langkah permulaan untuk menyediakan Agent AI](/images/agent-ai/03-langkah-awal.png)

### Tetapkan Persona

Masukkan nama perniagaan anda, kemudian terangkan peranan dan gaya bahasa ejen di tab [Persona](/tutorials/cara-mengatur-persona-gaya-chat-agent-ai).

### Masukkan Pengetahuan

Tambah soalan lazim, maklumat produk atau SOP perkhidmatan anda di tab [Pengetahuan](/tutorials/cara-mengatur-knowledge-agent-ai).

### Uji di Playground

Buka tab [Cuba](/tutorials/simulasi-playground-agent-ai) untuk berbual terus dengan ejen dan pastikan jawapannya tepat.

### Aktifkan Agent AI

Hidupkan suis utama di tab [Ringkasan](/tutorials/cara-mengaktifkan-agent-ai) supaya Agent AI mula melayan pelanggan WhatsApp anda.

---

## Ringkasan Aktiviti 24 Jam Terakhir

Di bahagian bawah tab Ringkasan, ada laporan ringkas tentang prestasi Agent AI sepanjang 24 jam terakhir:

![Metrik aktiviti Agent AI untuk 24 jam terakhir](/images/agent-ai/04-ringkasan-24-jam.png)

- **Chat dibalas**: Jumlah mesej pelanggan yang berjaya dijawab seperti biasa oleh Agent AI.
- **Token digunakan** ("Token terpakai" dalam tangkapan skrin): Jumlah token yang digunakan untuk memproses perbualan hari ini.
- **Dilangkau** ("Dilewati"): Jumlah mesej yang sengaja tidak dibalas. Contohnya mesej di luar waktu operasi, kenalan dalam senarai pengecualian, atau chat yang dihentikan oleh kata kunci jeda.
- **Gagal / jawapan sandaran** ("Gagal / jawaban cadangan"): Mesej yang gagal diproses oleh AI, atau dibalas dengan mesej sandaran semasa sistem terganggu.
- **Purata masa balas** ("Rata-rata waktu balas"): Purata kelajuan Agent AI membalas, dikira dari mesej diterima sehingga balasan dihantar ke WhatsApp.

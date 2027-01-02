---
title: "Apa baharu Agent AI Wajom: memori pelanggan dan handover"
description: "Kemas kini terbaru Agent AI Wajom: memori pelanggan dua lapisan, handover kepada admin, integrasi Google Sheets, Smart Campaign dan sambungan MCP."
date: "2026-12-28"
updated: "2027-01-02"
category: "Agent AI"
author: "Wajom Team"
cover: "/covers/wajom/apa-baharu-wajom-agent-ai-memori-handover.webp"
coverAlt: "Kad memori pelanggan dengan catatan Size M, Warna hijau dan Pos ke Ipoh, serta suis \"Panggil admin\" yang dihidupkan."
featured: false
popular: false
---

Agent AI Wajom kini bukan sekadar alat penghantar kempen WhatsApp, tetapi pembantu jualan yang boleh berbual ikut gaya bahasa anda, mengingati maklumat pelanggan dan menyerahkan perbualan kepada admin manusia apabila diperlukan. Kemas kini utama ini turut merangkumi Smart Campaign dengan jejak penghantaran, integrasi Google Sheets serta sambungan MCP untuk Claude, ChatGPT atau aplikasi AI lain yang menyokong MCP.

Menghantar mesej keluar itu mudah. Yang lebih sukar ialah melayan soalan prospek setiap hari tanpa kehilangan konteks perbualan. Itulah yang cuba diselesaikan oleh kemas kini ini.

## Apa yang berubah dalam Agent AI Wajom

Sebelum ini, banyak sistem automasi WhatsApp hanya bergantung pada kata kunci tetap. Jika pelanggan menaip ayat yang sedikit berbeza daripada skrip, bot terus kaku. Ciri baharu Wajom menyelesaikan masalah yang berbeza, tetapi saling melengkapi:

| Ciri baharu | Masalah yang diselesaikan | Contoh kegunaan |
| --- | --- | --- |
| Agent AI (Persona & Knowledge) | Jawapan bot bunyi robotik dan tidak ikut produk terkini | Menjawab soalan saiz butik, pakej katering atau syarat takaful 24 jam |
| Memori pelanggan | Prospek penat mengulang bajet dan pilihan setiap kali chat semula | Ingat lokasi rumah pilihan dan bajet RM450,000 daripada chat minggu lepas |
| Handover kepada admin | Pelanggan tersekat dengan bot bila ada aduan atau mahu bayar | Panggil admin ikut giliran (Round Robin) dan hentikan bot sementara |
| Google Sheets & Custom Action | Staf terpaksa semak jadual harga atau stok secara manual | Agent AI rujuk helaian Google Sheets untuk beri maklumat terkini |
| MCP untuk aplikasi AI | Pemilik bisnes tiada masa menaip draf kempen di laptop | Beri arahan atau voice note kepada AI anda, draf Smart Campaign siap di Wajom |

## 1. Memori pelanggan yang menyambung konteks

Bayangkan seorang prospek hartanah di Melaka pernah memberitahu bajet bulanannya RM1,800 dan mahu rumah setingkat. Seminggu kemudian, dia mesej semula untuk bertanya tentang projek baharu. Tanpa memori, dia terpaksa menerangkan keperluan yang sama dari awal.

Melalui pengurusan memori pelanggan dalam Agent AI Wajom, ejen membaca 10 mesej terakhir dan menyimpan perkara penting daripada chat yang lebih lama sebagai fakta ringkas tentang pelanggan itu. Anda juga boleh menyemak, membetulkan atau memadam fakta memori itu secara manual sekiranya maklumat prospek berubah. Rujuk langkah pengurusan penuh di panduan [pengurusan memori pelanggan Agent AI](https://wajom.co/tutorials/pengurusan-memori-pelanggan-agent-ai).

## 2. Handover manusia tanpa mengganggu perbualan

Automasi yang baik tahu batasnya. Ada situasi yang memang memerlukan pertimbangan manusia, seperti pelanggan mengadu barang rosak, mahu merunding tempahan pukal katering atau sudah bersedia membuat bayaran.

Ciri **Handover** dalam Wajom menyediakan dua lapisan perlindungan:

- **Panggil admin:** Mengesan permintaan pelanggan untuk bercakap dengan manusia atau situasi khas yang anda tetapkan, lalu menghantar notifikasi ke nombor WhatsApp admin secara serentak, bergilir-gilir (Round Robin) atau ikut situasi.
- **Fallback handover:** Memanggil admin secara automatik apabila Agent AI tidak menemui jawapan dalam pangkalan pengetahuan, supaya pelanggan tidak dibiarkan menunggu.

Apabila kotak **Hentikan ejen sementara untuk pelanggan ini** diaktifkan, bot akan berhenti membalas chat tersebut supaya admin boleh mengambil alih dengan tenang tanpa bertindih jawapan.

## 3. Sambungan Google Sheets, Web Extractor dan Custom Action

Senarai harga, jadual kelas atau rekod stok anda mungkin sudah ada dalam Google Sheets. Dengan integrasi Google Sheets untuk Agent AI, bot boleh melakukan operasi semakan (Lookup), menambah rekod (Append), mengemas kini (Update) atau memadam mengikut lajur yang anda petakan.

Untuk bisnes yang menggunakan laman web atau sistem tempahan sendiri, **Web Extractor** membolehkan Agent AI membaca maklumat daripada URL yang dibenarkan, manakala **Custom Action** menyokong sambungan REST API dan webhook.

## 4. Smart Campaign dan Auto follow-up yang lebih telus

Smart Campaign menggantikan Evergreen Campaign dan Loop Message lama dalam satu tempat. Setiap kempen bermula sebagai **Draf**, menyokong sehingga 50 langkah, dan merekodkan setiap status di **Jejak penghantaran** (termasuk status sampai ke peranti dan dibaca).

Sementara itu, **Auto follow-up (Mesej susulan)** dalam Agent AI boleh menulis mesej peringatan berdasarkan perbualan terakhir pelanggan, hanya menghantar dalam julat waktu sopan yang anda pilih, dan berhenti sendiri sebaik sahaja pelanggan membalas. Smart Campaign tidak berhenti sendiri, jadi pilih ikut keperluan.

## 5. MCP untuk sediakan draf melalui AI anda

Bagi ketua pasukan yang banyak bergerak di luar pejabat, sambungan **MCP** di Wajom membolehkan anda menghubungkan Claude, ChatGPT, Claude Code atau aplikasi AI lain yang menyokong MCP terus ke akaun anda menggunakan URL pelayan di portal. Anda cuma perlu menerangkan idea kempen melalui teks ringkas atau voice note, dan AI anda akan menyusun draf Smart Campaign terus ke dalam Wajom tanpa perlu salin dan tampal. Kempen disimpan sebagai draf secara lalai untuk anda semak dahulu. Tetapan Agent AI yang diubah melalui MCP pula terus berkuat kuasa. Baca penerangan lanjut dalam artikel [MCP WhatsApp Wajom](/post/mcp-voice-note-chatgpt-draf-smart-campaign).

## Cara mula menguji ciri baharu ini

Jika anda sudah mempunyai akaun Wajom, mulakan secara berperingkat supaya pasukan anda tidak terbeban:

1. Buka tab Agent AI dan fahami susun atur asas melalui panduan [gambaran keseluruhan Agent AI](https://wajom.co/tutorials/gambaran-keseluruhan-agent-ai).
2. Isi Persona dan Knowledge ringkas, kemudian uji sekurang-kurangnya 10 soalan sebenar pelanggan dalam **Playground**.
3. Tetapkan nombor admin untuk Handover sebelum menghidupkan suis utama.
4. Semak prestasi balasan dan penggunaan token di tab **Trace** dan **Analitik** selepas beberapa hari. Baca juga panduan [cara baca laporan Trace Agent AI](/post/cara-baca-laporan-trace-agent-ai).

Jika anda belum pernah mencuba Wajom, semua ciri di atas dibuka dalam setiap pelan (RM49, RM89 atau RM149 sebulan mengikut 1, 3 atau 5 nombor WhatsApp), dan anda boleh mencubanya dahulu melalui [trial percuma Wajom](https://portal.wajom.co/register) selama 7 hari (RM0, had 100 mesej, 5 auto reply, 1 nombor dan 10,000 token AI).

## Soalan lazim

### Adakah semua pelan Wajom mendapat akses kepada Agent AI dan Smart Campaign?

Ya. Setiap pelan Wajom membuka semua ciri automasi dan Agent AI. Perbezaan antara pelan RM49, RM89 dan RM149 sebulan hanyalah pada bilangan nombor WhatsApp yang disambungkan (1, 3 atau 5 nombor).

### Perlukah saya bayar caj tambahan untuk guna Agent AI?

Akses ciri Agent AI sudah termasuk dalam pelan langganan. Penggunaan balasan AI menggunakan baki token AI; akaun trial percuma mendapat 10,000 token AI, dan anda boleh menambah baki token di portal apabila diperlukan.

### Adakah Agent AI akan hantar mesej susulan pada tengah malam?

Tidak jika anda menetapkan julat waktu hantar. Dalam tetapan Mesej susulan, tambah **Waktu hantar** (contohnya 9 pagi hingga 8 malam). Mesej yang sepatutnya keluar pada waktu malam akan ditahan dan dihantar apabila waktu itu bermula semula.

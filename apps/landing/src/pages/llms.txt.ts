import type { APIRoute } from 'astro';
import { COMPANY, whatsappLink } from '$lib/data/company';
import { ACTIVE_COURSE } from '$lib/data/course';

const body = `# Wajom

> Wajom ialah platform automasi WhatsApp untuk pemilik perniagaan dan pemimpin pasukan di Malaysia. Agent AI menjawab prospek, Smart Campaign menghantar follow-up mengikut jadual, dan kempen evergreen serta setting pasukan boleh dikongsi melalui satu fail JSON.

Wajom dikendalikan oleh ${COMPANY.name}, SSM ${COMPANY.registrationNo}, di Kota Tinggi, Johor. Pengasasnya Hamizah Hamdan.

## Untuk siapa

- Pemilik perniagaan yang mahu membalas dan follow-up prospek di WhatsApp tanpa menaip satu per satu.
- Pemimpin pasukan dan team jualan dalam MLM, hartanah, insurans dan emas.
- Agensi Umrah dan Travel, mutawif, serta team marketing yang menghantar mesej harian ke group WhatsApp.
- Pemilik perniagaan yang mahu belajar setting Smart Campaign dan Agent AI melalui kelas Wajom RM${ACTIVE_COURSE.price}.

## Pelan dan harga

Semua ciri ada dalam setiap pelan; perbezaannya hanya jumlah nombor WhatsApp yang disambungkan.

- Trial Percuma: RM0 selama 7 hari, atau sehingga kuota habis. Termasuk 100 mesej, 5 auto reply, 1 nombor WhatsApp dan 10,000 token AI.
- 1 WhatsApp: RM49 sebulan atau RM499 setahun.
- 3 WhatsApp: RM89 sebulan atau RM899 setahun.
- 5 WhatsApp: RM149 sebulan atau RM1499 setahun.

Bayaran balik boleh dimohon dalam 24 jam selepas pembayaran, tertakluk kepada Refund Policy.

## Halaman utama

- [Utama](https://wajom.co/): Apa yang Wajom buat, ciri MCP, Agent AI, Smart Campaign dan auto follow-up, serta FAQ.
- [Ciri-ciri](https://wajom.co/features): 34 ciri ikut langkah prospek, dari kumpul nombor hingga follow-up dan kawalan pasukan.
- [Harga](https://wajom.co/pricing): Pelan 1, 3 dan 5 nombor WhatsApp, pilihan bulanan atau tahunan, dan trial percuma RM0.
- [Kelas Wajom](https://wajom.co/course): Kelas Wajom RM${ACTIVE_COURSE.price} bersama Hamizah Hamdan tentang voice note, MCP dan Agent AI. Rakaman video disertakan.${ACTIVE_COURSE.registrationOpen ? '' : ' Pendaftaran ditutup buat masa ini; tarikh kelas seterusnya belum diumumkan dan boleh ditanya di WhatsApp.'}
- [Tentang kami](https://wajom.co/about): Pengasas Hamizah Hamdan, cerita logo, empat pegangan kami dan maklumat perniagaan berdaftar SSM.
- [Hubungi kami](https://wajom.co/contact): WhatsApp, e-mel, alamat pejabat dan waktu operasi.
- [Butiran perkhidmatan](https://wajom.co/detail-of-service): Modul automasi, keselamatan data dan integrasi API.

## Tutorial

- [Semua tutorial](https://wajom.co/tutorials): Panduan langkah demi langkah untuk akaun, nombor WhatsApp, warm up, Smart Campaign, Agent AI dan integrasi.
- [Teks penuh untuk AI](https://wajom.co/llms-full.txt): Kandungan penuh halaman utama dan semua tutorial dalam teks biasa.

## Polisi

- [Polisi Privasi](https://wajom.co/privacy-policy)
- [Terma Perkhidmatan](https://wajom.co/term-of-service)
- [Refund Policy](https://wajom.co/refund-policy)
- [Polisi Penghantaran](https://wajom.co/shipping-policy)

## Syarikat dan hubungan

- Nama berdaftar: ${COMPANY.name}
- Nombor SSM: ${COMPANY.registrationNo}
- Alamat: ${COMPANY.addressLines.join(', ')}
- Telefon dan WhatsApp: ${COMPANY.phoneDisplay} (${whatsappLink()})
- E-mel: ${COMPANY.email}
- Waktu operasi: ${COMPANY.hoursMs}
- Laman web: ${COMPANY.website}
- Instagram: https://www.instagram.com/wajomco/
- Facebook: https://www.facebook.com/wajomco
- Bahasa: Bahasa Malaysia (utama) dan Bahasa Inggeris pada URL yang sama.
`;

export const GET: APIRoute = () =>
	new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});

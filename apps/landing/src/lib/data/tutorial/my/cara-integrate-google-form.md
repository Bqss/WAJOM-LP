---
id: 12
slug: "cara-integrate-google-form"
title: "Cara Integrate Google Forms Dengan Wajom"
description: "Pelajari cara mengintegrasikan Google Forms dengan Wajom untuk automation penuh - dari form submission hingga auto-reply dan follow up campaign."
category: "Integration"
duration: "15 minit"
date: "20 September 2025"
author: "Hamizah Hamdan"
url: "https://wajom.co/tutorial/cara-integrate-google-form/"
---

## Pengenalan Google Forms Integration

Integration Google Forms dengan Wajom membolehkan anda mencipta automation penuh untuk lead generation dan follow up. Apabila prospek submit form, sistem akan:

-   **Auto-Add ke List**: Prospek automatik masuk ke List Wajom
-   **Instant Reply**: Hantar mesej intro automatik kepada prospek
-   **Admin Notification**: Notify admin bila ada lead baru
-   **Follow Up Automation**: Trigger Evergreen Campaign untuk nurturing

## Kelebihan Integration

### ✅ Automation Penuh

-   Tiada manual work selepas setup
-   24/7 lead capture dan response
-   Instant engagement dengan prospek baru

### ✅ Anti-Banned Protection

-   Prospek yang submit form dianggap “warm lead”
-   Reduce risk banned kerana prospek expect mesej dari kita
-   Natural conversation flow

### ✅ Lead Quality

-   Prospek yang isi form lebih qualified
-   Ada data lengkap untuk personalization
-   Higher conversion rate

## Prasyarat

-   Akaun Wajom yang aktif
-   Google Forms yang sudah disediakan
-   Google Sheets yang linked dengan form
-   List Wajom yang sudah dicipta
-   Evergreen Campaign yang sudah setup (optional tapi recommended)

## Panduan Integration

### Langkah 1: Setup List Wajom

1. Navigate to [https://portal.wajom.co/auth/whatsapp](https://portal.wajom.co/auth/whatsapp)

![](/images/steps/cara-integrate-google-form/01.webp)

2. Click “View Details”

![](/images/steps/cara-integrate-google-form/02.webp)

3. Click “List Management ”

![](/images/steps/cara-integrate-google-form/03.webp)

4. Pilih “List” untuk di hubungkan dengan Google Form. Kalau belum ada list. Cipta sekarang

Jika sudah cipta “List” Click “Details”

![](/images/steps/cara-integrate-google-form/04.webp)

5. Click x

![](/images/steps/cara-integrate-google-form/05.webp)

6. Click “Add Contact”

![](/images/steps/cara-integrate-google-form/06.webp)

7. Click “Google Form”

![](/images/steps/cara-integrate-google-form/07.webp)

### Langkah 2: Konfigurasi Field Mapping

8. **FYI - Field Mapping** “Name Label” & “WhatsApp Number Label” Tulisan di ruang kosong mesti sama dengan tulisan di kotak “Google Sheet”

![](/images/steps/cara-integrate-google-form/08.webp)

9. FYI

Rujuk Step 10 di bawah.

No 1 - Tulisan Di Google Sheet adalah “Nama Penuh”

No 2 - “No Whatsapp”

Tulisan wajib sama. Kalau tak sama Wajom tak dapat baca. Berhati-hati!

![](/images/steps/cara-integrate-google-form/09.webp)

10. Tulisan di Wajom wajib sama seperti dalam kotak Google Sheet!

![](/images/steps/cara-integrate-google-form/10.webp)

11. Click “Simpan ke List ini”

![](/images/steps/cara-integrate-google-form/11.webp)

12. Click “Save”

![](/images/steps/cara-integrate-google-form/12.webp)

13. Click “Google Form Script” untuk besarkan paparan

![](/images/steps/cara-integrate-google-form/13.webp)

### Langkah 3: Copy Integration Script

14. Click di tulisan script

![](/images/steps/cara-integrate-google-form/14.webp)

15. Copy semua code

Tekan [[ctrl]] + [[a ]]Kemudian tekan ctrl + c

![](/images/steps/cara-integrate-google-form/15.webp)

16. Masuk Google Sheet

Click “Extensions”

![](/images/steps/cara-integrate-google-form/16.webp)

### Langkah 4: Setup Google Apps Script

17. Click “Apps Script”

![](/images/steps/cara-integrate-google-form/17.webp)

18. Click “function”

![](/images/steps/cara-integrate-google-form/18.webp)

19. Click “OK”

![](/images/steps/cara-integrate-google-form/19.webp)

20. Rename tajuk Apps Script ikut kesesuaian. Ini akan memudahkan kita untuk trace form ini untuk apa

No 1 - Click “Untitle project” dan rename e.g. Form prospek

No 2 - Delete semua coding yang muncul

![](/images/steps/cara-integrate-google-form/20.webp)

21. Paste Script yang dah di copy dari Step 15 ke ruang kosong

Tekan ctrl + v

![](/images/steps/cara-integrate-google-form/21.webp)

22. Click “Save project to Drive”

![](/images/steps/cara-integrate-google-form/22.webp)

23. Click “Trigger”

Step ini supaya kita terima notification setiap kali ada leads masuk atau ada error yang berlaku

![](/images/steps/cara-integrate-google-form/23.webp)

### Langkah 5: Setup Trigger untuk Automation

24. Click “View Dashboard”

![](/images/steps/cara-integrate-google-form/24.webp)

25. Click “Add Trigger”

![](/images/steps/cara-integrate-google-form/25.webp)

26. Click “On open”

![](/images/steps/cara-integrate-google-form/26.webp)

27. Click “On form submit”

![](/images/steps/cara-integrate-google-form/27.webp)

28. Click “Notify me daily”

![](/images/steps/cara-integrate-google-form/28.webp)

29. Click “Save”

![](/images/steps/cara-integrate-google-form/29.webp)

30. Pilih email yang kita nak gunakan untuk terima notification

![](/images/steps/cara-integrate-google-form/30.webp)

31. Click “Advanced”

![](/images/steps/cara-integrate-google-form/31.webp)

32. Click “Go to Untitled project (unsafe)”

![](/images/steps/cara-integrate-google-form/32.webp)

33. Click “Allow”

![](/images/steps/cara-integrate-google-form/33.webp)

34. Masuk semula di bahagian “Apps Script” untuk semak setting di bahagian trigger sudah selesai

![](/images/steps/cara-integrate-google-form/34.webp)

### Langkah 6: Setup Auto-Reply Actions

35. Masuk semula ke sistem Wajom di bahagian Google Form

No 1 - Pilih “Simpan ke List ini”

No 2 - Klik “Add Action”

![](/images/steps/cara-integrate-google-form/35.webp)

36. Pilih “Kirim Pesan ke Pelanggan”

Pilihan ini adalah untuk menghantar mesej kepada prospek yang sudah klik submit di Google Form

Mesej ini akan terus di hantar kepada prospek sebaik sahaja prospek tekan submit. Kita tak perlu manual hantar mesej lagi

![](/images/steps/cara-integrate-google-form/36.webp)

37. Taip mesej pertama yang kita nak hantar kepada prospek di ruang “Enter Your Message”

![](/images/steps/cara-integrate-google-form/37.webp)

38. Contoh ayat yang Kak Miza hantar kepada prospek sebaik sahaja prospek klik submit form

Tq. Kak Miza dah terima maklumat yang [Nama Panggilan] kongsikan. Kejap lagi [Nama Panggilan] akan dapat link masuk group AUC Champion”

![](/images/steps/cara-integrate-google-form/38.webp)

39. Click “Add Action”

![](/images/steps/cara-integrate-google-form/39.webp)

40. Click “Action”

![](/images/steps/cara-integrate-google-form/40.webp)

41. Click this dropdown.

![](/images/steps/cara-integrate-google-form/41.webp)

42. Pilih “Kirim Pesan ke Admin”

Step ini untuk hantar mesej kepada admin setiap kali ada leads baru yang masuk

![](/images/steps/cara-integrate-google-form/42.webp)

43. Click di bahagian “Admin Phone”

Letakkan no telefon personal kita @ no whatsapp yang sentiasa kita tengok. Supaya setiap kali ada leads masuk kita terus akan dapat notification

Boleh letak banyak nombor

![](/images/steps/cara-integrate-google-form/43.webp)

44. Click di bahagian “Enter Your Message”

![](/images/steps/cara-integrate-google-form/44.webp)

45. Contoh ayat Kak Miza

Alhamdulillah. New leads [Nama Penuh] [No Whatsapp]

[ xxxx] Bracket ini untuk panggil semula data dari Google Sheet yang kita dah linkkan dengan List Wajom. Pastikan ejaan di Google Sheet sama seperti yang di tulis dalam bracket

![](/images/steps/cara-integrate-google-form/45.webp)

46. Click “Save”

![](/images/steps/cara-integrate-google-form/46.webp)

47. Sentiasa ingat untuk toggle on untuk mengaktifkan integration dari Google Form ke Wajom ke whatsapp kita & prospek

![](/images/steps/cara-integrate-google-form/47.webp)

48. Pastikan dah Aktif ya

![](/images/steps/cara-integrate-google-form/48.webp)

> **Alert**: Alert! Pastikan sudah aktifkan fungsi Integration with “Google Form”

Tak aktifkan maka sistem Wajom tak akan hantar mesej intro secara automatik

### Langkah 7: Finalize Integration

49. Click “Save”

![](/images/steps/cara-integrate-google-form/49.webp)

50. Click button “Back”

![](/images/steps/cara-integrate-google-form/50.webp)

51. Contoh database yang dah selamat masuk ke dalam “List” Wajom

![](/images/steps/cara-integrate-google-form/51.webp)

## Tips dan Best Practices

### ✅ Do’s

-   Setup Evergreen Campaign dan Chat AI sebelum integration
-   Test integration dengan sample data dahulu
-   Gunakan field naming yang consistent antara form dan sheet
-   Monitor notification email untuk track performance
-   Backup script code untuk keselamatan

### ❌ Don’ts

-   Jangan lupa aktifkan toggle integration
-   Jangan gunakan special characters dalam field names
-   Jangan skip trigger setup - penting untuk automation
-   Jangan test dengan data real customer semasa development

## Troubleshooting

### Masalah Biasa dan Penyelesaian

**Integration tidak berfungsi:**

-   Semak trigger sudah setup dengan betul
-   Pastikan field mapping sama antara form dan Wajom
-   Verify integration toggle sudah ON

**Mesej tidak auto-send:**

-   Check WhatsApp connection status
-   Semak admin phone number format
-   Verify script permissions di Google Apps

**Data tidak masuk ke List:**

-   Pastikan column names exact match
-   Check Google Sheets connection
-   Verify Wajom API access

## Automation Workflow Lengkap

### Langkah 52: Evergreen Campaign Integration

Sebaik sahaja prospek submit form, prospek terus boleh terima follow up content selama beberapa hari

Klik logo daun hijau untuk pergi ke “Evergreen Campaign”

![](/images/steps/cara-integrate-google-form/52.webp)

> **Tip**: Tips! Pastikan guna feature “Evergreen Campaign” & “Chat Ai” ya

EC untuk auto Follow Up

Chat Ai untuk auto jawap PM, handle objection, buatkan closing walaupun kita tak tengok phone kita

### Contoh Implementation

53. Contoh “Evergreen Campaign” @ kempen bersiri yang Kak Miza dah setting di dalam Wajom Kak Miza

![](/images/steps/cara-integrate-google-form/53.webp)

54. Chat Ai Wajom bantu anda closing prospek semudah tersenyum.

Alhamdulillah… Kak Miza & team selamba close sales pakej VIP RM1,626.28 dengan bantuan Chat Ai Wajom tanpa Kak Miza ganggu perbualan antara prospek dengan Chat Ai Wajom

Kak Miza design Chat Ai Wajom untuk tak nampak macam robot

![](/images/steps/cara-integrate-google-form/54.webp)

## Langkah Seterusnya

Setelah integration berjaya:

1.  **Test End-to-End**: Submit test form dan verify semua automation berfungsi
2.  **Setup Evergreen Campaign**: Untuk follow up automatik (Tutorial 5)
3.  **Configure Chat AI**: Untuk handle inquiries automatik (Tutorial 7)
4.  **Monitor Performance**: Track conversion rate dan optimize

## Bantuan dan Support

Jika menghadapi masalah dengan Google Forms integration:

-   Semak Google Apps Script permissions
-   Verify field mapping configuration
-   Test dengan sample data dahulu
-   Hubungi support Wajom untuk bantuan teknikal

> **Tip**: Tip! Sebelum setting Integration Google Form dengan Wajom, anda sepatutnya dah siap setting “Evergreen Campaign” & “Chat Ai”

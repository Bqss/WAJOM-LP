---
id: 12
slug: "cara-integrate-google-form"
title: "How to Integrate Google Forms with Wajom"
description: "Learn how to integrate Google Forms with Wajom for full automation, from form submission to auto-reply and follow-up campaigns."
category: "Integrations"
duration: "15 min"
date: "20 September 2025"
author: "Hamizah Hamdan"
url: "https://wajom.co/tutorial/cara-integrate-google-form/"
---

## Introduction to Google Forms Integration

Integrating Google Forms with Wajom allows you to create complete automation for lead generation and follow-up. When a prospect submits a form, the system will:

-   **Auto-Add to List**: Prospects are automatically added to the Wajom List
-   **Instant Reply**: Automatically send an introductory message to the prospect
-   **Admin Notification**: Notify the admin whenever there is a new lead
-   **Follow-Up Automation**: Trigger an Evergreen Campaign for nurturing

## Benefits of Integration

### ✅ Full Automation

-   Zero manual work after setup
-   24/7 lead capture and response
-   Instant engagement with new prospects

### ✅ Anti-Ban Protection

-   Prospects who submit the form are considered "warm leads"
-   Reduces the risk of being banned because prospects expect messages from us
-   Natural conversation flow

### ✅ Lead Quality

-   Prospects who fill out the form are more qualified
-   Complete data available for personalization
-   Higher conversion rate

## Prerequisites

-   An active Wajom account
-   A prepared Google Form
-   A Google Sheet linked to the form
-   A created Wajom List
-   A setup Evergreen Campaign (optional but recommended)

## Integration Guide

### Step 1: Set Up Wajom List

1. Navigate to [https://portal.wajom.co/auth/whatsapp](https://portal.wajom.co/auth/whatsapp)

![](/images/steps/cara-integrate-google-form/01.webp)

2. Click “View Details”

![](/images/steps/cara-integrate-google-form/02.webp)

3. Click “List Management”

![](/images/steps/cara-integrate-google-form/03.webp)

4. Select the “List” to link with the Google Form. If you don't have a list yet, create one now.

Once the “List” is created, click “Details”

![](/images/steps/cara-integrate-google-form/04.webp)

5. Click x

![](/images/steps/cara-integrate-google-form/05.webp)

6. Click “Add Contact”

![](/images/steps/cara-integrate-google-form/06.webp)

7. Click “Google Form”

![](/images/steps/cara-integrate-google-form/07.webp)

### Step 2: Configure Field Mapping

8. **FYI - Field Mapping** “Name Label” & “WhatsApp Number Label” text in the blank fields must match the text in the "Google Sheet" column headers exactly.

![](/images/steps/cara-integrate-google-form/08.webp)

9. FYI

Refer to Step 10 below.

No 1 - The text in the Google Sheet is “Nama Penuh”

No 2 - “No Whatsapp”

The text must match exactly. If it does not match, Wajom cannot read it. Please be careful!

![](/images/steps/cara-integrate-google-form/09.webp)

10. The text in Wajom must match the header in the Google Sheet exactly!

![](/images/steps/cara-integrate-google-form/10.webp)

11. Click “Simpan ke List ini” (Save to this List)

![](/images/steps/cara-integrate-google-form/11.webp)

12. Click “Save”

![](/images/steps/cara-integrate-google-form/12.webp)

13. Click “Google Form Script” to expand the view

![](/images/steps/cara-integrate-google-form/13.webp)

### Step 3: Copy Integration Script

14. Click on the script text

![](/images/steps/cara-integrate-google-form/14.webp)

15. Copy all the code

Press [[ctrl]] + [[a]] then press ctrl + c

![](/images/steps/cara-integrate-google-form/15.webp)

16. Open your Google Sheet

Click “Extensions”

![](/images/steps/cara-integrate-google-form/16.webp)

### Step 4: Set Up Google Apps Script

17. Click “Apps Script”

![](/images/steps/cara-integrate-google-form/17.webp)

18. Click “function”

![](/images/steps/cara-integrate-google-form/18.webp)

19. Click “OK”

![](/images/steps/cara-integrate-google-form/19.webp)

20. Rename the Apps Script project as appropriate. This will help you easily track the purpose of this form.

No 1 - Click “Untitled project” and rename it, e.g., Prospect Form

No 2 - Delete all the existing code shown

![](/images/steps/cara-integrate-google-form/20.webp)

21. Paste the script copied from Step 15 into the empty area

Press ctrl + v

![](/images/steps/cara-integrate-google-form/21.webp)

22. Click “Save project to Drive”

![](/images/steps/cara-integrate-google-form/22.webp)

23. Click “Trigger”

This step ensures you receive notifications whenever new leads arrive or if an error occurs

![](/images/steps/cara-integrate-google-form/23.webp)

### Step 5: Set Up Triggers for Automation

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

30. Select the email address you want to use to receive notifications

![](/images/steps/cara-integrate-google-form/30.webp)

31. Click “Advanced”

![](/images/steps/cara-integrate-google-form/31.webp)

32. Click “Go to Untitled project (unsafe)”

![](/images/steps/cara-integrate-google-form/32.webp)

33. Click “Allow”

![](/images/steps/cara-integrate-google-form/33.webp)

34. Return to the “Apps Script” section to confirm that the trigger configuration is complete

![](/images/steps/cara-integrate-google-form/34.webp)

### Step 6: Set Up Auto-Reply Actions

35. Return to the Wajom platform under the Google Form section

No 1 - Select “Simpan ke List ini” (Save to this List)

No 2 - Click “Add Action”

![](/images/steps/cara-integrate-google-form/35.webp)

36. Select “Send Message to Customer”

This option sends a message to prospects who submit the Google Form

This message will be sent instantly to the prospect as soon as they hit submit. You no longer need to send messages manually

![](/images/steps/cara-integrate-google-form/36.webp)

37. Type the initial message you want to send to the prospect in the “Enter Your Message” field

![](/images/steps/cara-integrate-google-form/37.webp)

38. Example message sent to prospects right after they submit the form:

"Thank you. I have received the information shared by [First Name]. Shortly, [First Name] will receive the link to join the AUC Champion group."

![](/images/steps/cara-integrate-google-form/38.webp)

39. Click “Add Action”

![](/images/steps/cara-integrate-google-form/39.webp)

40. Click “Action”

![](/images/steps/cara-integrate-google-form/40.webp)

41. Click this dropdown.

![](/images/steps/cara-integrate-google-form/41.webp)

42. Select “Kirim Pesan ke Admin” (Send Message to Admin)

This step sends a notification message to the admin whenever a new lead arrives

![](/images/steps/cara-integrate-google-form/42.webp)

43. Click on the “Admin Phone” section

Enter your personal phone number or the WhatsApp number you monitor regularly so that you receive an instant alert for every new lead

You can add multiple numbers

![](/images/steps/cara-integrate-google-form/43.webp)

44. Click inside the “Enter Your Message” field

![](/images/steps/cara-integrate-google-form/44.webp)

45. Example message:

Praise be to God. New lead: [Nama Penuh] [No Whatsapp]

[ xxxx ] These brackets pull data dynamically from the Google Sheet linked to the Wajom List. Make sure the spelling inside the brackets matches the Google Sheet header exactly.

![](/images/steps/cara-integrate-google-form/45.webp)

46. Click “Save”

![](/images/steps/cara-integrate-google-form/46.webp)

47. Always remember to toggle ON to activate the integration from Google Forms to Wajom, and onwards to your WhatsApp and the prospect's WhatsApp

![](/images/steps/cara-integrate-google-form/47.webp)

48. Make sure it is Active

![](/images/steps/cara-integrate-google-form/48.webp)

> **Alert**: Alert! Ensure the "Google Form" integration toggle is switched ON

If not enabled, the Wajom system will not send intro messages automatically

### Step 7: Finalize Integration

49. Click “Save”

![](/images/steps/cara-integrate-google-form/49.webp)

50. Click the “Back” button

![](/images/steps/cara-integrate-google-form/50.webp)

51. Example of data successfully saved into the Wajom “List”

![](/images/steps/cara-integrate-google-form/51.webp)

## Tips and Best Practices

### ✅ Do’s

-   Set up your Evergreen Campaign and AI Chat before configuring integration
-   Test the integration with sample data first
-   Use consistent field naming between the form and sheet
-   Monitor notification emails to track performance
-   Back up your script code for safety

### ❌ Don’ts

-   Don't forget to toggle the integration switch ON
-   Don't use special characters in field names
-   Don't skip trigger setup—it is essential for automation
-   Don't test with real customer data during setup

## Troubleshooting

### Common Issues and Solutions

**Integration not working:**

-   Check that the trigger is set up correctly
-   Ensure the field mapping matches between the form and Wajom
-   Verify that the integration toggle is turned ON

**Messages not auto-sending:**

-   Check WhatsApp connection status
-   Check the admin phone number format
-   Verify script permissions in Google Apps

**Data not entering the List:**

-   Ensure column names are an exact match
-   Check Google Sheets connection
-   Verify Wajom API access

## Complete Automation Workflow

### Step 52: Evergreen Campaign Integration

As soon as a prospect submits the form, they can immediately receive follow-up content over several days

Click the green leaf logo to go to "Evergreen Campaign"

![](/images/steps/cara-integrate-google-form/52.webp)

> **Tip**: Tip! Make sure to use both the "Evergreen Campaign" & "Chat AI" features

EC is for automated follow-ups

Chat AI is for automatically replying to direct messages, handling objections, and closing deals even when you are not looking at your phone

### Implementation Example

53. Example of an "Evergreen Campaign" / drip campaign that Kak Miza has configured inside Kak Miza's Wajom

![](/images/steps/cara-integrate-google-form/53.webp)

54. Wajom Chat AI helps you close prospects as easily as smiling.

Alhamdulillah… Kak Miza & team effortlessly closed a VIP package sale worth RM1,626.28 with the help of Wajom Chat AI without Kak Miza interrupting the conversation between the prospect and Wajom Chat AI

Kak Miza designed Wajom Chat AI so it doesn't look like a robot

![](/images/steps/cara-integrate-google-form/54.webp)

## Next Steps

Once the integration is successful:

1.  **Test End-to-End**: Submit a test form and verify all automations are working
2.  **Setup Evergreen Campaign**: For automatic follow-ups (Tutorial 5)
3.  **Configure Chat AI**: To handle inquiries automatically (Tutorial 7)
4.  **Monitor Performance**: Track conversion rates and optimize

## Help and Support

If you encounter issues with the Google Forms integration:

-   Check Google Apps Script permissions
-   Verify the field mapping configuration
-   Test with sample data first
-   Contact Wajom support for technical assistance

> **Tip**: Tip! Before configuring the Google Forms Integration with Wajom, you should have already finished setting up "Evergreen Campaign" & "Chat AI"

# Google Sheets Booking Integration (3-Minute Setup)

Your website's `/api/book` endpoint automatically sends every new booking straight into a Google Sheet (which you can view on mobile or download as `.xlsx` Excel anytime).

## Step 1: Create a Blank Google Sheet
1. Go to [sheets.new](https://sheets.new) while signed into your SLTC Media Unit Google account.
2. Name the spreadsheet **"SLTC Convocation 2027 Bookings"**.

## Step 2: Paste the Apps Script
1. In the Google Sheet menu, click **Extensions → Apps Script**.
2. Delete any existing `function myFunction() {}` code and paste this entire script:

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Auto-create styled header row on the very first booking
    if (sheet.getLastRow() === 0) {
      var headers = [
        "Timestamp",
        "Pass ID",
        "Full Name",
        "Student ID",
        "Faculty",
        "WhatsApp",
        "Package",
        "Price (LKR)",
        "Convocation Date",
        "Time Slot",
        "Notes",
        "Status"
      ];
      sheet.appendRow(headers);
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight("bold").setBackground("#071426").setFontColor("#FFFFFF");
      sheet.setFrozenRows(1);
    }

    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString(),
      data.bookingId || "",
      data.fullName || "",
      data.studentId || "",
      data.faculty || "",
      "'" + (data.phone || ""), // Leading apostrophe preserves leading 0 in phone numbers
      data.packageName || "",
      data.priceLkr || "",
      data.convocationDate || "",
      data.timeSlot || "",
      data.notes || "",
      "Pending"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

3. Press **Ctrl + S** to save.

## Step 3: Deploy as Web App
1. Click the blue **Deploy → New deployment** button (top right).
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Set:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` *(required so your Next.js server can post rows without OAuth prompts)*
4. Click **Deploy**, click **Authorize access** (if Google shows "Google hasn't verified this app", click *Advanced → Go to Untitled project (unsafe) → Allow*), and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## Step 4: Add the URL to `.env.local`
Create a file named `.env.local` in your project root (or add this environment variable in Vercel when deploying):

```env
GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

Restart `npm run dev`, submit a test booking at `http://localhost:3000/book`, and watch the styled header + booking row appear live in your Google Sheet!

---

## Changing the Fixed Convocation Date or Time Slots Later
Open `src/data/graduationData.ts` and edit:
- `CONVOCATION_DATE` (currently `"May 21, 2027"`)
- `BOOKING_TIME_SLOTS` (currently 7 one-hour slots from `08:30 AM` to `05:30 PM`)

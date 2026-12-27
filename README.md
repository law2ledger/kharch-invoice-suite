# Kharch + Invoice Suite

Live: **https://law2ledger.github.io/kharch-invoice-suite/**

Ek single-file HTML app — do tools ek hi file me:

- **Kharch / Bank Statement** — Excel ya manual entries se bank statement template generate karta hai (Date, Narration, Withdrawals, Deposits, Balance).
- **Invoice / Voucher** — invoice aur voucher banane ke liye.

File: `kharch-invoice-suite.html` — browser me kholiye, koi install nahi chahiye (SheetJS aur JSZip file ke andar embedded hain).

## Desktop app ki tarah install (Chrome / Edge)

1. Upar wala live link Chrome ya Edge me kholiye.
2. Address bar ke right side me **Install** icon par click karein, ya top bar me **⬇ Install App** button dabaiye.
3. App apne alag window me khul jayega (address bar nahi), aur desktop / Start menu me icon ban jayega.

Ek baar load hone ke baad ye offline bhi chalta hai (service worker `sw.js` file cache kar leta hai).

Update: app khud naya version le leta hai (HTML network-first aata hai, cache sirf offline ke liye) — dobara install karne ki zaroorat nahi, wahi installed app update ho jata hai.

## Kharch generator — Excel upload

Do format chalte hain:

1. **Expense Name, Total Amount, Minimum, Maximum, Round To**
2. **Tally Group Summary jaisa**: Particulars + Debit / Credit — naam Expense Name me, Debit ya Credit ka amount Target Amount me (Grand Total row chhod di jaati hai).

Minimum, Maximum aur Round To ke liye ek optional **Bulk Set** box hai — rupee value ya target ke % me — "Sabhi Rows Par Apply" aur "Sirf Khaali Rows Me Bharo" buttons ke saath.

## Files

| File | Kaam |
| --- | --- |
| `kharch-invoice-suite.html` | Main app |
| `index.html` | Root link se app par redirect |
| `manifest.webmanifest` | PWA manifest (naam, icon, standalone display) |
| `sw.js` | Service worker — offline cache |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | App icons |

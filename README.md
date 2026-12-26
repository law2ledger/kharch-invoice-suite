# Kharch + Invoice Suite

Ek single-file HTML app — do tools ek hi file me:

- **Kharch / Bank Statement** — Excel ya manual entries se bank statement template generate karta hai (Date, Narration, Withdrawals, Deposits, Balance).
- **Invoice / Voucher** — invoice aur voucher banane ke liye.

File: `kharch-invoice-suite.html` — browser me kholiye, koi install nahi chahiye (SheetJS aur JSZip file ke andar embedded hain).

## Kharch generator — Excel upload

Do format chalte hain:

1. **Expense Name, Total Amount, Minimum, Maximum, Round To**
2. **Tally Group Summary jaisa**: Particulars + Debit / Credit — naam Expense Name me, Debit ya Credit ka amount Target Amount me (Grand Total row chhod di jaati hai).

Minimum, Maximum aur Round To ke liye ek optional **Bulk Set** box hai — rupee value ya target ke % me — "Sabhi Rows Par Apply" aur "Sirf Khaali Rows Me Bharo" buttons ke saath.

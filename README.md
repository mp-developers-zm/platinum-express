# Platinum Express Books

Billing, bookkeeping and transport operations for Platinum Express Logistics Limited: quotations, pro-formas, tax invoices, receipts, credit notes, delivery notes, clients, expenses, double-entry books — plus trips & bookings (POD upload, trip costs, driver advances, multi-trip invoicing, trip sheets), hired trucks, fuel efficiency, a Fleet section (Yango cars with daily driver cash-ins, Congo ⇄ Zambia and Lusaka ⇄ Ndola dispatch boards with ETA, hired-truck payment tracker — `fleet.js`), maintenance reminders, tyre register, documents & permits, suppliers, parts store, payroll with payslips, loans, alerts and transport reports (`ops.js`).

- Staff control (v12): workers see no money; only the admin deletes; workers can only move saved records forward; tamper-proof activity log in `pe_audit` (Team activity page, admin only); admin creates logins (`pe_create_staff`). Database setup files are kept privately, not on this site.
- System health (v17): records load in a fixed order (nothing skipped or doubled past 1,000 records); a page that crashes shows a notice while the rest of the app keeps working; app errors and slow starts (over 5 s) are reported to the admin's Team activity as "App problem" (`pe_error`, at most 5 a minute per person). Database setup kept privately.
- Craft layer (v18, `craft.css` / `craft.js`): buttons squish when pressed, totals pop in, wrong sign-ins and invalid fields shake and turn red, a shimmer skeleton shows while the books load, the toast springs in and uses the full phone width, and every phone table shows its column names next to each value (the labels were blank before). All motion turns off for people who ask their phone for reduced motion.
- Letters on the company letterhead (`letters.js`), PDF download.
- Login and data: Supabase project isell-website (`pe_records`, `pe_profiles`; POD and document scans are stored as `col = 'files'` rows and loaded on demand). Row-level security per staff role: Admin, Accounts, Clerk, View only.
- The first account created becomes the Admin; everyone after that waits for the Admin to give them a role in Settings › Staff.
- Static site — host on GitHub Pages from the `main` branch root.

Built by M&P Developers.

## Security (checked 1 Dec 2026)
- Only the Supabase **publishable** key is in the page; no secrets in code or Git history.
- Row Level Security on `pe_records` / `pe_profiles`; logged-out visitors are refused; new sign-ups (incl. iSell customers) are `pending` with no access; users can change only their own display name; only an admin can change roles (`pe_set_role`); the owner setup code only works while no admin exists.
- Content-Security-Policy (scripts only from this site and jsDelivr), Subresource Integrity on every CDN script, frame-busting, safe links (http/https only), uploads limited to photos/PDF and opened only as photo/PDF, CSV formula-injection guard.
- Libraries: supabase-js 2.120.0, jsPDF 4.2.1, html-to-image 1.11.13, qrcode-generator 1.4.4 (no known advisories). When upgrading one, update its `integrity` hash too.

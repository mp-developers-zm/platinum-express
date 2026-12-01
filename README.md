# Platinum Express Books

Billing, bookkeeping and transport operations for Platinum Express Logistics Limited: quotations, pro-formas, tax invoices, receipts, credit notes, delivery notes, clients, expenses, double-entry books — plus trips & bookings (POD upload, trip costs, driver advances, multi-trip invoicing, trip sheets), hired trucks, fuel efficiency, maintenance reminders, tyre register, documents & permits, suppliers, parts store, payroll with payslips, loans, alerts and transport reports (`ops.js`).

- Login and data: Supabase project isell-website (`pe_records`, `pe_profiles`; POD and document scans are stored as `col = 'files'` rows and loaded on demand). Row-level security per staff role: Admin, Accounts, Clerk, View only.
- The first account created becomes the Admin; everyone after that waits for the Admin to give them a role in Settings › Staff.
- Static site — host on GitHub Pages from the `main` branch root.

Built by M&P Developers.

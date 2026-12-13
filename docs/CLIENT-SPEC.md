# Medical Equipment Inventory, Sales, Cash and Profit System — client specification

Source: client document "hospital-inventory-manage" (Google Drive, 29-11-2026), copied here so the AI worker can read it. Build every section. If a detail is not written, choose the normal behaviour of a complete inventory and accounting system and write it under "Assumptions" in the PR. Do not leave a feature out because it is not mentioned in detail.

Repos: API = `ikbalsazib/Hospital-Inventory-Manage-Api`, Admin = `ikbalsazib/Hospital-Inventory-Manage-Admin`. Each Issue is in exactly one repo (backend in API, screens in Admin).

## 0. Follow the reference projects (very important)

Same way of working as the developer's existing projects: API reference = `ikbalsazib/SaleEcom-Api` (NestJS 10, Mongoose, JWT), Admin reference = `ikbalsazib/SaleEcom-Vendor-Panel` (Angular, Material). The Issues repeat the important conventions inside their text.
- Same tech stack, package manager, language settings, folder structure (modules, controllers, services, DTOs, models, routes, shared helpers, UI folders for pages, components, services, layouts, guards).
- Same file and class naming, API response and error format, validation, pagination and filter style, environment/config handling.
- Same login and authentication method: login, token handling, refresh, logout, password change/reset, route guards, how roles and permissions are checked on the API and hidden in the UI. Do not invent a new login system; extend the reference one with the roles in section 1.
- Same UI building blocks and layout pattern of the Vendor Panel (sidebar, tables, forms, dialogs, toasts) but with the visual design from section 12.
- Same lint, test and build setup so the worker's checks run the same way.

Source of the business rules: the client's Excel "Sales Report September 2026" (one sheet per hospital, one row per stent sold). The client sells medical equipment (mainly coronary stents). Tags: [EXCEL] = from the client's sheets. [ADDED] = not in the Excel (no purchase, stock, supplier, cost, cash or expense data there); added so the system is a complete inventory and business system.

Money: Bangladeshi Taka (BDT, symbol ৳), whole numbers, Bangladeshi digit grouping (1,00,000). Never use floating point for money. Dates shown as DD-MM-YYYY. All screens in English; labels must be easy to translate to Bangla later.

## 1. Users and access
- Roles: Owner (everything, including cost, profit, cash, bank), Manager (everything except profit and bank balances unless allowed), Staff (enter purchases, cases, stock; no cost price, profit or bank). The Owner can edit what each role can see and do (per module: view / create / edit / cancel / export).
- Login, password change and reset by Owner, session timeout, login history.
- Every create, update and cancel is written to an audit log (who, when, old and new value). Records are cancelled with a reason, never hard-deleted.

## 2. Setup and master data
All lists can be added, edited, deactivated and searched. Nothing is hard-coded; the client must be able to add new things later.

### 2.1 Hospitals / customers [EXCEL]
Name, short name, address, phone, contact person, default charge rule (see 6), default doctor/technician pay (optional), opening balance (what they owe at start). The client's 8 hospitals are only starting data.

### 2.2 Doctors (consultants) [EXCEL]
Name, title (Prof., Asso. Prof., Asst. Prof., Dr.), speciality, phone, hospitals they work with (many hospitals per doctor), default commission (optional), opening balance. Doctors can be added any time, also quickly from inside the case entry screen.

### 2.3 Technicians [EXCEL]
Name, phone, default pay, opening balance. A case can have more than one technician.

### 2.4 Suppliers [ADDED]
Name, address, phone, contact person, country, opening balance.

### 2.5 Category and sub-category [ADDED]
Set by the client (example only: Coronary Stent > Drug-eluting stent; Medicine; Balloon; Guidewire; Catheter; Accessories). Two levels. Each category decides which fields and which size attributes its products use (2.6, 2.7).

### 2.6 Size and attribute setup [EXCEL, extended]
The client must be able to create these without a developer.
- Attribute types (created by the client): name, unit, type (number or list). Examples: Diameter (mm), Length (mm), French size (Fr), Volume (ml), Color, Model. Seen in Excel: diameter 2.25, 2.5, 2.75, 3.0, 3.5 and length 12, 15, 18, 22, 26, 30, 34, 38, shown as 2.5*26.
- Attribute values: allowed values per attribute (Diameter: 2.25, 2.5, 2.75, 3.0, 3.5).
- A category chooses which attributes apply. A product variant = product + one value for each attribute of its category. Show size as a short label (2.5*26), and let the user create a missing value on the spot.
- Products with no size (medicine, accessories) have no attributes.

### 2.7 Products [EXCEL + ADDED]
- Name, code/SKU (auto if empty), category, sub-category, brand/manufacturer, model, unit (piece, box, vial), default selling price, reorder level, active flag, photo, note. Seen in Excel: Resolute Onyx (90,000), Onyx TruCor (50,000), Prevail, Integrilin (a medicine on the same bill). Starting data only.
- Configurable lot fields per category: a settings screen where for each category the client switches each field on or off and marks it required. Fields to offer: lot/batch number, serial number, manufacturing date, expiry date, barcode/QR, MRP, country of origin, registration or licence number, warehouse/location, supplier batch reference, note, plus any extra field the client creates (text, number, date, yes/no, list). Whatever is on appears in the purchase screen, stock screens, sale lot picker and reports. Lot number and expiry are on by default for stents.
- Optional serial tracking: when on for a category, every unit has its own serial number and can be traced individually.

### 2.8 Other setup
Company profile (name, logo, address, phone, bill footer), units, warehouse/locations (at least one default store), document numbering (purchase, case, invoice, challan, receipt, voucher: prefix + running number, per financial year), financial year, expense categories (7A), payment methods, low stock and expiry alert days.

## 3. Purchase by lot [ADDED]
- Purchase order (optional): supplier, products, quantities, expected date, status (open, partly received, received, cancelled).
- Purchase receipt (goods received; one supplier invoice): date, supplier, invoice number, invoice photo/PDF attachment, warehouse. Lines: product, size attributes, lot number, expiry date and any other field on for that category, quantity, unit purchase price. Many lots of the same product and size in one receipt are allowed.
- Bulk upload of lots: download an Excel template (columns follow the fields on for the category), fill it, upload; preview with errors per row, user fixes and confirms, then the receipt is created. Duplicate lot numbers are flagged.
- Extra costs on a receipt: freight, customs/duty, clearing, bank charge, other. Shared over lines by value or by quantity (user chooses) to give every lot a landed unit cost.
- Lot number is stored exactly as typed, keeping leading zeros (0013220542 and 13105603 both exist). Product + size + lot number must be unique within a supplier receipt history; a repeated lot number from a new receipt adds to the same lot only if the user confirms.
- Lot-wise cost (core rule): the same product and size can be bought in different lots at different prices (lot A at 100, lot B at 150). Each lot keeps its own unit cost; cost is never averaged unless the Owner switches an averaging setting on. A sale from lot A costs 100, from lot B costs 150; profit uses the cost of the lot actually sold.
- Purchase return to supplier (reduces stock, reduces supplier due or creates a credit).
- Supplier payments: amount, date, method, account (see 7). Supplier due = invoice + extra costs paid - payments - returns.

## 4. Stock
- Stock is kept per lot (product + size + lot + expiry + warehouse). Balance = opening + received - sold - returned - written off ± adjustments ± transfers.
- Opening stock: enter stock already in hand (lot, expiry, quantity, unit cost) before the first receipt.
- Lot picker in case entry: after product and size, list every lot of that product and size that has stock: lot number, expiry, available quantity, and (Owner only) unit cost. Sorted by earliest expiry first. Blocked: lot with zero stock or past expiry (Owner can allow an override with a reason).
- Stock transfer between warehouses/locations (if more than one).
- Sales return (patient/hospital returns an unused item): stock returns to the same lot, case amounts reversed with a credit note.
- Write-off: damaged or expired items with reason, valued at lot cost, reported as loss.
- Physical stock count: start a count, enter or scan counted quantities per lot, see differences, approve to post adjustments (audit-logged).
- Barcode/QR: a lot can have a barcode; on mobile the camera can scan it to find the lot in case entry and stock count. Print lot labels.
- Alerts (dashboard and list): lots expiring in 30/60/90 days (setting), expired stock, low stock per product/size (reorder level).
- Traceability: from a lot number list every patient, hospital, doctor and date it went to (recalls). From a patient list the lot(s) used.

## 5. Sales case [EXCEL]
A case = one procedure for one patient. Header: date, hospital, patient name, patient ID, consultant doctor (select from list, add new on the spot), technician(s), collected-by (company / technician / doctor / hospital), note. One case can have several lines; lines of the same patient stay together (the Excel repeats the patient or leaves it blank). Line: product, size, lot number (from the lot picker), quantity (R.O quantity / O.T quantity in the Excel are just quantity by product), unit price (default from product, editable). Medicine (Integrilin) is just another line.
- Patient name and ID may be saved empty with a warning (Excel has many blanks); a report lists them.
- Saving reduces lot stock; cancelling returns it.
- Print: invoice/bill and delivery challan for the hospital (company logo, case details, lot numbers and sizes, totals, signature lines), clean A4 print layout. Quotation (optional) before a case.

## 6. Money calculation per case [EXCEL; confirm with client]
- Gross = sum of line prices (Stent Price) + medicine amount (Integrilin).
- Doctor discount: typed per case.
- Patient party less: typed per case.
- Hospital / OT charge: each hospital has a default rule, percent of gross or fixed amount, overridable per case. Seen: Green Life 5% (4,500 on 90,000), Labaid 5% (4,500), Ship 3% (2,700 on 90,000; 2,000 on a 50,000 line, so not always an exact percentage).
- Special discount (Labaid only, "3%"): 2,565 on a 90,000 stent = 3% of (90,000 - 4,500). Optional per-hospital rule, applied after the hospital charge; confirm with the client.
- Doctor pay and technician pay: amount per case (seen 15,000-20,000 and 2,000-5,000; one sheet combines both). Default per hospital or doctor, editable per case.
- Office amount = Gross - doctor discount - patient party less - hospital charge - special discount - doctor pay - technician pay.
- Gross profit [ADDED] = Office amount - lot cost of the items sold. (The Excel never subtracts purchase cost, so its "Office Amount" is not real profit.)
- Calculated values and lot cost are saved on the case at save time (snapshot), so later price changes do not change old cases. Round percentages to whole Taka.

## 7. Cash and bank [ADDED]
- Accounts: Cash in hand, any number of bank accounts (bank, branch, account name, last digits only; never full account numbers), mobile banking (bKash, Nagad). Opening balance and date for each.
- Transactions: every money movement is a transaction on one account, with date, amount, method, reference, note and linked document.
  - Cash in: collection from hospital/patient party against cases or invoices (partial payments allowed), owner investment, loan received, other income, bank interest.
  - Cash out: supplier payment, doctor pay, technician pay, expenses, owner withdrawal, loan repayment, bank charges.
  - Transfer between own accounts (cash to bank, bank to cash): not income or expense.
- Live balance of each account and the total. Daily cash book, account statements for any range with opening and closing balance.
- Reconciliation: tick transactions that match the bank statement, see unmatched ones. Manual only, no bank integration.
- Receivable per hospital (billed - collected - credit notes) with aging 0-30, 31-60, 60+ days. Payable to suppliers, doctors, technicians. A ledger per party with every entry. Statements for hospital, supplier, doctor and technician.
- Transactions cannot be deleted; cancel with reason (audit log keeps them).

## 7A. Expenses [ADDED]
- Expense categories and sub-categories (rent, salary, transport, courier, utilities, marketing, repair, entertainment, bank charge, other).
- Entry: date, category, amount, paid from (account), paid to, note, receipt photo. Saving creates the cash-out transaction.
- Recurring expenses (monthly rent, salary) give a monthly reminder; the user confirms (nothing pays automatically).
- Monthly budget per category; actual vs budget.

## 8. Reports
Every report: date-range filter, totals, search/sort, export to Excel and PDF, works on a phone.

Hospital reports [EXCEL + ADDED]
- Hospital sales sheet in the same column order and with the same header totals as the client's Excel (total Resolute Onyx, Onyx TruCor, Prevail, Integrilin, total stents, total office amount), for one hospital and date range.
- Hospital-wise supply/sales summary: for every hospital, how many items and how much money worth of goods supplied in the period, by product and by month; billed, collected, due. Ranking of hospitals by value.
- Hospital statement/ledger and receivable aging.

Doctor reports [ADDED]
- Doctor-wise sales: for every doctor, how many cases, how many stents/items and how much money worth of sales against that doctor (selected in the case), in a period; by hospital, by product, by month; ranking of doctors; trend.
- Doctor commission: earned, paid, due; doctor statement/ledger.
- Same for technicians (cases, pay earned, paid, due).

Profit and loss (owner's main report) [ADDED]: Sales (gross) - discounts - patient party less - hospital charges = net sales; - cost of items sold (lot-wise cost) = gross profit; - doctor pay - technician pay = contribution; - expenses by category = net profit or loss. Month-by-month comparison, year to date. Profit also by lot, product, size, category, hospital, doctor, technician and case.

Cash reports: cash flow (in and out by category, opening and closing balance per account), account balances, daily cash book, bank and cash statements with reconciliation status, receivable and payable aging.

Stock and purchase reports: stock by product / size / lot with quantity, cost and value; total stock value; expiry report (expired, 30/60/90 days); low stock; stock movement history; stock count differences; write-offs and returns; lots with different costs for the same product and size; purchase by supplier and by lot with landed cost; price comparison across lots and suppliers.

Other: sales by product, size, category, month; best and slowest moving items; expense report by category/month/account and budget vs actual; business position today (cash and banks + receivable + stock value - payables, labelled as a management summary, not an audited balance sheet); lot traceability; missing-data report (cases without patient name/ID or lot, lots without expiry); audit log report.

## 9. Owner dashboard (mobile first) [ADDED]
Owner sees the whole business from a phone. Show: money in cash and in each bank (total and per account); today and this month cash in and cash out; sales today and this month; top hospitals and top doctors this month; stents sold by product; stock in hand (count and value); lots expiring soon and low stock; receivable and payable totals; this month's expenses; gross profit and net profit or loss. Tap any figure to open its detail list. Case entry, expense entry, cash in/out entry and lot scanning must be easy on a phone. Installable as a PWA (home-screen icon, stays logged in), works at phone widths from 360 px.

## 10. Import of existing data [EXCEL]
Import the current sheets (one hospital per sheet, header in row 6, data from row 7) as cases, with preview and error list before saving. Skip empty rows and total/formula rows. Handle dates written as text (13-9-2026) and real dates, and show doubtful dates (possible day/month swap) for the user to fix. Imported cases have no cost until the lot has a cost. Also import opening balances and opening stock from Excel.

## 11. Other things a complete system must have
Global search; filters and saved date ranges; pagination and fast lists; attachments (invoice photo, receipt); notifications on the dashboard (expiry, low stock, due payments); Excel export of any list; database backup/export option for the Owner; empty-state and validation messages in plain words; confirm before cancelling; keyboard-friendly forms on desktop; no data loss when the phone connection drops while saving a case (clear error, keep the form filled).

## 12. Design guideline (must look made by a human designer, not generated)
Goal: a calm, serious business tool in the style of well-made accounting or ERP software, not a template dashboard.

Do not: purple/indigo/blue-to-pink gradients, glass or blur cards, neon glow, big gradient headings, emojis as icons, an icon on every heading, huge rounded cards with soft drop shadows on everything, a hero banner on the dashboard, rainbow KPI cards, 3D or donut-heavy charts, "Welcome back" fluff, stock phrases like "Unlock insights", identical equal-sized card grids for everything.

Do:
- Colour: warm off-white page (#F7F6F2), white surfaces, ink text (#1E2A32), muted secondary text (#5F6B73), thin 1px borders (#DDDAD2). One accent colour only, deep teal (#1F5F5B) for buttons, links, active menu; hover #184B48. Muted status colours: positive #2F7D4F, warning #B7791F, danger #B03A2E, only for real status (expiry, due, loss), never decoration. Profit/loss figures: plain dark text with a small sign, red only for negative.
- Type: one family. Latin: IBM Plex Sans or Source Sans 3; Bangla: Noto Sans Bengali. Body 14 px desktop, 16 px mobile. Tabular numbers for money, right-align all number columns. Sentence case labels ("Purchase receipt", not "PURCHASE RECEIPT"). Bold only for totals and headings.
- Shape and spacing: 4 px corner radius, almost no shadows (one subtle shadow only for menus and dialogs), spacing on a 4/8 px scale, consistent page padding. Dense tables with thin row lines, sticky header, no zebra, row hover highlight.
- Layout: fixed left sidebar with text labels grouped by work (Sales, Purchase, Stock, Money, Reports, Setup), plain top bar with page title, search and user menu. Page = title, filter row, table or form. Forms in clear sections, labels above fields, required marks, inline error text. Dashboard = top strip of 5-6 key figures as plain numbers with small labels, then compact tables (top hospitals, top doctors, expiring lots, dues) and two simple charts (monthly sales vs profit bars; cash in vs out lines) with direct labels, no 3D.
- Icons: one consistent outline set (Lucide), only in the sidebar and on action buttons.
- Mobile: bottom bar with four items (Home, Sales, Stock, Money) and a More menu; list rows as stacked rows, not shrunken tables; 44 px touch targets; case entry as a short step-by-step form; sticky Save button.
- Words: real, specific text ("3 lots expire within 60 days", "No cases in this date range. Change the dates or add a case."), not marketing text.
- Print: invoice, challan and statements as plain black-and-white A4 layouts with the company logo.
- One set of reusable components (buttons, inputs, table, dialog, badge, tabs) so every screen looks the same.

## 13. Phasing note
The client's suggested split (Phase 1 core inventory and sales, Phase 2 money and reporting) is NOT used: the worker has no issue limit, so all Issues are created in one chain per repo. Logic Issues (lot cost, stock, calculation, cash and bank, reports) use a stronger model level; screen Issues use the default.

## 14. Assumptions to confirm with the client (use meanwhile; do not stop work)
1. Special-discount base: 3% of the amount after the hospital charge.
2. Hospital charge: percent or fixed per hospital, overridable per case.
3. The client buys and holds its own stock (not consignment at hospitals).
4. Doctor and technician pay: default per hospital, overridable per case.
5. Gross profit counts product landed cost; net profit also subtracts entered expenses.
6. Cost is per lot (no averaging) unless the Owner turns an averaging setting on.
7. Bank accounts are manual (no bank integration).
8. Prices include no VAT/tax handling; if VAT or tax on invoices is needed, add it as a setting later (not confirmed).

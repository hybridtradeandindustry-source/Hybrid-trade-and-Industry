# SOFTWARE DEVELOPMENT, DELIVERY AND ACCEPTANCE AGREEMENT

**Contract reference:** `[CONTRACT-NO]`  
**Date of this Agreement:** `[CONTRACT DATE]`  
**Place of execution:** `[CITY], Ethiopia`

> **Important.** This document is a commercial agreement drafted from the actual source code and project documentation of the software described below. It is **not legal advice**. Clauses marked **[LEGAL REVIEW REQUIRED]** should be reviewed by an Ethiopian-qualified lawyer before signing. Neither Party should treat this template as a guarantee of enforceability under Ethiopian law.

---

## PARTIES

This Software Development, Delivery and Acceptance Agreement (the **“Agreement”**) is entered into by and between:

**1. The Developer**

| | |
|---|---|
| Legal name | `[DEVELOPER / COMPANY LEGAL NAME]` |
| Legal form | `[e.g. Private Limited Company / Sole proprietor]` |
| Registration / TIN | `[REGISTRATION NUMBER / TIN]` |
| Registered address | `[FULL ADDRESS, CITY, ETHIOPIA]` |
| Represented by | `[FULL NAME, TITLE]` |
| Email / phone | `[EMAIL]` / `[PHONE]` |

(the **“Developer”**)

**and**

**2. The Client**

| | |
|---|---|
| Legal name | `[CLIENT LEGAL NAME]` |
| Legal form | `[e.g. Private Limited Company]` |
| Registration / TIN | `[REGISTRATION NUMBER / TIN]` |
| Registered address | `[FULL ADDRESS, CITY, ETHIOPIA]` |
| Represented by | `[FULL NAME, TITLE]` |
| Email / phone | `[EMAIL]` / `[PHONE]` |

(the **“Client”**)

The Developer and the Client are each a **“Party”** and together the **“Parties”**.

---

## RECITALS

A. The Developer has designed, built and configured a web-based enterprise operations platform for block manufacturing and plastic recycling (the **“Software”**), as implemented in the project source repository inspected for this Agreement.

B. The Software is **complete for the scope set out in this Agreement** and is being formally delivered to the Client for acceptance.

C. The Parties have agreed that the total contract price for the completed Software (development, implementation of the features listed in Schedule A, and the handover described in this Agreement) is **ETB 350,000 (three hundred fifty thousand Ethiopian Birr)**.

D. The Parties wish to record the agreed scope, the completed nature of the work, payment, ownership, warranty, maintenance, and the distinction between (i) defect correction of delivered functionality and (ii) new development.

**NOW, THEREFORE**, the Parties agree as follows.

---

## 1. DEFINITIONS

In this Agreement:

**“Acceptance”** means the Client’s written confirmation that the Software has been delivered in accordance with Schedule A, or deemed acceptance under Clause 8.

**“Additional Work”** means any new feature, enhancement, redesign, additional integration, change to business rules, extra user role, extra factory or organisation, extra report, extra language, extra environment, or other development that is not a Warranty Defect in the originally delivered functionality listed in Schedule A.

**“Confidential Information”** means non-public technical, commercial or operational information of a Party, including source code, credentials, business data, and this Agreement’s commercial terms.

**“Contract Price”** means ETB 350,000 (three hundred fifty thousand Ethiopian Birr), being the all-in agreed fee for the completed Software as scoped in Schedule A, exclusive of the items listed in Clause 5.4 and Clause 16 unless the Parties expressly state otherwise in Schedule B.

**“Documentation”** means the project files `README.md`, `RUN.md`, `sync-agent/README.md`, database migration files under `supabase/migrations/`, in-application user interface labels, and any handover notes listed in Schedule C. It does **not** include a separate printed user manual unless attached as a numbered annex.

**“Environment”** means the production (and, if used, development and demo) hosting, database and related configuration needed to run the Software.

**“Software”** means the completed web application branded in the source as **HYBRID** / **Hybrid Block and Plastic Recycling Factory** (package name `elecnovaerp`), including the Next.js application, the Supabase schema and related API routes, the mobile web routes, and the Sage 50 sync-agent package **as implemented**, together with configuration required for the Client’s organisation as described in Schedule A.

**“Third-Party Services”** means services not developed by the Developer that the Software depends on, including but not limited to Supabase (authentication, PostgreSQL, storage, row-level security), hosting of the Next.js application, xAI / OpenAI (or other OpenAI-compatible LLM) for natural-language AI features, and the Client’s own Sage 50 installation.

**“Warranty Defect”** means a reproducible failure of the Software to perform a function that (a) is listed in Schedule A as delivered, (b) existed in the originally delivered code as at Acceptance, and (c) is not caused by an excluded cause under Clause 12.3.

**“Warranty Period”** means the period of **`[WARRANTY DURATION, e.g. 90 (ninety) calendar days]`** starting on the Acceptance Date.

---

## 2. NATURE OF THIS AGREEMENT — COMPLETED PROJECT

2.1 This Agreement is a **delivery and acceptance contract for software that has already been developed**. It is not a specification of future unpaid work.

2.2 The Developer’s obligation under the Contract Price is to **hand over, install/configure as agreed, and support Acceptance** of the Software described in Schedule A, and to correct Warranty Defects during the Warranty Period.

2.3 **The Contract Price does not purchase unlimited future development.** After Acceptance, only Warranty Defects (Clause 12) and, if the Parties sign Schedule D, included maintenance tasks (Clause 13) are covered without a new fee. All Additional Work requires a written change request and a separate fee (Clause 14).

2.4 Nothing in marketing language, README feature tables, internal implementation plans (including `docs/AI_IMPLEMENTATION_PLAN.md`), commented-out user-interface tabs, or unimplemented placeholders in the source code expands the delivered scope beyond Schedule A.

---

## 3. PROJECT NAME AND BUSINESS CONTEXT

3.1 **Project name (as in the application):** Hybrid Block and Plastic Recycling Factory (short name: HYBRID).

3.2 **Business context implemented in the Software:** a single organisation with two factories:

- Block Factory (concrete block production); and  
- Plastic Recycling Factory,

with a company-wide (“combined”) view and factory-scoped views, using Ethiopian Birr (ETB) as the application currency.

3.3 The Client’s trading name, organisation legal name in the live database, and domain name shall be as recorded at handover: **`[LIVE ORGANISATION NAME / DOMAIN]`**.

---

## 4. CONTRACT PRICE

4.1 The total agreed price for the completed Software and the deliverables in Schedule A is:

### **ETB 350,000 (three hundred fifty thousand Ethiopian Birr)**

4.2 **[LEGAL REVIEW REQUIRED — VAT]** The Parties shall state clearly whether the Contract Price is:

- **Option A:** inclusive of Ethiopian VAT; or  
- **Option B:** exclusive of VAT, in which case VAT at the applicable rate shall be added and shown on the invoice.

**Selected option:** `[INCLUSIVE OF VAT / EXCLUSIVE OF VAT — STATE RATE IF EXCLUSIVE]`.

4.3 The Contract Price covers only the scope in Schedule A. It does **not** cover:

- hosting, domain, SSL, or Supabase subscription fees;  
- LLM / AI API usage fees;  
- the Client’s Sage 50 licences or a production ODBC/SDK connector to Sage 50 (see Clause 6.8 and Schedule A, known limitations);  
- SMS, transactional email gateways, or payment gateways (none are implemented);  
- native iOS/Android store applications (the mobile layer is a responsive web / PWA-style route group);  
- training beyond any hours listed in Schedule C;  
- Additional Work.

---

## 5. PAYMENT TERMS AND PAYMENT STATUS

5.1 **Currency and method.** All amounts are in Ethiopian Birr. Payment shall be made by **`[BANK TRANSFER / CHEQUE / OTHER]`** to:

| | |
|---|---|
| Account name | `[DEVELOPER ACCOUNT NAME]` |
| Bank | `[BANK NAME, BRANCH]` |
| Account number | `[ACCOUNT NUMBER]` |
| CBE / SWIFT (if any) | `[IF APPLICABLE]` |

5.2 **Payment status as at the date of this Agreement** (complete as applicable):

| Item | Amount (ETB) | Date | Status |
|---|---:|---|---|
| Amount already paid | `[AMOUNT PAID]` | `[PAYMENT DATE(S)]` | `[Received / Pending confirmation]` |
| Amount due on signing / Acceptance | `[AMOUNT DUE NOW]` | `[DUE DATE]` | Due |
| Remaining balance after this payment | `[BALANCE]` | `[FINAL DUE DATE]` | `[Paid in full / Outstanding]` |
| **Contract Price** | **350,000** | | |

If nothing has been paid: the full **ETB 350,000** is outstanding and payable according to Schedule B.

If the Contract Price has already been paid in full: the Parties record that **the balance is ETB 0 (zero)** and ownership transfer under Clause 10 takes effect on the later of (i) the date of this Agreement and (ii) the Acceptance Date.

5.3 **Invoices.** The Developer shall issue a tax invoice for each payment. The Client shall pay undisputed invoices within **`[e.g. 7 / 15]`** calendar days of receipt, unless Schedule B states otherwise.

5.4 **Late payment.** If any sum remains unpaid after the due date, the Developer may:

(a) suspend access to Developer-controlled hosting, support, Warranty work, and maintenance until payment is received; and  
(b) **[LEGAL REVIEW REQUIRED]** charge interest on overdue amounts at **`[RATE % per annum / National Bank of Ethiopia reference, if lawful]`**, or as otherwise permitted by applicable Ethiopian law.

5.5 **No set-off.** The Client shall not withhold the Contract Price because it later wants Additional Work, except for a documented Warranty Defect that makes the Software substantially unusable, in which case the Parties shall first follow Clause 8 and Clause 12.

5.6 Full details of instalments (if any) are in **Schedule B**.

---

## 6. SCOPE OF THE COMPLETED SOFTWARE

The delivered Software, as implemented in the repository, consists of the following. Detail is in **Schedule A**. This Clause is a summary only.

### 6.1 Technology stack (as implemented)

- **Application:** Next.js (App Router), React, TypeScript, Tailwind CSS, Radix UI components.  
- **Client state:** TanStack Query and Zustand.  
- **Backend / data:** Supabase (Auth with email/password, PostgreSQL, Storage, Row Level Security).  
- **Reports export:** jsPDF / jspdf-autotable and SheetJS (`xlsx`).  
- **AI language layer (optional at runtime):** OpenAI-compatible API, preferring xAI Grok when `XAI_API_KEY` is set, otherwise OpenAI when `OPENAI_API_KEY` is set. Numerical production, yield, capacity and credit-score calculations are implemented in application code, not solely by the language model.  
- **Companion package:** `sync-agent/` — a Node.js Windows-oriented agent that POSTs Sage-shaped data to `/api/sage/sync`.  
- **Deployment model documented in the project:** Next.js application hosted on a platform such as Vercel (or equivalent), with separate Supabase projects for development, demo and production as described in `RUN.md`. Actual production host: **`[HOSTING PROVIDER, e.g. Vercel]`**. Actual database host: **Supabase**.

### 6.2 Major modules delivered in the user interface

The dashboard navigation and corresponding pages deliver:

1. **Login and authentication** — email/password via Supabase Auth; session-based access to dashboard and mobile routes.  
2. **Organisation and factory scoping** — Block Factory, Plastic Recycling, and combined company view.  
3. **Dashboard** — operational overview metrics.  
4. **Finance** — finance overview, Sage-oriented reconciliation workspace, customer statements export, finance reports panel, finance settings.  
5. **Operating expenses** — categories and operating expense records (cash/bank), posting workflow as implemented.  
6. **Production** — Block Factory batches, daily production logs, yield-related settings, recycling production counts (material received / processed output / waste), PDF/Excel production export.  
7. **Recycling stock** — plastic recycling stock view (hidden when the view is Block-only).  
8. **Purchasing** — material purchases from suppliers, receipt/cancellation behaviour as implemented.  
9. **Suppliers** — supplier directory and supplier credit-related records as implemented.  
10. **Inventory** — configurable catalog (item types, categories, units), stock items, physical stock counts, analytics; low-stock style operational data as implemented.  
11. **Sales / orders** — order board, order lines, discounts, VAT and withholding as configured, cash/credit sales, amounts paid, store credit, prepaid/advance orders with partial fulfilment as implemented, cancellation.  
12. **Customers** — customer directory and customer detail (orders, payments, credit).  
13. **Credit** — credit dashboard and customer credit scoring as implemented in application services.  
14. **Banks** — bank accounts and related payment recording as implemented.  
15. **HR** — employee directory and profiles, departments/positions, attendance, leave types/policies/requests/balances, holidays, payroll runs and payslip-style calculations as implemented, HR settings, leave compensation hooks, shifts/schedules/cost centres/branches as present in schema and HR UI panels.  
16. **Reports** — in-app report templates with PDF and Excel export for production, finance (including reconciliation, statements, aging, payments, revenue, expenses, profitability, bank transactions, dashboard summary), inventory valuation, executive summary, HR attendance, sales/orders, customers, audit, and document register.  
17. **AI Assistant** — role-scoped briefings and alerts as generated by the intelligence/refresh pipeline, grounded chat with tool calling when an LLM key is configured, capacity panel, refresh endpoint (including a documented daily cron path).  
18. **Documents** — document register with tags, restriction flag, and file URL / storage integration as implemented.  
19. **Notifications** — in-application notifications (not SMS, not email blast).  
20. **Audit log** — change history for key records as implemented (including database triggers on specified tables and application-level audit writes).  
21. **Admin** — users, roles and permissions (RBAC as data), inventory catalog configuration, VAT settings, withholding tax settings, sending in-app notifications.  
22. **Mobile web (`/mobile`)** — large-button floor workflows: production count, stock count, inventory movement, delivery confirmation (photo / signature / GPS fields as implemented), with an offline queue that syncs when connectivity returns.  
23. **In-app calculator** — operational calculator for block materials, recycling yield, and related ETB calculations as implemented.  
24. **Theme / branding** — application branding for HYBRID as in the source.

### 6.3 User roles (seeded system roles)

The Software ships with configurable RBAC. Seeded system roles in the schema include:

Owner / CEO; Finance Manager; Factory Manager; Production Supervisor; Warehouse Officer; Sales Manager; HR Manager; Floor Employee; Driver.

Permissions are resource/action pairs (dashboard, finance, production, inventory, sales, HR, reports, AI, admin, documents, notifications, audit, and related actions listed in the permissions catalog). Administrators may create additional roles and assign users, subject to the admin permission.

### 6.4 Integrations actually implemented

| Integration | Status in source |
|---|---|
| Supabase Auth, PostgreSQL, Storage, RLS | Implemented and required for production |
| Sage 50 **inbound sync API** (`/api/sage/sync`) with API key + secret headers | Implemented |
| Sage 50 **Windows sync agent** reading a JSON export file (or sample/generated data) and pushing to the API | Implemented as a connector **with a placeholder data reader** |
| Live ODBC/SDK read of the Client’s exact Sage 50 company file | **Not implemented** — documented as production follow-on work |
| xAI Grok / OpenAI-compatible LLM for chat and optional LLM briefings | Implemented, **optional**; requires Client-funded API keys |
| Deterministic production intelligence, capacity, credit score, alert rules | Implemented in application code |
| Vercel cron hitting `GET /api/ai/refresh` (daily 02:00 UTC in `vercel.json`) | Implemented as configuration; requires the chosen host to support cron |
| SMS gateway | **Not implemented** |
| Transactional email (SendGrid, Resend, etc.) | **Not implemented** |
| Payment gateway (Chapa, Telebirr, Stripe, etc.) | **Not implemented** — payments are recorded as cash/bank inside the app |
| Native mobile stores / Capacitor wrapping | **Not implemented** (README notes it as a possible later wrap) |

### 6.5 Database and system components

PostgreSQL schema delivered via numbered migrations under `supabase/migrations/`, including organisations, factories, profiles, roles, permissions, audit logs, inventory and movements, stock counts, production batches and counts, customers, orders and order items, deliveries, Sage mirror tables, reconciliation records, HR/payroll-related tables, documents, notifications, AI briefings/alerts/conversations, report templates/schedules, offline submissions, suppliers and purchases, banks, credit/store-credit/VAT/withholding/prepaid fields, operating expenses, and related supporting tables created by later migrations.

Storage buckets contemplated in code/migrations include documents, photos/signatures (and named buckets in application constants: documents, production-photos, delivery-proofs, hr-documents). Handover includes confirming buckets and policies in the Client’s Supabase project.

### 6.6 APIs

Authenticated JSON API routes under `src/app/api/` for production, expenses, HR, orders, finance (including settings), purchasing, credit, banks, suppliers, customers, AI (chat, intelligence, refresh, capacity), inventory, documents, reports, block-factory, dashboard, offline sync, notifications, Sage sync, audit, and admin roles. Permission checks are applied server-side as implemented.

### 6.7 Documentation and training

Delivered Documentation is as defined above. **No separate formal training curriculum or printed manual was found in the repository.** Any training is only as listed in Schedule C (placeholder hours).

### 6.8 Express exclusions and known limitations (not paid for by the Contract Price)

The following are **outside** the completed scope unless later ordered as Additional Work:

(a) Replacing the Sage agent’s JSON/file placeholder with a live ODBC/SDK integration for a specific Sage 50 version.  
(b) Enabling commented-out “Enterprise inventory” UI (BOM, locations, lots, quarantine, cycle-count schedules, requisitions, Sage item mapping) as a primary user-facing module — related schema/services exist, but the inventory module currently comments that tab as not the live primary UI.  
(c) Native mobile applications, app-store publication, or offline operation beyond the implemented browser queue.  
(d) Full multi-factor authentication enrolment/enforcement (an `mfa_enabled` flag exists on profiles; this is not a complete MFA product).  
(e) SMS, WhatsApp, email campaign, or payment-gateway products.  
(f) Multi-tenant SaaS for unrelated companies beyond the single organisation model as implemented.  
(g) Automatic emailing of scheduled reports to recipients (report schedule tables exist; delivery of emails is not an implemented gateway).  
(h) Legal, tax, or accounting certification that figures match Ethiopian tax law, ERCA eTIMS, or a full Sage 50 chart of accounts. VAT and withholding are **application settings and calculations as coded**, not a substitute for a licensed accountant.  
(i) 24/7 operations-centre monitoring, unless added in Schedule D.  
(j) Data migration from legacy systems other than what is performed at handover by agreement in Schedule C.

---

## 7. INSTALLATION, CONFIGURATION AND HANDOVER

7.1 On or before the **Handover Date** (`[HANDOVER DATE]`), the Developer shall:

(a) deploy or confirm deployment of the Software to the production Environment agreed in Schedule C;  
(b) apply the database migrations to the production Supabase project;  
(c) configure environment variables (without committing secrets to git);  
(d) create or confirm the Client’s administrator user(s);  
(e) transfer source code as specified in Clause 9;  
(f) complete the handover checklist in Schedule C, jointly with the Client.

7.2 **Installation/configuration included in the Contract Price** is limited to one production Environment and, if already used in the project, the existing development and demo Supabase projects. Additional environments are Additional Work.

7.3 The Client shall provide, in good time: domain DNS access if the Client owns the domain, Sage 50 machine access only if the Parties agree to install the sync agent, branding assets if different from those already in the Software, and a list of initial users.

---

## 8. FINAL ACCEPTANCE

8.1 Promptly after handover, the Client shall test the Software against Schedule A for **`[ACCEPTANCE TEST PERIOD, e.g. 14]`** calendar days (the **“Acceptance Test Period”**).

8.2 The Client shall either:

(a) sign the Acceptance certificate in Schedule C; or  
(b) give written notice of Warranty Defects, with steps to reproduce.

8.3 The Developer shall correct confirmed Warranty Defects within a reasonable time. After correction, a further test period of **`[e.g. 7]`** calendar days applies to the corrected items only.

8.4 **Deemed Acceptance.** The Software is deemed accepted if:

(a) the Client signs the Acceptance certificate; or  
(b) the Client uses the Software in live operations for more than **`[e.g. 14]`** calendar days after handover without written rejection of a material Warranty Defect; or  
(c) the Acceptance Test Period expires without a written list of material Warranty Defects.

The date of (a), (b) or (c), whichever occurs first, is the **“Acceptance Date”**.

8.5 Cosmetic preferences, training gaps, data-entry mistakes, and requests for behaviour that is not in Schedule A are **not** grounds to withhold Acceptance. They may be raised as Additional Work.

8.6 Acceptance does not waive the Warranty for latent Warranty Defects discovered during the Warranty Period.

---

## 9. SOURCE CODE AND DEPLOYMENT HANDOVER

9.1 Upon (i) Acceptance and (ii) receipt of the Contract Price in full, the Developer shall provide the Client with:

(a) a complete copy of the application source code as at Acceptance (excluding secrets);  
(b) the `sync-agent` package as implemented;  
(c) the `supabase/migrations` SQL files;  
(d) a list of required environment variable **names** (not production secret values in email, unless the Client requests a secure transfer of the then-current production secrets);  
(e) access to the production git repository **`[REPO URL OR “USB / archive handover”]`** and/or an archive (zip) of the codebase.

9.2 Until the Contract Price is paid in full, source code and production credentials remain under the Developer’s control, and the Client has a **limited licence to use** the deployed Software solely for Acceptance testing and, if the Developer agrees in writing, live operations. That limited licence ends if this Agreement is terminated for non-payment.

9.3 The Developer is not obliged to transfer third-party account ownership (Supabase, Vercel, xAI, domain registrar) unless those accounts were created in the Client’s name. If accounts are in the Developer’s name, the Parties shall complete an account transfer or recreate projects in the Client’s name as part of Schedule C.

---

## 10. INTELLECTUAL PROPERTY AND OWNERSHIP

10.1 **[LEGAL REVIEW REQUIRED]** Upon **full payment** of the Contract Price and Acceptance:

(a) the Client owns the custom source code of the Software as delivered (the Next.js application code, custom SQL migrations, and custom sync-agent code written for this project), including the right to use, modify and operate it for the Client’s business;  
(b) the Developer assigns to the Client such intellectual property rights in that custom code as the Developer is able to assign under applicable law.

10.2 Until full payment, all custom code remains the property of the Developer.

10.3 **Third-party and open-source components** (Next.js, React, Supabase client libraries, Radix, jsPDF, SheetJS, Tailwind, and other packages listed in `package.json` / `sync-agent/package.json`) are **not** sold or assigned. They remain governed by their own licences. The Client must keep those licences and must not remove copyright notices.

10.4 The Developer may reuse generic techniques, snippets and know-how that are not unique Client business secrets.

10.5 Trademarks, logos and business data of the Client remain the Client’s. Any “Elecnovatech” or Developer marks remaining in comments or documentation may be removed at handover on request.

10.6 **No open-sourcing obligation.** The Client is not required to publish the Software. If the Client later publishes it, the Client remains responsible for licence compliance of third-party packages.

---

## 11. THIRD-PARTY LIBRARIES AND SERVICES

11.1 The Software depends on third-party libraries in `package.json` (and the sync-agent’s `package.json`). Licence texts are those of the respective authors (typically MIT, Apache-2.0 or similar for many JavaScript packages). **SheetJS (`xlsx`) and other packages must be used in accordance with their licences;** the Client should have its counsel or a licence scan review `package.json` if redistribution or SaaS resale is planned. **[LEGAL REVIEW REQUIRED for redistribution / licence audit]**

11.2 Runtime services:

- **Supabase** — Client (or Developer on Client’s behalf) account; usage and data-residency terms are Supabase’s.  
- **Application host** (`[HOSTING PROVIDER]`) — Client-funded.  
- **LLM provider** (xAI and/or OpenAI) — Client-funded; data sent to the provider is subject to that provider’s terms. The Client must decide whether operational data may leave Ethiopia / be processed by that provider. **[LEGAL REVIEW REQUIRED — data transfer / privacy]**  
- **Sage 50** — Client-licensed accounting software; the Developer does not supply Sage licences.

11.3 Outages, API changes, price changes, or policy changes of Third-Party Services are **not** Warranty Defects.

---

## 12. WARRANTY (DEFECT CORRECTION ONLY)

12.1 During the Warranty Period, the Developer shall, at no additional charge under the Contract Price, use reasonable efforts to correct Warranty Defects in the originally delivered Schedule A functionality.

12.2 Warranty work is **corrective**: repair or reasonable workaround so that the delivered function works as it did in the accepted build, or as reasonably intended by Schedule A.

12.3 **The Warranty does not cover** (these are not Warranty Defects):

(a) new features, enhancements, redesigns, extra integrations, extra reports, extra languages, extra factories, or changes to business requirements;  
(b) failures of Third-Party Services, hosting, DNS, SSL, internet, the Client’s devices, or Sage 50;  
(c) LLM cost, unavailability, hallucination remaining after tools fail, or quality of natural-language wording;  
(d) incorrect numbers caused by incorrect or incomplete data entered by users;  
(e) Client or third-party modifications to the source code, schema, RLS policies, or environment variables;  
(f) unsupported browsers, removed/disabled JavaScript, or environments other than those used at Acceptance (modern evergreen browsers as used in the delivered web app);  
(g) security incidents caused by Client actions (weak passwords, shared accounts, leaked service-role keys, disabled RLS, public bucket misconfiguration by the Client);  
(h) failure to apply updates, backups, or security patches that the Client controls after handover;  
(i) the Sage placeholder reader not connecting to a live Sage company file;  
(j) tax, legal or accounting outcomes;  
(k) issues after the Warranty Period (unless covered by a then-current Schedule D maintenance term).

12.4 The Client shall report Warranty Defects in writing with reproduction steps, user role, factory scope, and screenshots or logs where possible.

12.5 Warranty response times (unless Schedule D is in force and states faster times):

| Severity | Meaning | Response (business hours) | Target resolution |
|---|---|---|---|
| Critical | Production down or data-corrupting defect in a core Schedule A module, not caused by an exclusion | `[e.g. 8 business hours]` | Workaround or fix as soon as reasonably practicable |
| Major | Core function unusable for a role, workaround exists | `[e.g. 2 business days]` | `[e.g. 5 business days]` |
| Minor | Cosmetic or limited impact | `[e.g. 5 business days]` | Next reasonable maintenance window |

**Business hours:** `[e.g. Monday–Friday, 09:00–17:00 East Africa Time, excluding Ethiopian public holidays]`.

12.6 **Sole remedy.** Correction of the defect (or a reasonable workaround) is the Client’s sole warranty remedy, except in case of the Developer’s fraud or wilful misconduct. **[LEGAL REVIEW REQUIRED — limitation of remedies]**

---

## 13. MAINTENANCE AND SUPPORT (SEPARATE FROM THE CONTRACT PRICE)

13.1 After the Warranty Period, ongoing support is **not** included in the ETB 350,000 Contract Price unless the Parties complete and sign **Schedule D**.

13.2 If Schedule D is signed, the Developer shall provide the included support described there in exchange for the maintenance fee. If Schedule D is not signed, any assistance is Additional Work at the rates in Clause 14.

13.3 **Even during a paid maintenance term, the following remain Additional Work:** new features, enhancements, redesigns, additional integrations (including live Sage ODBC/SDK), changes to business rules, extra modules, extra environments, data clean-up of Client errors, and training beyond Schedule D.

13.4 Maintenance does not restart or extend the IP assignment conditions; those are tied to the Contract Price (Clause 10).

---

## 14. CHANGE REQUESTS AND ADDITIONAL DEVELOPMENT FEES

14.1 The Client may request Additional Work in writing (email is sufficient).

14.2 The Developer shall provide a written estimate: description, fee in ETB, and target timetable. Work starts only after written approval (and payment of any stated deposit).

14.3 **Indicative rates** (placeholders — insert agreed figures):

| Type | Rate |
|---|---|
| Standard development | ETB **`[RATE]`** per hour, or a fixed quote per request |
| Urgent work outside business hours | ETB **`[RATE]`** per hour |
| On-site visit (if requested) | ETB **`[RATE]`** per day plus reasonable travel |

14.4 Additional Work is invoiced separately and is not a Warranty or maintenance item.

14.5 Moving items from “commented-out” or “placeholder” code into a supported live feature is Additional Work.

---

## 15. BACKUPS, SECURITY, HOSTING AND OPERATIONAL COSTS

15.1 **Hosting and domain.** From the Handover Date (or earlier if already in the Client’s name), the Client is responsible for paying:

- application hosting: **`[HOSTING PROVIDER]`**, estimated **ETB `[SERVER / HOSTING FEE]` per `[month/year]`** (actual invoices of the provider prevail);  
- domain name: **`[DOMAIN]`**, registrar **`[REGISTRAR]`**, renewals at registrar prices;  
- Supabase project fees at Supabase’s then-current prices;  
- any CDN, email, or extra storage the Client enables.

The Developer may pay these on the Client’s behalf only if reimbursed as agreed in writing.

15.2 **Backups.** Unless Schedule D assigns backup operation to the Developer:

(a) database and storage backups follow the **Supabase plan** the Client pays for;  
(b) the Client is responsible for verifying that backups exist and for periodic restore tests;  
(c) the Developer does not guarantee recovery of data the Client deleted, or of data lost because the Client’s plan had no point-in-time recovery.

15.3 **Security.** The Software implements, as coded: TLS as provided by the host; Supabase RLS; server-side permission checks on API routes; audit logging on key records; Sage sync header authentication. The Client must: keep service-role keys secret; use strong unique passwords; restrict admin users; not disable RLS; and apply host/Supabase security updates under the Client’s account.

15.4 **Monitoring.** No separate 24/7 monitoring product is included unless listed in Schedule D.

---

## 16. AI / LLM, SMS, EMAIL AND PAYMENT-GATEWAY COSTS

16.1 **AI / LLM.** Natural-language chat and any LLM-generated briefings require a valid API key. Usage is billed by the LLM provider to the account that holds the key. **Those costs are the Client’s** and are not included in the Contract Price. If no key is configured, rule-based analytics, capacity, credit scores and non-LLM briefings still operate as implemented; chat that needs the model will fail closed.

16.2 **SMS.** Not implemented. Any future SMS is Additional Work plus SMS vendor fees.

16.3 **Email.** There is no implemented transactional email gateway. User “email” fields are data attributes. In-app notifications are in-application only.

16.4 **Payment gateways.** Customer and expense “payments” are **records inside the Software** (cash/bank, references). The Software does not collect money through Telebirr, Chapa, cards, or similar. Any such integration is Additional Work plus gateway fees.

---

## 17. CONFIDENTIALITY

17.1 Each Party shall keep the other Party’s Confidential Information confidential and use it only to perform this Agreement, except for information that is public (other than by breach), independently developed, or required to be disclosed by law or a competent authority (with notice where legally permitted).

17.2 The Developer may include the project in a private portfolio only with the Client’s prior written consent if it would reveal Client operational data.

17.3 These obligations continue for **`[e.g. 3 years]`** after termination, and indefinitely for trade secrets and personal data as required by law. **[LEGAL REVIEW REQUIRED — duration and Ethiopian personal-data rules]**

---

## 18. DATA RESPONSIBILITY

18.1 The Client is the owner and controller of operational data entered into the Software (employees, customers, finances, production, and similar). The Developer processes such data only to provide the Software, Warranty, and any maintenance.

18.2 The Client is responsible for the lawfulness of data it enters (including employee and customer personal data) and for user access it grants.

18.3 After handover, the Client controls production data in its Supabase project. The Developer is not liable for loss of data after the Client has exclusive control of credentials, except where loss is caused by the Developer’s proven negligence while the Developer still had access and was performing agreed work.

18.4 The Developer shall not use Client production data to train public AI models. Data sent to an LLM provider during chat/briefing (if enabled by the Client’s keys) is processed under that provider’s terms; the Client enables that by supplying keys and using those features.

---

## 19. CLIENT RESPONSIBILITIES

The Client shall:

(a) pay the Contract Price and Third-Party Service invoices;  
(b) appoint a representative authorised to accept the Software: **`[CLIENT PROJECT OWNER NAME]`**;  
(c) provide timely decisions, user lists, and accurate master data;  
(d) use the Software in accordance with roles and training given;  
(e) keep credentials secure;  
(f) not reverse-engineer Third-Party Services in breach of their terms;  
(g) obtain Sage 50 licences and, if a live Sage connector is later ordered, provide a suitable Windows machine and access;  
(h) ensure a stable internet connection for cloud use;  
(i) accept that factory-floor mobile use is via the web application / PWA-style manifest, not a store-native app.

---

## 20. DEVELOPER RESPONSIBILITIES

The Developer shall:

(a) deliver the Software as described in Schedule A;  
(b) perform handover and correct Warranty Defects as agreed;  
(c) not insert malicious code;  
(d) keep Client data confidential;  
(e) provide commercially reasonable skill and care;  
(f) not be required to work on Additional Work without a written fee agreement.

---

## 21. LIMITATION OF LIABILITY

21.1 **[LEGAL REVIEW REQUIRED]** Neither Party excludes liability for fraud, wilful misconduct, or death/personal injury caused by negligence, to the extent such exclusion is not permitted under Ethiopian law.

21.2 Subject to Clause 21.1, the Developer’s total aggregate liability arising out of this Agreement is limited to the **Contract Price actually paid** (ETB 350,000 if paid in full).

21.3 Subject to Clause 21.1, neither Party is liable for indirect or consequential loss, lost profit, lost savings, loss of goodwill, or loss of data (except to the extent a Warranty Defect caused recoverable direct loss of data that backups under the Client’s plan could not reasonably restore), or for Third-Party Service failures.

21.4 The Software is a business operations tool. It is not a certified accounting, tax, or legal system. The Client remains responsible for statutory accounts, tax filings, and Sage 50 as its book of record unless the Parties later agree otherwise in writing.

---

## 22. TERMINATION

22.1 Either Party may terminate this Agreement by written notice if the other Party materially breaches and does not remedy within **`[e.g. 30]`** calendar days of written notice.

22.2 The Developer may terminate or suspend performance if the Contract Price or agreed maintenance fee is overdue by more than **`[e.g. 15]`** calendar days.

22.3 On termination for Client non-payment before full payment, the limited licence in Clause 9.2 ends; the Developer may disable Developer-controlled hosting; custom IP does not transfer.

22.4 On termination after full payment and Acceptance, the Client keeps the source and data then in its possession; the Developer’s support obligations end except for any paid-up period in Schedule D.

22.5 Clauses that by nature should survive (IP, confidentiality, data, liability, dispute resolution, accrued payment) survive termination.

---

## 23. DISPUTE RESOLUTION AND GOVERNING LAW

23.1 **[LEGAL REVIEW REQUIRED]** This Agreement is governed by the laws of the **Federal Democratic Republic of Ethiopia**.

23.2 The Parties shall first attempt in good faith to resolve disputes through negotiation between their representatives for **`[e.g. 21]`** calendar days.

23.3 If unresolved, the Parties shall submit the dispute to **[SELECT AND COMPLETE ONE]**:

- **Option 1 — Courts:** the competent courts of **`[Addis Ababa / other agreed venue]`**; or  
- **Option 2 — Arbitration:** arbitration in **`[CITY]`** under **`[e.g. the Arbitration Rules of the Addis Ababa Chamber of Commerce / other rules a lawyer confirms are suitable]`**, in the English and/or Amharic language as agreed, with **`[one/three]`** arbitrator(s).

**Selected option:** `[COURTS / ARBITRATION — COMPLETE]`.

23.4 Nothing prevents a Party from seeking urgent injunctive relief to protect Confidential Information or intellectual property.

---

## 24. GENERAL

24.1 **Entire agreement.** This Agreement including Schedules A–D is the entire agreement for the completed Software and supersedes prior oral discussions about scope. Internal plans and README marketing tables do not add deliverables.

24.2 **Amendments** must be in writing and signed (or clearly accepted by both Parties by email, if a lawyer advises that this is sufficient). **[LEGAL REVIEW REQUIRED — form of amendment]**

24.3 **Assignment.** Neither Party may assign this Agreement without the other’s written consent, except that the Client may assign to a successor of its business if the assignee agrees in writing to this Agreement.

24.4 **Severability.** If a clause is unenforceable, the remainder continues.

24.5 **Force majeure.** A Party is not liable for delay caused by events beyond reasonable control (including widespread internet or cloud-provider failure), for the duration of the event.

24.6 **Notices** shall be in writing to the addresses and emails in the Parties section (or updated in writing).

24.7 **Counterparts and language.** This Agreement may be signed in counterparts. The governing language is **English**. If an Amharic translation is attached and conflicts, **`[English prevails / Amharic prevails — LEGAL REVIEW REQUIRED]`**.

24.8 **Relationship.** The Developer is an independent contractor, not an employee or partner of the Client.

24.9 **Public holidays and time.** Time references use East Africa Time unless a cron job is specified in UTC (the AI refresh cron in `vercel.json` is `0 2 * * *` UTC).

---

## 25. SIGNATURES

By signing, each signatory confirms they are authorised to bind the Party they represent.

**FOR THE DEVELOPER**

Name: `[NAME]`  
Title: `[TITLE]`  
Signature: ___________________________  
Date: `[DATE]`  
Company stamp (if used): _____________

**FOR THE CLIENT**

Name: `[NAME]`  
Title: `[TITLE]`  
Signature: ___________________________  
Date: `[DATE]`  
Company stamp (if used): _____________

**Witness 1 (optional):** Name _____________ Signature _____________ Date _____________  
**Witness 2 (optional):** Name _____________ Signature _____________ Date _____________

---

# SCHEDULE A  
## ACTUAL PROJECT DELIVERABLES (FROM THE SOURCE CODE)

This Schedule is the binding functional scope. Items are included only where implemented in the inspected repository.

### A.1 Application identity

| Item | As found |
|---|---|
| Package name | `elecnovaerp` |
| UI name | Hybrid Block and Plastic Recycling Factory (HYBRID) |
| Currency in app | ETB / Birr (`en-ET`) |
| Factories | Block Factory; Plastic Recycling Factory; combined view |
| Auth | Supabase email/password |
| Primary UI | Web dashboard + `/mobile` web routes + web app manifest |

### A.2 Source and documentation delivered

- Next.js application under `src/` (routes, components, hooks, services, API).  
- Supabase migrations under `supabase/migrations/` (including initial schema through operating expenses and HR enterprise migrations as present in the repo).  
- Sage sync agent under `sync-agent/` (Node/TypeScript, JSON file reader, POST to `/api/sage/sync`).  
- `README.md`, `RUN.md`, `sync-agent/README.md`.  
- `vercel.json` cron entry for `/api/ai/refresh`.  
- Environment variable **names** as used by the app, including: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_APP_URL`, `OPENAI_API_KEY`, `OPENAI_MODEL`, `XAI_API_KEY`, `XAI_MODEL`, `SAGE50_SYNC_API_KEY`, `SAGE50_SYNC_SECRET`, and optional `CRON_SECRET` / `AI_CRON_SECRET`.

### A.3 Dashboard modules (routes)

| Route | Module |
|---|---|
| `/login` | Authentication |
| `/dashboard` | Main dashboard |
| `/dashboard/finance` | Finance |
| `/dashboard/expenses` | Operating expenses |
| `/dashboard/production` | Production (block and recycling according to view scope) |
| `/dashboard/production/batches/[id]` | Batch detail |
| `/dashboard/stock-plastic` | Recycling stock |
| `/dashboard/purchasing` | Purchasing |
| `/dashboard/suppliers` and `/dashboard/suppliers/[id]` | Suppliers |
| `/dashboard/inventory` and `/dashboard/inventory/setup` | Inventory and catalog setup |
| `/dashboard/orders` | Sales / orders |
| `/dashboard/customers` and `/dashboard/customers/[id]` | Customers |
| `/dashboard/credit` | Credit |
| `/dashboard/banks` and `/dashboard/banks/[id]` | Banks |
| `/dashboard/hr`, `/dashboard/hr/[id]`, leave and attendance-correction detail routes | HR |
| `/dashboard/reports` | Reports |
| `/dashboard/ai` | AI assistant |
| `/dashboard/documents` | Documents |
| `/dashboard/notifications` | In-app notifications |
| `/dashboard/audit` | Audit log |
| `/dashboard/admin` | Administration |
| `/mobile`, `/mobile/production`, `/mobile/stock-count`, `/mobile/inventory-movement`, `/mobile/delivery` | Floor / driver web workflows |

### A.4 Production (Block Factory)

As implemented: production batches; daily production logs; block sizes used in AI/calculator logic (10 / 15 / 20 / 24 cm); cement, poliche and related materials; yield settings; cement kg-per-bag setting; inventory sync from production; batch sale allocations; capacity and production-intelligence services.

### A.5 Production (Plastic Recycling)

As implemented: recycling production counts (material received, processed output, waste); recycling stock; plastic purchase sorting-related schema where present; recycling intelligence/alerts/briefings in the AI job pipeline.

### A.6 Inventory and purchasing

As implemented in the live inventory UI: item catalog configuration, stock items, physical counts, analytics, purchasing of materials, suppliers, purchase cancellation behaviour, quantity rules as in later migrations (including cement units and quantity floor / negative poliche rule as coded).

**Not a live primary UI deliverable:** the commented-out Enterprise inventory tab (BOM, locations, lots, quarantine, count schedules, requisitions, Sage SKU mapping), even if tables and a panel component exist in the codebase.

### A.7 Sales, credit and finance

As implemented: customers (credit/cash types as in migrations); orders (`ordered` / `picked` / `cancelled`) with recycling-specific stage fields where used; order items; discounts; VAT; withholding; amount paid; store credit; prepaid advance orders with quantity fulfilled; customer payments (cash/bank); deliveries with photo, signature and GPS fields; banks; operating expenses; Sage mirror tables (accounts, transactions, invoices, budgets), sync logs, reconciliation records; finance dashboard metrics; customer statement PDF/Excel export.

### A.8 HR

As implemented in services and UI panels: employees and profiles; departments and positions; attendance; leave types, policies, requests, balances, compensation; holidays; payroll runs and items (gross/deductions/net as coded); HR settings (work hours, overtime multiplier, payroll day, etc.); enterprise HR structures present in schema and panels (branches, cost centres, shifts, work schedules, workflows) **to the extent exposed in the HR module UI**.

### A.9 AI

As implemented: hybrid design (deterministic numbers + optional LLM language); chat orchestrator with tool calling (`get_inventory_summary`, `get_production_capacity`, `get_production_intelligence`, `predict_waste`, `get_batch_status`, and other tools defined in `src/lib/ai/tools`); role-scoped data access; factory-scoped conversations; briefings and alert evaluation; credit scores and capacity persistence; manual and cron refresh via `/api/ai/refresh`.

LLM quality and availability are not warranted. Operation without an LLM key is limited to non-LLM features.

### A.10 Reports (export templates in code)

Production Summary; Finance Reconciliation; Customer Statements; Accounts Receivable Aging; Payment Report; Revenue Summary; Expense Report; Profitability Report; Bank Transaction Report; Finance Dashboard Summary; Inventory Valuation; Executive Dashboard Export; HR Attendance Report; Sales & Orders Pipeline; Customer Account Summary; Audit Activity Log; Document Register. Formats: PDF and/or Excel as coded per template.

### A.11 Administration and security features

RBAC management (users, roles, permission catalog); inventory catalog admin; VAT and withholding settings; in-app admin notifications; audit log viewer; API permission gates; RLS in migrations; Sage sync authentication headers.

### A.12 Mobile / offline

PWA-style manifest; offline banner and client queue (`elecnova-offline` store); `/api/offline/sync`; role-filtered mobile actions (floor, warehouse, driver, factory manager).

### A.13 Explicitly not delivered (do not treat as included)

- Live Sage 50 ODBC/SDK connector.  
- SMS, WhatsApp, email gateway, payment gateway.  
- Native mobile apps.  
- Complete MFA product.  
- Certified tax/eTIMS module.  
- Unlimited future features under the Contract Price.  
- Hosting, domain, Supabase, and LLM invoices.  
- Commented-out Enterprise inventory UI as a finished user module.

---

# SCHEDULE B  
## PAYMENT SCHEDULE

**Contract Price: ETB 350,000**

**VAT treatment:** `[inclusive / exclusive + rate]`  
**[LEGAL REVIEW REQUIRED — invoice format and TIN]**

| No. | Milestone | Due date | Amount (ETB) | Paid? (Yes/No) | Payment date | Receipt / Txn ref |
|---|---|---|---:|---|---|---|
| 1 | `[e.g. On signing / already paid]` | `[DATE]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` |
| 2 | `[e.g. On Acceptance / handover]` | `[DATE]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` |
| 3 | `[if any final balance]` | `[DATE]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` |
| | **Total** | | **350,000** | | | |

**Balance outstanding as at `[DATE]`:** ETB **`[BALANCE]`**.

Ownership transfer (Clause 10) occurs only when the Total is paid in full and Acceptance has occurred.

---

# SCHEDULE C  
## HANDOVER AND ACCEPTANCE CHECKLIST

**Handover Date:** `[DATE]`  
**Production URL:** `[https://…]`  
**Supabase project (production):** `[PROJECT REF / NAME]`  
**Hosting provider / project:** `[HOSTING PROVIDER AND PROJECT NAME]`  
**Domain:** `[DOMAIN]`  
**Git / source archive:** `[LOCATION]`

### C.1 Technical checklist (tick at handover)

| # | Item | Done (Client) | Done (Developer) |
|---|---|---|---|
| 1 | Production Next.js app builds and serves the login page | ☐ | ☐ |
| 2 | Production environment variables set on the host (not committed to git) | ☐ | ☐ |
| 3 | Database migrations applied to production | ☐ | ☐ |
| 4 | Storage buckets and policies confirmed | ☐ | ☐ |
| 5 | Administrator user(s) created: `[ADMIN EMAIL(S)]` | ☐ | ☐ |
| 6 | At least one test login per agreed key role | ☐ | ☐ |
| 7 | Factory scope switch (block / recycling / combined) works | ☐ | ☐ |
| 8 | Sample production, inventory, order, and payment flows demonstrated | ☐ | ☐ |
| 9 | PDF or Excel export demonstrated from Reports | ☐ | ☐ |
| 10 | Mobile route `/mobile` demonstrated on a phone browser | ☐ | ☐ |
| 11 | If LLM is in use: API key configured by Client; sample chat demonstrated | ☐ | ☐ / N/A |
| 12 | Sage agent copied to Client PC **or** documented as JSON-file placeholder only | ☐ | ☐ |
| 13 | Source code archive or repository access given (if Contract Price paid) | ☐ | ☐ |
| 14 | Secrets/service-role key transferred securely or rotated into Client-owned account | ☐ | ☐ |
| 15 | Backup/retention settings on Supabase shown to Client | ☐ | ☐ |
| 16 | `RUN.md` environment separation explained (dev / demo / prod) | ☐ | ☐ |

### C.2 Training (optional — not evidenced as a full manual in the repo)

| Item | Included? | Hours / date |
|---|---|---|
| Remote walkthrough of dashboard modules | `[Yes / No]` | `[HOURS / DATE]` |
| Floor/mobile workflow walkthrough | `[Yes / No]` | `[HOURS / DATE]` |
| Admin (users/roles) walkthrough | `[Yes / No]` | `[HOURS / DATE]` |
| Additional training | Additional Work | — |

### C.3 Acceptance certificate

The Client confirms that, subject to the Warranty, the Software listed in Schedule A has been delivered and is accepted.

**Acceptance Date:** `[DATE]`  

Client representative: `[NAME, TITLE]`  
Signature: ___________________________  

Developer representative: `[NAME, TITLE]`  
Signature: ___________________________  

Defects listed at Acceptance (if none, write “None”):  
`[LIST OR “NONE”]`

---

# SCHEDULE D  
## MAINTENANCE AND SUPPORT (OPTIONAL — COMPLETE TO ACTIVATE)

**This Schedule is optional.** If left unsigned or marked “not contracted”, Clause 13 applies: no ongoing maintenance is included in the ETB 350,000 Contract Price after the Warranty Period.

**Maintenance contracted?** `[YES / NO]`

| Term | Value |
|---|---|
| Start date | `[DATE — typically the day after Warranty Period ends, or Acceptance Date if overlapping support is agreed]` |
| Duration | `[e.g. 12 months]` |
| Renewal | `[auto-renew annually unless cancelled with 30 days’ notice / expires unless renewed]` |
| Fee | ETB **`[MONTHLY FEE]`** per month **or** ETB **`[YEARLY FEE]`** per year |
| Payment | `[in advance monthly / quarterly / annually]` |
| Included hours (if any) | `[e.g. 8 hours per month of support/bug-fix]` ; unused hours **`[do not / do]`** roll over |
| Channel | `[email / Telegram / phone — CONTACT]` |
| Business hours | `[e.g. Mon–Fri 09:00–17:00 EAT, excluding Ethiopian public holidays]` |

### D.1 Included (corrective maintenance and support)

- Advice on using **existing** Schedule A features.  
- Diagnosis and repair of defects in originally delivered functionality (after Warranty, on the same exclusion list as Clause 12.3).  
- Help with user access issues caused by the Software (not Client password sharing).  
- Deployment of **agreed defect fixes** to the production Environment.  
- Reasonable assistance to interpret existing reports.

### D.2 Response times (maintenance term)

| Severity | Response | Target workaround/fix |
|---|---|---|
| Critical | `[e.g. 8 business hours]` | `[e.g. 2 business days]` |
| Major | `[e.g. 1 business day]` | `[e.g. 5 business days]` |
| Minor / how-to | `[e.g. 2 business days]` | `[e.g. next maintenance window]` |

### D.3 Backups and monitoring during maintenance

| Responsibility | Party |
|---|---|
| Pay Supabase and host invoices | **Client** |
| Confirm backup plan is enabled | `[Developer / Client]` |
| Periodic restore test | `[frequency, e.g. quarterly — Party]` |
| Uptime monitoring | `[none / Developer / Client]` |
| Security patching of Client-owned accounts | **Client**, with Developer advice if requested (may consume included hours) |

### D.4 Exclusions (always Additional Work, even if this Schedule is signed)

- New features, enhancements, redesigns, extra screens or extra roles beyond configuration of existing RBAC.  
- Additional integrations (live Sage ODBC/SDK, SMS, email gateway, payment gateway, eTIMS, native apps).  
- Changes to business rules (new order statuses, new tax regimes, new factory types, extra organisations).  
- Data reconstruction after Client deletion or after the Client disabled backups.  
- Work caused by Client-side code edits.  
- Third-Party Service outages.  
- On-site visits unless quoted.  
- LLM, hosting, domain, and Sage licence fees.  
- Work beyond included hours (billed at Clause 14 rates).

### D.5 Signatures for Schedule D

Client: ________________ `[NAME]` Date: ________  
Developer: ________________ `[NAME]` Date: ________  

If **not** contracted, both Parties initial here: Client ______ Developer ______ **“Schedule D not in force.”**

---

# ANNEX — CLAUSES FOR ETHIOPIAN LEGAL REVIEW

The following should be reviewed by an Ethiopian-qualified lawyer before signing. This list is not exhaustive.

1. Capacity of signatories and company stamps / articles of association.  
2. VAT, withholding tax on service fees, TIN invoicing, and whether the Contract Price is VAT-inclusive.  
3. Form of contract, language (English vs Amharic), and whether witnesses/notarisation/stamp duty or registration is required or advisable.  
4. Assignment of copyright and software IP under Ethiopian copyright and contract law; moral rights if any.  
5. Interest on late payment and whether the proposed rate is lawful.  
6. Limitation of liability and exclusive warranty remedy.  
7. Governing law, court venue vs arbitration (including whether the chosen arbitration seat/rules are suitable for the Parties).  
8. Personal data / employee data processing and any cross-border processing via Supabase, Vercel, xAI or OpenAI.  
9. Public procurement rules **if the Client is a public body** (this template assumes a private commercial Client).  
10. Enforceability of electronic signatures if not wet-ink.  
11. Open-source licence compliance if the Client will redistribute the Software.  
12. Employment vs contractor characterisation of the Developer.

---

**End of Agreement**

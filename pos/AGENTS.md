# LoyalMan POS (`pos`)

Cashier-facing mobile POS app for **LoyalMan**. Owned by Nicholas.

> Also read the root `AGENTS.md` (brand/theme tokens, shared rules) and `docs/api.md` (Swagger schemas & quirks) before making changes here.

## Git Workflow

- Work only on `nicholas_dev` or a feature branch cut from `nicholas_dev`.
- All PRs merge into `nicholas_dev`.

## Tech Stack & Architecture

- **Framework**: **Ionic + Angular (NgModules)** for mobile — use `@NgModule` modules for pages and features, **not** standalone components.
- **HTTP & Auth**: Register a single Angular `HttpInterceptor` in `AppModule` that attaches `Authorization: Bearer <token>` to API requests and retries once with a fresh JWT on `401`. Never attach tokens manually inside pages.
- **QR Scanning**: Use a Capacitor camera barcode/QR plugin (with a clean browser fallback or phone-number fallback when camera access is unavailable during desktop testing).
- **State**: Keep an in-memory/storage service for the logged-in merchant (`MerchantId`, profile) and the currently selected customer so the cashier can move smoothly between Sale & Points, Vouchers, and Transactions.
- **Folder Structure**: Follow standard Ionic Angular NgModule layout — `src/app/core/` (JWT service, HTTP interceptor, API service, auth guard), `src/app/models/`, `src/app/pages/` (one NgModule per screen).

## Configuration & Secrets

- Never commit API JWT credentials, merchant passwords, or staff passwords to Git.
- Store local credentials/config in a gitignored file (e.g. `src/environments/environment.local.ts`) and commit `src/environments/environment.example.ts` with empty credential values.
- Ensure `.gitignore` covers `node_modules/`, `www/`, `android/`, `ios/` build outputs, and `environment.local.ts`.

## Requirements (P1–P7)

Keep the POS small and fast for counter use: merchant login + four focused screens.

| ID | Feature | Details |
| --- | --- | --- |
| P1 | Merchant login | Log in using Merchant ID and password (`POST /api/MerchantLogin/MerchantPosMachineLoginGetProfile`). Support logging out. |
| P2 | Scan QR code | Open camera, scan customer's phone-number QR code, fetch details (`POST /api/MerchantScanMemberInfo/ScanGetMemberDetails`), and display customer's name. |
| P3 | Find by phone | Manual phone lookup fallback (`POST /api/ManageMember/FindMemberByPhone`). Show `Customer not found` if no match. |
| P4 | Key in the bill | Enter total bill amount in RM (`POST /api/MerchantSpend/CashSpend`). Reject `0` or negative amounts. |
| P5 | Add points | Auto-calculate `RM1 = 1 point` rounded down (`Math.floor(amount)`), prompt for staff password, add points (`POST /api/ManagePoint/AssignPoint`), and show the new points total. |
| P6 | Give a voucher | List customer's vouchers (`POST /api/MemberVoucher/GetVoucherByPhone`), block expired vouchers, ask for confirmation, and record via `POST /api/MerchantScanReward/ScanReward`. |
| P7 | Check transactions | Show the customer's past sales (`POST /api/MerchantTransactionHistories/GetMemberSpendRecords`) and point records (`POST /api/History/GetAssignPointRecordByPhoneNumber`), newest first. |

## Critical Business & API Notes

See `../docs/api.md` for full request bodies and field names.

- **Prevent double points**: `CashSpend` may already credit points automatically. Check the customer's points balance (`POST /api/MemberDetails/GetMemberDetails`) before and after `CashSpend` — only call `AssignPoint` if points were not already added.
- **Block expired vouchers**: Compare each voucher's expiry date against the current date; disable selection and reject recording for expired vouchers.
- **Swagger field quirks**:
  - `ScanGetMemberDetails` expects `{ Phone }`, whereas `FindMemberByPhone`, `GetVoucherByPhone`, `CashSpend`, `AssignPoint`, `ScanReward`, and history endpoints expect `{ PhoneNumber }`.
  - `ScanReward` uses underscored keys: `{ Reward_Id, Merchant_Id, PhoneNumber, ReferenceNumber, StaffName, StaffPassword }`.
  - Most POS endpoints declare untyped `200` in Swagger — verify exact JSON response shapes in Swagger UI before finalizing TypeScript interfaces.

## Wireframe & UI Guidelines

Map the **LoyalMan ("Magenta & Ink")** tokens from root `AGENTS.md` into `src/theme/variables.scss` (`--ion-color-primary: #B81D6B`, `--ion-background-color: #FAF6F8`, `--ion-toolbar-background: #1E171C`, etc.) and load `Bricolage Grotesque` + `Plus Jakarta Sans`.

- **Screen 0 — Merchant Login**: Minimal centered card with LoyalMan Cashier POS header, Merchant ID, Password, and primary `Log in` button.
- **Screen 1 — Find Customer**: Dark ink header (`Cashier POS`), full-width primary `Scan QR code` button, divider `Or type the phone number`, phone input + `Find` button, and tappable customer card (`Tap to select`).
- **Screen 2 — Add Sale & Points**: Header with selected customer name; `Amount (RM)` input, read-only live-calculated `Points` preview, `Staff password` input, and primary `Confirm` button.
- **Screen 3 — Vouchers**: Same clean card-list style as Transactions; shows voucher name, expiry date, clear expired badge/disabled state, and confirmation alert before recording.
- **Screen 4 — Transactions**: Header with selected customer name; card list showing sale/point description, timestamp, and `+points` (tabular numerals), `No transactions yet` empty state, and primary `Next customer` button to reset back to Step 1.
- Follow all root UI rules (`>= 44px` tap targets, loading spinner + disabled submit button, clear feedback toasts/banners, confirmation before actions).

## Code Style & Verification

- Keep code clean, readable, and easy to explain; only comment intricate logic or non-obvious API quirks (e.g. `CashSpend` double-points check).
- Keep pages thin — put API calls, JWT management, and points calculation in Angular services.
- Verify with `npm run build` (or `ionic build`) and test the full cashier flow (login -> scan/find -> sale & points -> voucher -> transactions -> next customer) before merging into `nicholas_dev`.

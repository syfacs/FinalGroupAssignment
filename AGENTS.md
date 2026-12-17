# AGENTS.md — Loyalty System Group Assignment

## Scope & Ownership
This repository contains the front-end applications for a restaurant **Loyalty System** sharing one ready-made backend API.

- **My owned apps (in scope)**:
  - `mobile/` — Customer **Mobile App** (**Ionic Angular with NgModules**). See [`mobile/AGENTS.md`](mobile/AGENTS.md).
  - `web/admin_portal/` — **Admin Portal** (**ASP.NET Core MVC**). See [`web/admin_portal/AGENTS.md`](web/admin_portal/AGENTS.md).
- **Teammate-owned apps (out of scope)**:
  - Teammate web/POS folders (e.g., other subfolders under `web/`, `user-web/`, `pos/`) — Do **not** modify these unless explicitly asked.

> Always read the app-specific `AGENTS.md` (`mobile/AGENTS.md` or `web/admin_portal/AGENTS.md`) before making changes in that folder.

---

## Shared Backend API & Authentication
- **Base URL**: `https://xcodeappapi.xcode.com.my`
- **Swagger**: Test endpoints in Swagger first before coding request/response models to confirm exact field names and payload shapes.
- **App-level JWT Token Flow**:
  1. Call `POST /api/JWTToken/Post` with `UserName` and `Password` as **query parameters** (credentials provided by the lecturer).
  2. Attach the token on every API request:
     `Authorization: Bearer <TOKEN>`
  3. Inject the header centrally (Angular `HttpInterceptor` in `mobile/`, `DelegatingHandler` in `web/admin_portal/`) — never repeat token headers inside individual pages or controllers.
  4. On HTTP `401`, request a fresh token and **retry the failed request once** (prevent infinite retry loops).
  5. The JWT token only authorizes the app to call the API; it does **not** log in customers or admins.

---

## Shared Business Rules
- **Points calculation**: `RM1 = 1 point`, rounded down (e.g., `RM25.80` → `25` points).
- **Data consistency**: Points added via POS must appear in the Mobile App (on pull-to-refresh) and in the Admin Portal (Point records).
- **Bonus features (`*`)**: Implement bonus items (e.g. Admin `A4` Manage Rewards) **only after** all required features work end-to-end.

---

## Mandatory UI/UX Rules (All Apps)
1. **Consistent theme**: Share the same primary brand color, font family, and button style across `mobile/` and `web/admin_portal/` (coordinate exact color/name with teammates).
2. **One primary CTA per screen**: Each screen has one clear, solid primary action button.
3. **Touch/click target size**: Buttons and inputs must be **at least 44px high** (`min-height: 44px`).
4. **Loading & double-submit protection**: Show a spinner while loading/submitting and **disable submit buttons** until the request finishes.
5. **Action feedback**: Display a clear message after every action (e.g., `Member added`, `Voucher saved`, `Invalid email or password`, `Customer not found`).
6. **Empty states**: Display a clear message whenever a list/table is empty (e.g., `No transactions yet.`).
7. **Delete confirmation**: Always require explicit confirmation before deleting any record.

---

## Security, Shared API Hygiene & Git Rules
- **NEVER commit secrets**: Do not commit API `UserName`, `Password`, staff passwords, or JWT tokens. Store them in gitignored local config files and commit an example file with empty values (`*.example.*`).
- **Fake test data only**: Use invented names, emails, and phone numbers — never real personal data.
- **Shared class API**: The API is shared with the whole class.
  - Prefix every test record name your group creates with your group number (e.g., `G1 Aina`). Replace `G1` with your actual group prefix.
  - **Only edit or delete records created by your own group.** Never modify or delete another group's records.
- **Git workflow (STRICT)**:
  - **ONLY use branch `ylerk_dev`.** Always confirm the current branch is `ylerk_dev` before making or committing changes.
  - **NEVER** switch to, create other branches, commit directly to, or push to `main` or any teammate's branch. Merging into `main` is done only via a teammate-reviewed Pull Request.

---

## Code Style, Simplicity & Documentation Rules (Mandatory)
- **Keep code simple and easy to explain**: Write clean, straightforward, beginner-friendly code that the student can easily understand and explain line-by-line during the assignment demo.
- **Avoid unnecessary complexity**: Do NOT over-engineer, introduce unnecessary design patterns/abstractions, or write overly clever one-liners or deeply nested RxJS/LINQ chains. Prefer clear variable names, simple step-by-step logic, and small focused functions.
- **Comment every function (mandatory)**: Directly above **every function and method** (TypeScript, C#, JavaScript), write a short, clear comment explaining what the function does (its purpose, and inputs/outputs if not obvious).

---

## End-to-End Demo Flow (Owned Touchpoints)
1. **Admin Portal**: Admin adds a new voucher.
2. **Mobile App**: New customer registers, logs in, and opens the Home screen QR code.
3. *(POS)*: Cashier scans QR, records sale/points, gives voucher, checks transactions.
4. **Mobile App**: Customer pulls to refresh and verifies updated points, transaction history, and voucher.
5. **Admin Portal**: Admin finds the new point record in Point records.

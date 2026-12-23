# AGENTS.md — LoyalMan Loyalty System

Four frontend applications for **LoyalMan**, sharing one pre-built restaurant Loyalty Web API (`https://xcodeappapi.xcode.com.my`). When the POS adds points for a customer, the other three apps must show the updated balance and history.

> Always read the app-specific `AGENTS.md` (`mobile/AGENTS.md` or `web/admin_portal/AGENTS.md`) before making changes in that folder. Keep `AGENTS.md` files concise; place detailed specs in `docs/`.

---

## Scope & Ownership

| App | Users | Folder | Stack | Owner & Branch |
| --- | --- | --- | --- | --- |
| Mobile App | Customer | `mobile/` | Ionic + Angular (NgModules) | **Mine (`ylerk_dev`)** |
| Admin Portal | Admin | `web/admin_portal/` | ASP.NET Core MVC | **Mine (`ylerk_dev`)** |
| User Web Portal | Customer | `web/user_portal/` | ASP.NET Core MVC (.NET 10, Bootstrap) | Teammate — Nicholas (`nicholas_dev`) |
| POS | Cashier | `pos/` | Ionic + Angular (NgModules, mobile) | Teammate — Nicholas (`nicholas_dev`) |

- **My owned apps (in scope)**:
  - `mobile/` — Customer **Mobile App** (**Ionic Angular with NgModules**). See [`mobile/AGENTS.md`](mobile/AGENTS.md).
  - `web/admin_portal/` — **Admin Portal** (**ASP.NET Core MVC**). See [`web/admin_portal/AGENTS.md`](web/admin_portal/AGENTS.md).
- **Teammate-owned apps (out of scope)**:
  - `web/user_portal/`, `pos/` (and any other teammate folders) — Do **not** modify these unless explicitly asked.
- **Shared API documentation**: [`docs/api.md`](docs/api.md)

---

## Shared Backend API & Authentication
- **Base URL**: `https://xcodeappapi.xcode.com.my`
- **Swagger**: `https://xcodeappapi.xcode.com.my/swagger/v1/swagger.json` — Test endpoints in Swagger first before coding request/response models to confirm exact field names and payload shapes.
- **Full endpoint reference**: See [`docs/api.md`](docs/api.md).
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
- **Data consistency**: Points added via POS must appear in the Mobile App (on pull-to-refresh), User Web Portal, and Admin Portal (Point records).
- **Bonus features (`*`)**: Implement bonus items (e.g. Admin `A4` Manage Rewards) **only after** all required features work end-to-end.

---

## Shared Brand & Theme — LoyalMan ("Magenta & Ink")

> **Current look:** all four apps use the "Midnight Makan Circus" theme described in [`docs/midnight-makan.md`](docs/midnight-makan.md). Where it differs from the tokens, fonts, or component styles below, that file wins. The Mandatory UI/UX Rules still apply.

Inspired by tactile bistro menus and stamped paper loyalty cards — bold, appetizing, high-contrast, and editorial. Avoid generic AI-slop aesthetics (no neon magenta/cyan gradients, no glassmorphism, no neon glows, no blurry drop-shadow soup, no emojis as UI icons).

- **Brand / App name**: **LoyalMan** (web & mobile)
- **Group prefix & teammate info**: See local gitignored `docs/member_info.md` for group prefix and teammate details.

### Design Tokens (Use across all 4 apps)

| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--lm-primary` | `#B81D6B` | Primary action buttons, brand mark, active accents (hover `#961556`, pressed lip `#750F43`) |
| `--lm-ink` | `#1E171C` | Primary text, dark POS/Admin headers & sidebars, strong borders |
| `--lm-accent` | `#D98A1F` | Marigold Gold for points badges, stamps, reward highlights (soft wash `#FDF3E3`) |
| `--lm-bg` | `#FAF6F8` | Warm Blush-Cream page canvas (never sterile flat white) |
| `--lm-surface` | `#FFFFFF` | Card and table surfaces with `1px solid #E8DCE3` hairline border |
| `--lm-surface-muted` | `#F3EBF0` | Input backgrounds, subtle table headers, secondary fills |
| `--lm-text-muted` | `#6B5D66` | Muted Plum-Stone for timestamps, hints, secondary labels |
| `--lm-success` | `#2D6A4F` | Points added, active status (wash `#E8F3ED`) |
| `--lm-warning` | `#B45309` | Expiring vouchers, caution states (wash `#FEF3C7`) |
| `--lm-danger` | `#B91C1C` | Validation errors, expired items, destructive actions (wash `#FEE2E2`) |

### Typography & Component Signature

- **Display / Headings / Points Counter**: `Bricolage Grotesque` (600, 700, 800) via Google Fonts.
- **Body / Forms / Tables**: `Plus Jakarta Sans` (400, 500, 600, 700) via Google Fonts.
- **Numbers**: Apply `font-variant-numeric: tabular-nums` to points, RM totals, phone numbers, and dates.
- **Primary Button**: `min-height: 44px`, `border-radius: 10px`, solid `#B81D6B` with `#FFFFFF` label and a crisp tactile bottom edge (`box-shadow: 0 2px 0 #750F43`; flatten on `:active`).
- **Cards & Loyalty Ticket**: Crisp `1px solid #E8DCE3` borders (`border-radius: 14px`) instead of hazy shadows. Points hero cards use `#1E171C` or `#B81D6B` with a subtle dashed ticket divider (`1px dashed rgba(255,255,255,0.28)`) and `#D98A1F` points accent.
- **Icons**: Do **not** use emojis for icons — use **SVG** icons instead (e.g. SVG Ionicons in `mobile/` & `pos/`, SVG Bootstrap Icons / inline SVGs in `web/user_portal/` & `web/admin_portal/`).

### Mandatory UI/UX Rules (All 4 Apps)
1. **Consistent theme**: Use the same **LoyalMan** palette, typography, and button style across all four apps (`mobile/` and `web/admin_portal/` included).
2. **One primary CTA per screen**: Each screen has one clear, solid primary action button.
3. **Touch/click target size**: Buttons and inputs must be **at least 44px high** (`min-height: 44px`).
4. **Loading & double-submit protection**: Show a spinner while loading/submitting and **disable submit buttons** until the request finishes.
5. **Action feedback**: Display a clear message after every action (e.g., `Member added`, `Voucher saved`, `10 points added`, `Invalid email or password`, `Customer not found`).
6. **Empty states**: Display a clear message whenever a list/table is empty (e.g., `No transactions yet.`).
7. **Delete confirmation**: Always require explicit confirmation before deleting any record.

---

## Security, Shared API Hygiene & Git Rules
- **NEVER commit secrets**: Do not commit API `UserName`, `Password`, staff passwords, or JWT tokens. Store them in gitignored local config files (e.g., `appsettings.Local.json`) and commit an example file with empty values (`*.example.*`).
- **Fake test data only**: Use invented names, emails, and phone numbers — never real personal data.
- **Shared class API**: The API is shared with the whole class.
  - Prefix every test record name your group creates with your group number (e.g., `G1 Aina`). Replace `G1` with your actual group prefix.
  - **Only edit or delete records created by your own group.** Never modify or delete another group's records.
- **Git workflow (STRICT)**:
  - **ONLY use branch `ylerk_dev`.** Always confirm the current branch is `ylerk_dev` before making or committing changes.
  - **NEVER** switch to, create other branches, commit directly to, or push to `main` or any teammate's branch. Merging into `main` is done only via a teammate-reviewed Pull Request.

---

## Code Style, Simplicity & Documentation Rules (Mandatory)
- **Keep every piece of code simple and easy to understand**: Write clean, straightforward, beginner-friendly JavaScript/TypeScript and C# code that the student can easily understand and explain line-by-line during the assignment demo.
- **Prefer plain `async / await` + `try / catch / finally`**: In `mobile/` (Angular/TypeScript), use simple `async / await` (with `firstValueFrom` / `lastValueFrom` around `HttpClient`) instead of complex RxJS operator chains (`.pipe(switchMap, catchError, tap, ...)`) or nested `.subscribe()` callbacks. In `web/admin_portal/` (C#), use simple step-by-step `async / await` and clear loops instead of overly clever LINQ chains.
- **Avoid unnecessary complexity**: Do NOT over-engineer, introduce unnecessary design patterns/abstractions, or write tricky one-liners. Prefer clear variable names, simple step-by-step logic, and small focused functions.
- **Add clear explanatory comments everywhere needed (mandatory)**:
  - Directly above **every function and method** (TypeScript, C#, JavaScript), write a short, clear comment explaining what it does (purpose, and key inputs/outputs).
  - Add brief inline explanatory comments above key logic blocks (e.g., validation rules, API payload mapping, token retry logic, sorting/filtering) so every step of the code is easy to read and explain.

---

## Required End-to-End Demo Flow
1. **Admin Portal**: Admin adds a new voucher.
2. **Mobile App**: New customer registers, logs in, and opens the Home screen QR code.
3. *(POS)*: Cashier scans the customer's QR code in POS.
4. *(POS)*: Cashier keys in the bill and customer receives points.
5. *(POS)*: Cashier gives the customer a voucher.
6. *(POS)*: Cashier checks the customer's transactions and sees the new records.
7. **Mobile App** *(and User Web Portal)*: Customer refreshes and verifies updated points, transaction history, and voucher.
8. **Admin Portal**: Admin finds the new point record in Point records.

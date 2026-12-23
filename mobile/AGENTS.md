# AGENTS.md — Mobile App (`mobile/`)

Read the root [`AGENTS.md`](../AGENTS.md) first for shared API, UI/UX, security, and Git rules.

---

## Tech Stack & Architecture Constraints
- **Framework**: **Ionic Angular** using **NgModules** (`--standalone=false`).
  - **STRICT**: Use NgModule architecture (`AppModule`, feature/page `*PageModule`, `SharedModule`). Do **NOT** generate or convert pages/components to Angular `standalone: true` unless explicitly requested.
- **HTTP & Auth**:
  - Use Angular `HttpClientModule` and a **single** `HttpInterceptor` registered via `HTTP_INTERCEPTORS` in `AppModule`.
  - Interceptor responsibilities:
    1. Attach `Authorization: Bearer <TOKEN>` to all Loyalty API requests (except `/api/JWTToken/Post`).
    2. Lazily fetch/cache the app JWT token if missing.
    3. On HTTP `401`, refresh the token via `POST /api/JWTToken/Post?UserName=...&Password=...` and **retry once** (never loop infinitely).
- **QR Code**:
  - Generate a scannable QR code on the Home page encoding the logged-in customer's **phone number** (e.g., using `angularx-qrcode` or `qrcode`).
- **Secrets & Environment Config**:
  - Keep real API credentials in a gitignored local config file (e.g., `src/environments/environment.local.ts` or gitignored `environment.ts`) and commit `src/environments/environment.example.ts` with empty strings for `apiUserName` and `apiPassword`.
  - Never hardcode credentials or tokens in TypeScript files.

---

## Functional Requirements (M1–M6)

| ID | Feature | Requirements | API Endpoint |
| --- | --- | --- | --- |
| **M1** | Register | Inputs: Name, Email, Phone Number, Birthday, Password. Validate all fields and show clear errors if empty or invalid. | `POST /api/MemberLogin/RegisterMember` |
| **M2** | Log in & Log out | Log in with Email or Phone Number, and Password. Keep only the phone number in `localStorage` to remember who is logged in; load everything else from the API. Provide Log out in Profile tab and route guard for authenticated tabs. | `POST /api/MemberLogin/CheckEmailPassword` |
| **M3** | See points | Show greeting (`Hi, <Name>`) and latest points balance on Home page. Support **pull down to refresh** (`ion-refresher`). | `POST /api/MemberDetails/GetMemberDetails` |
| **M4** | Show QR code | Render QR code containing the customer's **phone number** on the Home page with label `Show this to the cashier`. | *(Generated client-side from member phone number)* |
| **M5** | See history | List transactions showing **date**, **description**, and **points** (e.g., `+10`), sorted **newest first**. Show empty state (`No transactions yet.`) when empty. | `POST /api/History/GetAllRecordByPhoneNumber` |
| **M6** | See vouchers | List customer's vouchers using the **same card list style as History**, displaying voucher **name** and **expiry date**. Tap a voucher to see full details (modal or detail page). Show empty state when empty. | `POST /api/MemberVoucher/GetVoucherByPhone` |
| **M7** | See tier | Show the member's tier (Bronze, Silver, Gold, Platinum) on Home and Profile. | `Tier` from `GetMemberDetails` |
| **M8** | Redeem rewards | Rewards tab, separate from Vouchers. The customer redeems with points on their own, without a cashier. See `docs/api.md`. | `GET /api/MemberReward/GetRewards` |

> Before writing request/response interfaces, verify exact JSON property names against Swagger at `https://xcodeappapi.xcode.com.my`.

---

## Wireframe & Navigation Structure
Follow the assignment wireframes while applying the team's chosen brand color, font, and app name:
1. **Login Page** (`/login`):
   - Brand icon + App Name header
   - Email input, Password input (`min-height: 44px`)
   - Solid primary button: `Log in`
   - Secondary link: `New here? Register`
2. **Register Page** (`/register`):
   - Name, Email, Phone Number, Birthday, Password inputs with inline validation messages
   - Solid primary button: `Register`
   - Link back to Login
3. **Authenticated Tabs** (`/tabs`): 5 bottom tabs — `Home`, `Vouchers`, `Rewards`, `History`, `Profile`
   - **Home**: Header `Hi, <Name>`, `My points` card with prominent points number, QR code card with `Show this to the cashier`, `ion-refresher` pull-to-refresh.
   - **Vouchers**: Same card list pattern as History (icon, voucher name, expiry date); tap card to view voucher details.
   - **Rewards**: Points to spend, category pills, reward shelf with point costs; tap a reward to redeem it.
   - **History**: Card list (icon, description, formatted date/time, `+points` on right); newest first; pull-to-refresh supported.
   - **Profile**: Display logged-in customer summary and `Log out` action.

---

## Suggested Folder Structure (`mobile/src/app/`)
```text
src/app/
  core/
    interceptors/jwt.interceptor.ts
    guards/auth.guard.ts
    services/
      jwt-token.service.ts
      auth.service.ts
      member.service.ts
      history.service.ts
      voucher.service.ts
    models/
  shared/
    shared.module.ts
  pages/
    login/
    register/
    tabs/
    home/
    vouchers/
    history/
    profile/
```

---

## UI/UX & Quality Checklist
- [ ] On branch `ylerk_dev` only (never commit/push to `main` or other branches).
- [ ] Code is simple, readable, and easy to explain (no over-engineering or complex RxJS chains).
- [ ] Every function/method has a short, clear comment above it explaining its purpose.
- [ ] All inputs and buttons are at least `44px` tall.
- [ ] Every API call shows a loading indicator (`ion-spinner` / `LoadingController`) and disables submit buttons while in flight.
- [ ] Every action shows clear user feedback (`ToastController` or inline alert).
- [ ] Empty lists show a friendly empty-state message (`No transactions yet.`, `No vouchers yet.`).
- [ ] All new pages/components are declared in NgModules (no accidental standalone components).
- [ ] Verify `ionic build` / `ng build` passes cleanly with zero TypeScript errors before committing.

## Useful Commands
- Scaffold project (if not yet initialized): `ionic start . tabs --type=angular --capacitor --no-git` with NgModules (`--standalone=false` / verify `app.module.ts` is generated).
- Generate NgModule page: `ionic generate page pages/<name> --standalone=false`
- Local dev server: `ionic serve`
- Production build check: `npm run build`

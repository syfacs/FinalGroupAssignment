# AGENTS.md — Admin Portal (`web/admin_portal/`)

Read the root [`AGENTS.md`](../../AGENTS.md) first for shared API, UI/UX, security, and Git rules.

---

## Tech Stack & Architecture Constraints
- **Framework**: **ASP.NET Core MVC** (C#, Razor Views, Controllers, ViewModels).
- **HTTP & Auth**:
  - Use `IHttpClientFactory` with a typed API client (or named `HttpClient`) and a centralized `DelegatingHandler` (e.g., `JwtAuthHandler`) for API authentication.
  - `JwtAuthHandler` responsibilities:
    1. Acquire and cache the app JWT token via `POST /api/JWTToken/Post?UserName=...&Password=...` (thread-safe refresh with `SemaphoreSlim`).
    2. Attach `Authorization: Bearer <TOKEN>` to outgoing API requests.
    3. On HTTP `401`, refresh the token and **retry the request once** (never loop infinitely).
  - Never manually attach JWT tokens inside MVC controllers.
- **Secrets & Configuration**:
  - Store `LoyaltyApi:BaseUrl`, `LoyaltyApi:UserName`, `LoyaltyApi:Password`, and any local admin login credentials in **untracked** `appsettings.Development.json` / `appsettings.Local.json` or `dotnet user-secrets`.
  - Commit `appsettings.example.json` with empty strings for all secrets.
  - Verify root `.gitignore` ignores `bin/`, `obj/`, `appsettings.Local.json`, and `appsettings.Development.json` (and review whether `*.sln` should remain ignored or be tracked).
- **Admin Session**:
  - Provide a simple Admin Login / Log out flow (e.g., cookie authentication or session) protecting admin pages so the sidebar `Log out` button works cleanly.
  - Use `[ValidateAntiForgeryToken]` on all state-changing `POST` forms.

---

## Functional Requirements (A1–A4)

| ID | Feature | Priority | Requirements | API Endpoints |
| --- | --- | --- | --- | --- |
| **A1** | Manage members | Must have | List all members in a table, search/filter by **name or phone**, add member, and edit member. | `GET /api/ManageMember/GetAllMember`<br>`POST /api/ManageMember/CreateMember`<br>`POST /api/ManageMember/EditMember` |
| **A2** | Check points | Must have | Show all point assignment records with **customer**, **points**, **staff name**, and **date** (with search/filter). | `POST /api/ManagePoint/GetAllPointAssignRecord` (manual points)<br>`GET /api/MerchantTransactionHistories/GetAllSpendRecords` (POS sale points) |
| **A3** | Manage vouchers | Must have | List, add, and edit vouchers with **name**, **description**, **discount**, and **expiry date**. | `GET /api/MemberVoucher/GetAllVoucher`<br>`POST /api/ManageRewards/CreateVoucher`<br>`POST /api/ManageRewards/EditVoucher` |
| **A4** | Manage rewards | **Bonus (`*`)** | Only after A1–A3 work: List, add, edit, and **delete** rewards with **points needed**. **Require confirmation before deleting.** | `GET /api/ManageRewards/GetAllRewards`<br>`POST /api/ManageRewards/CreateReward`<br>`POST /api/ManageRewards/EditReward`<br>`POST /api/ManageRewards/DeleteReward` |

> Before writing C# DTOs/ViewModels, verify exact JSON property names and casing in Swagger at `https://xcodeappapi.xcode.com.my`.
> **Shared API warning**: Only edit or delete records created by your own group (prefixed with your group number, e.g., `G1 ...`). Never edit or delete other groups' records.

---

## Wireframe & Layout Structure
Follow the assignment wireframe (PDF p.6) consistently across all pages:
- **Shared Layout (`Views/Shared/_Layout.cshtml`)**:
  - **Left dark sidebar**:
    - Header: `Admin` (with brand styling matching `mobile/`)
    - Navigation links:
      - `Members`
      - `Point records`
      - `Rewards` *(hosts both Vouchers and Rewards tabs/sections, per wireframe note: "Put vouchers on the Rewards page too.")*
    - Bottom link: `Log out`
  - **Right main content panel**:
    - Page title (e.g., `Members`, `Point records`, `Rewards & Vouchers`)
    - Toolbar row: Search input (`Search name or phone`, `min-height: 44px`) on the left + single solid primary action button (e.g., `+ Add member`, `+ Add voucher`, `+ Add reward`) on the right.
    - Clean table with avatar/initials badge, key columns, status badge (`Active` / `Inactive`), and row action buttons (`Edit`, and `Delete` with confirmation modal for A4).
- **Reuse the same layout** across Members, Point records, and Rewards/Vouchers.

---

## Suggested Folder Structure (`web/admin_portal/`)
```text
web/admin_portal/
  Controllers/
    AccountController.cs
    MembersController.cs
    PointRecordsController.cs
    RewardsController.cs        # Handles Vouchers (A3) & Rewards (A4)
  Models/
    Api/                        # Request/Response DTOs matching Swagger
    ViewModels/                 # Strongly-typed Razor ViewModels
  Services/
    JwtTokenService.cs
    JwtAuthHandler.cs           # DelegatingHandler (Bearer + 401 retry once)
    LoyaltyApiClient.cs         # Typed HttpClient methods for A1–A4
  Views/
    Shared/_Layout.cshtml
    Account/
    Members/
    PointRecords/
    Rewards/
  wwwroot/
    css/site.css                # Shared brand color, font, 44px controls, loading states
    js/site.js                  # Submit button disable + spinner, delete confirmation modal
  appsettings.example.json
```

---

## UI/UX & Quality Checklist
- [ ] On branch `ylerk_dev` only (never commit/push to `main` or other branches).
- [ ] Code is simple, readable, and easy to explain (no over-engineering or unnecessary abstractions).
- [ ] Every function/method has a short, clear comment above it explaining its purpose.
- [ ] Same primary brand color, font, and button style as `mobile/`.
- [ ] All buttons and inputs have `min-height: 44px`.
- [ ] Submitting any form disables the submit button and displays a loading spinner to prevent double submission.
- [ ] Clear success/error feedback banners/toasts (`TempData`) after every create/edit/delete/login action.
- [ ] Empty tables show a clear empty-state message (e.g., `No members found.`, `No point records yet.`, `No vouchers yet.`).
- [ ] Deleting a reward (A4) prompts for explicit confirmation before posting.
- [ ] All forms validate inputs (client-side + server-side `ModelState`) and show clear field errors.
- [ ] Verify `dotnet build` succeeds with zero errors before committing.

## Useful Commands
- Scaffold project (if not yet initialized): `dotnet new mvc -n AdminPortal -o .`
- Run locally: `dotnet watch run` or `dotnet run`
- Build verification: `dotnet build`

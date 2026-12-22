# User Web Portal (`web/user_portal`)

Customer-facing web portal for the restaurant Loyalty System. Owned by Nicholas.

> Also read the root `AGENTS.md` and `docs/api.md` before making changes here.

## Git Workflow

- Work only on `nicholas_dev` or a feature branch cut from `nicholas_dev`.
- All PRs merge into `nicholas_dev`.

## Tech Stack & Architecture

- **Framework**: ASP.NET Core MVC targeting **`.NET 10`** (`net10.0`).
- **Styling**: **Bootstrap** (default MVC template) + minimal custom CSS for shared theme variables and `>= 44px` touch-friendly controls.
- **API Client**: Server-side `IHttpClientFactory` with a `DelegatingHandler` that injects `Authorization: Bearer <token>` and refreshes the JWT once on `401`. Never expose API JWT credentials to client-side JS.
- **Customer Auth State**: Cookie authentication or ASP.NET Core Session storing the signed-in customer's identity (phone number, email, name) after login.
- **Folder Structure**: Keep standard MVC layers — `Controllers/` (thin), `Services/` (API calls, JWT token manager, DTO mapping), `Models/` (ViewModels & API DTOs), `Views/`.

## Configuration & Secrets

- Put API credentials (`ApiSettings:BaseUrl`, `ApiSettings:JwtUserName`, `ApiSettings:JwtPassword`) in a gitignored `appsettings.Local.json` (loaded optionally in `Program.cs`) or `dotnet user-secrets`.
- Commit `appsettings.Example.json` with empty credential values.
- Ensure `.gitignore` covers `bin/`, `obj/`, and `appsettings.Local.json` before committing scaffolded files.

## Requirements (W1–W4)

| ID | Feature | Details |
| --- | --- | --- |
| W1 | Log in and log out | Customer logs in with the same email & password used in the Mobile App. Clear auth state on log out. Show clear error messages for empty/invalid input or failed login. |
| W2 | See points and history | Show the customer's current points balance and transaction history (newest first), matching the Mobile App numbers. Refreshing must reflect newly added POS points. |
| W3 | See rewards | List available rewards with each reward's name, picture, and points needed. |
| W4* | Edit profile *(bonus)* | Implement **only after W1–W3 work cleanly**. Allow editing name, email, and birthday. |

## Wireframe & UI Guidelines

- **Login page**: Centered card with app logo/name, Email input, Password input, and one primary `Log in` button.
- **Home page (single-page dashboard after login)**:
  - **Top navbar**: App logo + name on the left; `Home`, `Profile`, `Log out` on the right.
  - **Points card (top-left, primary theme colour)**: `My points`, large point balance, customer name.
  - **Transaction history panel (top-right)**: Table with `Date`, `Transaction`, `Points` (e.g. `+10`), newest first. Show `No transactions yet` when empty.
  - **Rewards section (bottom)**: Responsive card grid showing each reward's image (with fallback icon), name, and points needed. Show empty-state message when none exist.
- **Profile page (`W4*`)**: Form for Name, Email, Birthday with one primary `Save` button and clear feedback.
- Follow all root UI rules: `>= 44px` height on inputs/buttons, loading spinner + disabled button on submit, clear feedback messages, and shared theme variables (defined in CSS custom properties so the TBD theme values can be swapped in one place).

## API Endpoints Used

See `../../docs/api.md` for full schemas and quirks.

| Purpose | Method & Path |
| --- | --- |
| App JWT token | `POST /api/JWTToken/Post?UserName=...&Password=...` |
| W1 Login | `POST /api/MemberLogin/CheckEmailPassword` |
| W2 Profile & points | `POST /api/MemberDetails/GetMemberDetails` |
| W2 Transaction history | `POST /api/History/GetAllRecordByPhoneNumber` |
| W3 Rewards list | `GET /api/MemberReward/GetRewards` |
| W4* Edit profile | `POST /api/MemberAccount/MemberEditProfile` |

Implementation notes:
- **OTP not required**: Do not implement OTP flows (`RequestOTP`, `RegisterOtp`, `GenerateMailOTP`, etc.) — OTP credits have run out.
- Most endpoints declare untyped `200 Success` in Swagger — verify live response payloads in Swagger UI before finalizing DTO property names.
- `CheckEmailPassword` takes `{ Email, Password }`, whereas `GetMemberDetails` and `GetAllRecordByPhoneNumber` require `PhoneNumber`. Extract `PhoneNumber` from the login response (or fall back to `POST /api/ManageMember/FindMemberByEmail` if login does not return it).
- `MemberEditProfile` uses `UserName` and `Birthday`, whereas `MemberDetails` uses `Name` and `BirthDate`.

## Code Style & Verification

- Keep code clean and concise; only comment intricate logic or non-obvious API quirks.
- Do not call the Loyalty API directly from controllers or Razor views — route all HTTP calls through `Services/`.
- Verify with `dotnet build` and manual end-to-end checks (login, points/history refresh, rewards display, logout) before merging into `nicholas_dev`.

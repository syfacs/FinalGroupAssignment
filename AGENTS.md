# LoyalMan — Loyalty System

Four frontend applications for **LoyalMan**, sharing one pre-built restaurant Loyalty Web API (`https://xcodeappapi.xcode.com.my`). When the POS adds points for a customer, the other three apps must show the updated balance and history.

> Read a subfolder's `AGENTS.md` before working in that folder. Keep `AGENTS.md` files concise; place detailed specs in `docs/`.

## Repository Structure & Ownership

| App | Users | Folder | Stack | Owner & Branch |
| --- | --- | --- | --- | --- |
| User Web Portal | Customer | `web/user_portal/` | ASP.NET Core MVC (.NET 10, Bootstrap) | Nicholas (`nicholas_dev`) |
| POS | Cashier | `pos/` | Ionic + Angular (NgModules, mobile) | Nicholas (`nicholas_dev`) |
| Mobile App | Customer | `mobile/` | Ionic + Angular (NgModules) | Teammate (`ylerk_dev`) |
| Admin Portal | Admin | `web/admin_portal/` | ASP.NET Core MVC | Teammate (`ylerk_dev`) |

- Shared API documentation: `docs/api.md`
- Do **not** modify teammate-owned folders (`mobile/`, `web/admin_portal/`) unless explicitly instructed.

## Git & Branching Rules

- Work **only** on `nicholas_dev` or a feature/PR branch created from `nicholas_dev`.
- Open PRs targeting **`nicholas_dev`** (not `main` or `ylerk_dev`).
- Never commit usernames, passwords, staff credentials, or JWT tokens. Store secrets in a gitignored local config file (e.g. `appsettings.Local.json`) and commit an example file with empty values (e.g. `appsettings.Example.json`).

## Shared Business & API Rules

- **Base URL**: `https://xcodeappapi.xcode.com.my`
- **Swagger**: `https://xcodeappapi.xcode.com.my/swagger/v1/swagger.json`
- **Full endpoint reference**: see `docs/api.md`.
- **Two-layer auth**: App-level JWT (`POST /api/JWTToken/Post` -> `Authorization: Bearer <token>`, retry once on `401`) authorizes API access; customer/merchant login is separate.
- **Points rule**: `RM1 = 1 point`, rounded down (e.g. `RM25.80` -> `25` points).
- **Shared class API**: Edit or delete **only** records created by our group. Prefix created names with our group number (e.g. `G1 Aina`).
- **Test data privacy**: Always use made-up names, emails, and phone numbers — never real personal details.

## Shared Brand & Theme — LoyalMan ("Magenta & Ink")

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

1. Use the same **LoyalMan** palette, typography, and button style across all four apps.
2. Give each screen one clear primary action button.
3. Buttons and input fields must be at least `44px` tall.
4. Show a loading spinner during requests and disable submit buttons to prevent duplicate submissions.
5. Show clear feedback after every action (e.g. `10 points added`, `Customer not found`).
6. Show an empty-state message when lists are empty (e.g. `No transactions yet`).
7. Ask for confirmation before deleting anything.

## Coding Conventions

- Keep code clean, readable, and straightforward — every team member must be able to explain their own code.
- Do **not** add comments for every line or function. Only comment when logic is intricate, non-obvious, or documents an API quirk.
- Build bonus features (marked `*`) only after all required features work end-to-end.

## Required End-to-End Demo Flow

1. Admin adds a voucher in Admin Portal.
2. New customer registers in Mobile App, logs in, and opens their QR code.
3. Cashier scans the customer's QR code in POS.
4. Cashier keys in the bill and customer receives points.
5. Cashier gives the customer a voucher.
6. Cashier checks the customer's transactions and sees the new records.
7. Customer refreshes Mobile App and User Web Portal and sees the updated points and history.
8. Admin views the point record in Admin Portal.

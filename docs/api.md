# Loyalty System API Reference

- **Base URL**: `https://xcodeappapi.xcode.com.my`
- **Swagger JSON**: `https://xcodeappapi.xcode.com.my/swagger/v1/swagger.json`
- **Swagger UI**: `https://xcodeappapi.xcode.com.my/swagger/index.html`

> Many endpoints only specify `200 Success` without a response schema in Swagger. Test each endpoint in Swagger UI to confirm exact JSON field names and casing before finalizing DTOs.
>
> **Unused endpoints**: `/WeatherForecast` and all `/api/StoreHub/*` endpoints are not part of this assignment and should be ignored.

## Authentication (App-Level JWT)

The JWT token authorizes the **app** to call the API. Customer and merchant logins are separate.

1. Obtain token:
   - `POST /api/JWTToken/Post`
   - Query params: `UserName` (string), `Password` (string)
   - Live response (`200 application/json`): `{ "SuccessToken": "<jwt>", "TokenMinutes": "365DAY", "TokenRoles": "user" }`
2. Attach to every request header:
   - `Authorization: Bearer <YOUR_TOKEN>`
3. Implement via a single HTTP interceptor (Angular) or `DelegatingHandler` (ASP.NET Core).
4. On `401 Unauthorized`, request a fresh token and retry once.

---

## User Web Portal (`W1`–`W4`)

| ID | Feature | Method & Path | Request | Response Schema (Swagger) |
| --- | --- | --- | --- | --- |
| W1 | Customer login | `POST /api/MemberLogin/CheckEmailPassword` | JSON `{ Email, Password }` (`EmailLogin`) | Untyped `200` |
| W2 | Profile & points | `POST /api/MemberDetails/GetMemberDetails` | JSON `{ PhoneNumber }` (`PostPhoneNumberParam`) | `MemberDetails` (see below) |
| W2 | Transaction history | `POST /api/History/GetAllRecordByPhoneNumber` | JSON `{ PhoneNumber }` (`HistoryParam`) | Untyped `200` |
| W3 | Rewards list | `GET /api/MemberReward/GetRewards` | None | Untyped `200` |
| W4* | Edit profile | `POST /api/MemberAccount/MemberEditProfile` | JSON `{ PhoneNumber, UserName, Email, ImageByte, Birthday }` (`MemberEditParam`) | Untyped `200` |

### `MemberDetails` Response Properties

`UserId`, `Name`, `Email`, `PhoneNumber`, `BirthDate`, `ReferralCode`, `ReferralBy`, `Password`, `Tier`, `Image`, `ImageByte`, `FirstLogin`, `EmailSubcribe`, `NotificationStatus`, `AccountStatus`, `RegisterTime` (date-time), `DeviceId`, `WalletId`, `Balance` (double), `TotalTopupAmount` (double), `Point` (int32?), `CreateDate` (date-time), `ExpireDate` (date-time?), `Status`, `PointBonus` (double), `TotalStamp` (int32), `EmailVerified` (bool?), `PhoneVerified` (bool?).

---

## POS (`P1`–`P7`)

| ID | Feature | Method & Path | Request |
| --- | --- | --- | --- |
| P1 | Merchant login | `POST /api/MerchantLogin/MerchantPosMachineLoginGetProfile` | JSON `{ MerchantId, Password }` (`MerchantLoginParam`) |
| P2 | Customer details after scan | `POST /api/MerchantScanMemberInfo/ScanGetMemberDetails` | JSON `{ Phone }` (`ScanDetailsParam`) |
| P3 | Find customer by phone | `POST /api/ManageMember/FindMemberByPhone` | JSON `{ PhoneNumber }` (`PostPhoneNumberParam`) -> `Member` |
| P4 | Key in cash sale | `POST /api/MerchantSpend/CashSpend` | JSON `{ ReferenceNumber, Amount, PhoneNumber, PaymentMethod, ReceiptXaml, UseStampDiscount, DiscountAmount, GrandAmount, MerchantId, StampUseCount, StaffName, StaffPassword }` (`SpendParam`) |
| P5 | Add points | `POST /api/ManagePoint/AssignPoint` | JSON `{ PhoneNumber, Point, MerchantId, Description, StaffName, StaffPassword }` (`AssignRecordParam`) |
| P6 | Customer's vouchers | `POST /api/MemberVoucher/GetVoucherByPhone` | JSON `{ PhoneNumber }` (`PostPhoneNumberParam`) |
| P6 | Record voucher | `POST /api/MerchantScanReward/ScanReward` | JSON `{ Reward_Id, Merchant_Id, PhoneNumber, ReferenceNumber, StaffName, StaffPassword }` (`ScanRedeemParam`) |
| P7 | Customer's sales | `POST /api/MerchantTransactionHistories/GetMemberSpendRecords` | JSON `{ PhoneNumber }` (`GetMemberDetailsParam`) |
| P7 | Customer's points | `POST /api/History/GetAssignPointRecordByPhoneNumber` | JSON `{ PhoneNumber }` (`HistoryParam`) |

**POS Notes**:
- **Points rule**: `RM1 = 1 point`, rounded down.
- **Avoid double points**: `CashSpend` may already award points — check the customer's balance after `CashSpend` before calling `AssignPoint`.
- **Example `AssignPoint` body**:
  ```json
  {
    "PhoneNumber": "CUSTOMER_PHONE",
    "Point": 10,
    "MerchantId": "YOUR_MERCHANT_ID",
    "Description": "Purchase RM10",
    "StaffName": "YOUR_STAFF_NAME",
    "StaffPassword": "YOUR_STAFF_PASSWORD"
  }
  ```

---

## Mobile App (`M1`–`M6`) — Reference

| ID | Feature | Method & Path | Request |
| --- | --- | --- | --- |
| M1 | Register | `POST /api/MemberLogin/RegisterMember` | JSON `{ Name, Email, PhoneNumber, ReferralBy, Password, Birthday, EmailSubcribe, Image, ImageByte }` |
| M2 | Customer login (email or phone) | `POST /api/MemberLogin/CheckEmailPassword` | JSON `{ Email, Password }`, see below for phone numbers |
| M3 | Profile & points | `POST /api/MemberDetails/GetMemberDetails` | JSON `{ PhoneNumber }` |
| M5 | Transaction history | `POST /api/History/GetAllRecordByPhoneNumber` | JSON `{ PhoneNumber }` |
| M6 | Customer's vouchers | `POST /api/MemberVoucher/GetVoucherByPhone` | JSON `{ PhoneNumber }` |
| M7 | Member tier | `POST /api/MemberDetails/GetMemberDetails` | `Tier` in the response (set in the Admin Portal; the API has no tier rules or thresholds) |
| M8 | Rewards list | `GET /api/MemberReward/GetRewards` | None |

### Logging in with a phone number (Mobile App + User Web Portal)

`CheckEmailPassword` only accepts an email. When a customer types a phone number, the app first calls `POST /api/ManageMember/FindMemberByPhone` to get their email, then logs in with it as usual.

### Redeeming a reward with points (Mobile App)

The API has no redeem endpoint for customers. `ScanReward` and `AssignPoint` both need a merchant ID and a staff account, so the app sends the one in its Git-ignored `environment.local.ts` (`redeemMerchantId`, `redeemStaffName`, `redeemStaffPassword`).

1. Read the balance with `GetMemberDetails` and stop if there are not enough points.
2. Record the reward with `ScanReward`.
3. Read the balance again. If the points were not taken, take the difference with a negative `AssignPoint`.
4. Show the receipt with the reference number.

These two calls are never sent again after a network error, so a reward cannot be redeemed twice by accident.

The POS lists a customer's redeemed rewards with `POST /api/MerchantTransactionHistories/GetAllRewardsRecordsFilterByMember` (`{ Phone }`). The list is read-only.

> The staff account can be read by anyone who takes the built app apart. Use one made only for this, and move this step to a server before a public release.

> Not confirmed on the live API yet: whether `ScanReward` takes the points itself, and whether `AssignPoint` accepts a negative `Point`, and the field names in the redeemed rewards list. Try it once with your own group's test member.

---

## Admin Portal (`A1`–`A4`) — Reference

| ID | Feature | Method & Path | Request |
| --- | --- | --- | --- |
| A1 | Member list | `GET /api/ManageMember/GetAllMember` | None -> `Member[]` |
| A1 | Add member | `POST /api/ManageMember/CreateMember` | JSON (`NewMember`) -> `Member` |
| A1 | Edit member | `POST /api/ManageMember/EditMember` | JSON (`MemberParam`) -> `Member` |
| A2 | Manual point records | `POST /api/ManagePoint/GetAllPointAssignRecord` | None |
| A2 | Points from POS sales | `GET /api/MerchantTransactionHistories/GetAllSpendRecords` | None -> `Spend[]` (`CashSpend` points are only here; use `RewardPoint`, skip `Status = "Void"`) |
| A3 | Voucher list | `GET /api/MemberVoucher/GetAllVoucher` | None |
| A3 | Add voucher | `POST /api/ManageRewards/CreateVoucher` | JSON (`createReward`) |
| A3 | Edit voucher | `POST /api/ManageRewards/EditVoucher` | JSON (`Rewards`) -> `Rewards` |
| A4* | Rewards list | `GET /api/ManageRewards/GetAllRewards` | None -> `Rewards[]` |
| A4* | Add reward | `POST /api/ManageRewards/CreateReward` | JSON (`createReward`) |
| A4* | Edit reward | `POST /api/ManageRewards/EditReward` | JSON (`Rewards`) -> `Rewards` |
| A4* | Delete reward | `POST /api/ManageRewards/DeleteReward` | Query param: `id` (int32) |

---

## Notable API / Swagger Quirks

- **PascalCase JSON**: Live API responses use PascalCase (`SuccessToken`, `PhoneNumber`, `Point`, `DateTime`, `Description`, `RewardId`, `Image`, `Status`). Deserialize case-insensitively and send PascalCase JSON bodies.
- **`CheckEmailPassword` errors**: Returns HTTP `400` (`text/plain`) when email is not found (e.g. `No Member Found with Email: ...`).
- **`GetAllRecordByPhoneNumber` ordering & shape**: Returns an **oldest-first** JSON array of `{ Id, HistoryId, Type, PhoneNumber, Status, DateTime, ReferenceNumber, MerchantId, Amount, Stamp, Description, Point }`. Clients must sort by `DateTime` descending (newest first). `Point` may be positive (`+10`) or negative (`-10`).
- **Reward images (`GetRewards`)**: Non-empty `Image` filenames are served at the API root: `https://xcodeappapi.xcode.com.my/{Image}` (e.g. `/{guid}.jpg`). Empty `Image`/`ImageByte` values need a fallback SVG icon.
- **OTP endpoints**: Do not use OTP flows (`RequestOTP`, `RegisterOtp`, `GenerateMailOTP`, etc.) — OTP credits have run out.
- **Inconsistent field names**:
  - `ScanGetMemberDetails` uses `Phone`, while other member endpoints use `PhoneNumber`.
  - `MemberEditProfile` uses `UserName` and `Birthday`, while `MemberDetails` uses `Name` and `BirthDate`.
  - `ScanReward` uses underscored keys: `Reward_Id`, `Merchant_Id`.
  - `RegisterMember` / `Member` has typo `EmailSubcribe` (missing `s`).
- **`Type` on vouchers and rewards**: Both share one table. `Type` is a plain string, `"Voucher"` or `"Reward"`. `CreateVoucher` leaves it empty, so fall back to `Category`. `GetAllRewards` returns both kinds.
- **`DeleteReward`** accepts `id` as a **query parameter**, not a JSON body.
- **Duplicate case-insensitive schema names**: Swagger contains both `Phonenumberparam` and `PhoneNumberParam` — case-insensitive JSON parsers (like PowerShell 5.1 `ConvertFrom-Json`) fail on the raw spec.

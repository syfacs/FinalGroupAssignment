# LoyalMan Loyalty System

A restaurant loyalty system made of four apps that share one Loyalty Web API. When the cashier records a sale in the POS, the customer's points and history update in the other three apps.

## Apps

| App | Used by | Folder | Built with |
| --- | --- | --- | --- |
| Mobile App | Customer | `mobile/` | Ionic + Angular |
| User Web Portal | Customer | `web/user_portal/` | ASP.NET Core MVC |
| POS | Cashier | `pos/` | Ionic + Angular |
| Admin Portal | Admin | `web/admin_portal/` | ASP.NET Core MVC |

### Features

- **Mobile App**: register, log in with an email or phone number, see points and member tier, show a QR code to the cashier, view vouchers and history, redeem rewards with points.
- **User Web Portal**: log in with an email or phone number, see points and history, browse rewards, edit profile.
- **POS**: merchant login, find a customer by QR code or phone number, record a sale and add points, give vouchers, see which rewards a customer redeemed, check transactions.
- **Admin Portal**: manage members and their tiers, check point records, manage vouchers and rewards.

### Redeeming a reward

Customers redeem rewards on their own in the Mobile App. No cashier or QR code is needed.

1. The customer picks a reward in the Rewards tab and taps **Redeem**.
2. The points are taken straight away, and the ticket shows a receipt with a reference number.
3. The customer shows the receipt at the counter. The cashier can check it in the POS, under Vouchers > Rewards.

The API only takes points when it gets a staff name and password, so the app sends those from `environment.local.ts`. Use a staff account made only for this, never a real cashier's: anything inside a mobile app can be read by someone who takes the app apart. A public release would need a small server to hold it instead.

> This flow has only been tested against a fake API so far. Try it with your own group's test member before a demo. See the [API reference](docs/api.md) for what is still unconfirmed.

### Look and feel

All four apps share the "Midnight Makan Circus" theme. The chilli button sets how lively the animations are, and the lowest level turns them off. See the [theme guide](docs/midnight-makan.md).

## Requirements

- [Node.js](https://nodejs.org) 24.15 or newer (24.x), for `mobile/` and `pos/`
- [.NET 10 SDK](https://dotnet.microsoft.com/download), for the two web portals
- The API username and password provided by the lecturer

## Setup

Each app reads its credentials from a local file that Git ignores. Copy the example file, then fill in the empty values. Run every command below from the repository root.

> Never commit the local files or put real credentials in the example files.

### Mobile App

```bash
cd mobile
cp src/environments/environment.example.ts src/environments/environment.local.ts
npm ci
npm run start:local -- --port 8100
```

Fill in `apiUserName` and `apiPassword` in `environment.local.ts`. To redeem rewards, also fill in `redeemMerchantId`, `redeemStaffName` and `redeemStaffPassword` (see [Redeeming a reward](#redeeming-a-reward)). Then open <http://localhost:8100>.

### POS

```bash
cd pos
cp src/environments/environment.example.ts src/environments/environment.local.ts
npm ci
npm run start:local -- --port 8101
```

Fill in `jwtUserName` and `jwtPassword` in `environment.local.ts`, then open <http://localhost:8101>.

When running in a browser, set `apiBaseUrl` to `''` so API calls go through `proxy.conf.json`. `groupPrefix` is optional and is added to the start of reference numbers.

### User Web Portal

```bash
cd web/user_portal
cp appsettings.Example.json appsettings.Local.json
dotnet run
```

Fill in `JwtUserName` and `JwtPassword` in `appsettings.Local.json`, then open <http://localhost:5170>.

### Admin Portal

```bash
cd web/admin_portal
cp appsettings.example.json appsettings.Local.json
dotnet run
```

Fill in `LoyaltyApi` (the API login) and `AdminAuth` (a username and password you choose for the admin login page) in `appsettings.Local.json`, then open <http://localhost:5006>.

## Checks

Run these inside `mobile/` or `pos/`:

```bash
npm run build
npm test -- --watch=false
```

For a web portal, run `dotnet build` inside its folder.

## Demo flow

1. **Admin Portal**: add a new voucher.
2. **Mobile App**: register, log in and open the QR code on the Home page.
3. **POS**: scan the QR code, enter the bill and add points.
4. **POS**: give the customer a voucher, then check their transactions.
5. **Mobile App** and **User Web Portal**: refresh to see the new points and history.
6. **Mobile App**: redeem a reward, if the customer has enough points.
7. **Admin Portal**: find the new entry in Point records.

## Good to know

- **Points**: the basic rule is RM1 = 1 point, rounded down. The API may credit more for some customers.
- **Tiers**: new customers start as Member. Bronze, Silver, Gold and Platinum are set for each member in the Admin Portal. They do not change automatically with points.
- **Vouchers and rewards**: the cashier gives vouchers for free, while rewards cost points.
- **Saved data**: points, tiers, vouchers, rewards and history come from the API. The Mobile App only stores the customer's phone number on the device, to stay logged in.
- **Shared API**: the whole class uses the same API. Start test record names with your group number, and only edit or delete your own group's records.
- **Test data**: use made-up names, emails and phone numbers.

## Documentation

- [API reference](docs/api.md)
- [Theme guide](docs/midnight-makan.md)
- [Project rules](AGENTS.md)
- [Loyalty API Swagger](https://xcodeappapi.xcode.com.my/swagger/v1/swagger.json)

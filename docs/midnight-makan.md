# Midnight Makan Circus: the shared look

All four apps share one theme: a kopitiam run by a small horned imp.

## The pieces

| Piece | What it does | Mobile and POS | Web portals |
| --- | --- | --- | --- |
| `whimsy.css` | Colours, fonts, imp, backdrop, awnings, keyframes | `src/theme/` | `wwwroot/css/` |
| `ionic-whimsy.css` | Ionic headers, tabs, buttons, toasts | `src/theme/` | not used |
| `foods.svg` | The walking food drawings | `src/assets/whimsy/` | `wwwroot/img/` |
| Effects code | Page wipe, confetti, imp moods, spice dial | `src/app/whimsy/` | `wwwroot/js/whimsy.js` |
| Imp and backdrop markup | Reusable building blocks | `<app-imp>`, `<app-backdrop>` | `_ImpArt.cshtml`, `_Backdrop.cshtml` |

`whimsy.css` and `foods.svg` are the same file in every app. Change one copy, then copy it to the others.

## Rules

- **Rooms:** each page picks a colour with `lm-room-yellow`, `-pink`, `-teal`, `-orange`, `-purple` or `-green`.
- **Fonts:** Chango for headings and points, Plus Jakarta Sans for everything else. Chango has one weight, so never make it bold.
- **Cards and buttons:** cream surface, 3px ink border, solid ink edge underneath. No blurry shadows.
- **Imp moods:** set `data-mood` to `idle`, `happy`, `laugh`, `sad`, `shy` or `peek`.

## Status objects

Statuses are little drawings, not pills: `<span class="lm-tag lm-tag-active">Active</span>`. They live in `whimsy.css`.

| Class | Drawing | Used for |
| --- | --- | --- |
| `lm-tag-active` | Toothpick flag | Active |
| `lm-tag-soon` | Lit firecracker | Expiring soon |
| `lm-tag-claimed` | Bitten biscuit | Claimed, used, points spent |
| `lm-tag-expired` | Tombstone and ghost | Expired |
| `lm-tag-inactive` | Sleeping pillow | Inactive |
| `lm-tag-other` | Purple flag | Any other status |
| `lm-tag-price`, `lm-tag-gain` | Yellow or green price tag | Points and discounts |
| `lm-tag-tier` | Prize ribbon | Tiers; add `lm-tag-bronze`, `-silver` or `-platinum` for the colour |

In Angular, `statusTag()` and `tierTag()` in `whimsy/status-tag.ts` pick the class.

## Spice dial

The chilli button changes how lively the app is, and the choice is remembered on that device.

| Level | Name | Effect |
| --- | --- | --- |
| 0 | Kurang pedas | Animations off |
| 1 | Pedas | Animations on, food stays at the edges |
| 2 | Extra pedas | Everything, including raining food |

Devices set to "reduce motion" start at level 0.

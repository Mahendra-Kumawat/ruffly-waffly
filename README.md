# TheSweetStory

TheSweetStory is a dessert site for waffles, pancakes, shakes and cheesecakes,
with a home page, menu, dish details, reviews, about and location pages:

- **Menu** (`/menu`): category filtering with the selected category stored in
  the URL, so a reload or shared link keeps the selection.
- **Dish pages** (`/menu/:slug`): sizes, extras, kitchen notes and quantity,
  with the price updating as you build the dish.
- **Reviews** (`/reviews`, with a review form) and **About** (`/about`, with
  a contact form).
- **Location** (`/location`): directions to Sector 52, Noida, and daily opening
  hours from 5:00 PM to 11:00 PM. Unknown routes show a 404 page.

## Run it

```sh
bun install
bun run dev        # http://localhost:5308 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/food_ordering/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/data.ts` holds shared site details and legacy dish data.** Start there
  for dish-detail or Worker changes.
  - `SITE`: name, contact details, hours, delivery fee, free-delivery
    threshold, service fee and tax rates.
  - `CATEGORIES` and `MENU`: dish-detail and Worker catalog data, with sizes
    and toppings.
  - `FLASH_DEALS`: percent discounts used by the shared pricing helpers.
  - `PROMO_CODES`: `FIRSTSTACK` (20% off over $15), `FREESHIP` (free delivery
    over $20) and `BRUNCH10` ($10 off over $50).
  - `HERO`, `STATS`, `REVIEWS`, `ABOUT`, `NAV`, `FOOTER`.
- **Menu products** (names, prices and images for the category menu) live in
  `src/products.ts`.
- **Photos for dish details and page artwork** go through `PHOTOS` in
  `src/data.ts`; local images are stored in `public/image/` and
  `public/images/photos/`. Customer avatars are in `public/images/people/`.
- **Pricing** is in `src/shared/pricing.ts` and **validation** in
  `src/shared/validation.ts`. Both are shared by the page and the Worker, so
  what the page shows is what the server charges.
- **Pages** are in `src/pages/`, routes in `src/App.tsx` (react-router).
  Components live in `src/components/`; the cart, saved dishes and orders
  store is `src/lib/store.tsx`.

### Worker routes (`src/worker/index.ts`)

| Route | Does | Returns |
| --- | --- | --- |
| `GET /api/health` | Health check | `200 { ok: true }` |
| `GET /api/menu` | Dishes with live prices | `200` |
| `POST /api/promo` | Checks a code against a cart | `200` with the discount, `422` with the reason |
| `POST /api/orders` | Validates and prices an order | `201` with a reference and the server's quote, `422` with `fieldErrors` |
| `POST /api/reviews`, `/api/contact`, `/api/subscribe` | Form submissions | `201`, or `422` with `fieldErrors` |

A body that is not a JSON object returns `400`; any other `/api/*` path
returns a JSON `404`. Nothing is stored. To take real orders, create a Stripe
Checkout session in `POST /api/orders` (secret key from Sites secrets) and
write orders to a D1 table; connect the forms to email or D1 the same way.

### Tokens (`src/styles.css`)

| Group | Tokens |
| --- | --- |
| Colour | `berry`, `berry-2`, `rose`, `rose-2`, `candy`, `candy-2`, `candy-soft`, `blush`, `blush-soft`, `coral`, `coral-ink`, `paper`, `card`, `card-2`, `line`, `line-strong`, `ink`, `muted`, `faint`, `on-berry-muted`, `scrim` |
| Type | Local Roboto variable font in `public/font/Roboto/` |
| Radius | `xs` 10, `sm` 14, `md` 20, `lg` 28, `xl` 40 (squircles); buttons and chips are full pills |
| Shadow | `card`, `float`, `drawer`, `food` |
| Motion | `--duration-fast/base/slow`, `--ease-out`, `--ease-spring`; `float`, `spin-slow`, `pop`. All non-essential motion stops under reduced motion. |

The `hov:`, `foc:` and `prs:` variants also respond to a `data-force`
attribute, which is how the style guide pins hover, focus and pressed states
on the real components.

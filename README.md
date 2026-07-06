# NaturaGlow

A static skincare e-commerce site for the **NaturaGlow** brand — clean, minimal, and built with HTML, Tailwind CSS, and vanilla JavaScript.

## Features

- Multi-page layout with hero, product bento grid, philosophy, testimonials, FAQ, and newsletter CTA
- Full shop with 8 products, sort controls, and add-to-cart
- Slide-out cart drawer with live badge, quantity controls, and free-shipping threshold ($50+)
- Dedicated cart and checkout pages with order confirmation
- Product search modal and form handling with toast notifications
- Sage green design system with Syne display typography

## Tech stack

- **HTML5** — static pages, no build step
- **Tailwind CSS** (CDN) — utility-first styling
- **Vanilla JavaScript** — cart logic, UI interactions
- **localStorage** — persistent cart (`naturaglow_cart`)
- **Lucide** — icons

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, marquee, featured products, philosophy, testimonials, FAQ |
| Shop | `shop.html` | All products with add-to-cart and sort |
| Products | `products.html` | Categories and featured collections |
| About | `about.html` | Brand story, values, and team |
| Contact | `contact.html` | Contact form |
| Cart | `cart.html` | Full cart view with quantity and remove controls |
| Checkout | `checkout.html` | Shipping form and order success |

## Getting started

No install or build required. Clone the repo and open any page in a browser:

```bash
git clone git@github.com:fluxaro/beauty.git
cd beauty
```

**Option 1 — open directly**

Open `index.html` in your browser.

**Option 2 — local server (recommended)**

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Project structure

```
beauty/
├── index.html          # Homepage
├── shop.html           # Product listing
├── products.html       # Categories & collections
├── about.html          # About the brand
├── contact.html        # Contact form
├── cart.html           # Cart page
├── checkout.html       # Checkout flow
├── css/
│   └── styles.css      # Theme, cart drawer, animations
├── js/
│   ├── cart.js         # Product catalog & localStorage cart API
│   └── main.js         # UI: drawer, search, FAQ, forms, shop sort
└── images/             # Product and brand photography
```

## Cart & checkout

- Products are defined in `js/cart.js` and stored in `localStorage` under the key `naturaglow_cart`.
- Add items from the shop or homepage; open the cart via the header icon or visit `cart.html`.
- Free shipping applies when the subtotal is $50 or more.
- Completing checkout on `checkout.html` clears the cart and shows an order confirmation.

## License

This project is for demonstration purposes.

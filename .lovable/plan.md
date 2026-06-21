# ScentHub Pakistan — Build Plan

A luxury, mobile-first perfume eCommerce site for used/lightly-used branded perfumes in Pakistan, with a black/white/gold/beige theme.

## Scope (v1)

I'll build a complete, working storefront with mock product data (in-memory + localStorage for cart/wishlist/orders). Firebase/real backend is **out of scope** for v1 — I'll note where to plug in Lovable Cloud later if you want real auth, orders, and admin persistence.

### Pages / Routes
- `/` Home — hero, featured deals, categories, why-us, reviews, AI mood recommender CTA
- `/shop` — grid + filters (brand, price, condition %, gender), search
- `/product/$id` — gallery, notes pyramid, usage %, COD badge, add to cart, WhatsApp order
- `/cart` — qty, remove, totals (PKR)
- `/checkout` — name/phone/address, city select, COD / online (placeholder), order confirmation
- `/wishlist`
- `/recommend` — AI mood-based recommender (rule-based matcher over mock data; no LLM in v1)
- `/admin` — list/add/edit/delete products, manage stock & discounts, view orders (localStorage)
- `/track` — order tracking by order id

### Design system (src/styles.css)
- Palette in oklch: deep black bg, ivory text, antique gold primary, warm beige accent
- Serif display font (Cormorant/Playfair) + clean sans (Inter) via `<link>` in `__root.tsx`
- Custom button variants: `gold`, `outlineGold`, `whatsapp`
- Subtle fade-in / scale-in animations, gold gradient + soft shadow tokens

### State
- Zustand stores for cart, wishlist, products, orders (persisted to localStorage)
- Mock seed: ~16 perfumes across Dior, Chanel, Versace, YSL, Tom Ford, Creed, Armani, Bvlgari

### Pakistan specifics
- PKR ₨ formatting helper
- City dropdown (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, …)
- COD default at checkout; "Online payment" shown as coming soon
- Floating WhatsApp button + per-product "Order on WhatsApp" with prefilled message

### Admin
- Unprotected `/admin` (mock). Note: in v1 anyone with the URL can edit local data — fine for demo. Real auth needs Lovable Cloud.

## Out of scope for v1 (can add on request)
- Real backend / auth / persistent orders (Lovable Cloud)
- Real online payments (Stripe/Paddle not available in PKR — would use JazzCash/Easypaisa redirect link)
- LLM-powered recommender (current uses tag matching; can upgrade to Lovable AI Gateway)
- Image uploads in admin (uses URL field in v1)

## Tech notes
- TanStack Start routes under `src/routes/` (flat dot-notation)
- shadcn components, Tailwind v4 tokens, no hardcoded colors in components
- All product images: a few generated hero/category images + Unsplash URLs for product thumbnails to keep build fast

Confirm and I'll build it.

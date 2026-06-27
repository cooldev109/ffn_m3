# FFN — Full Force Nutrition Storefront

## 1. Project Description
FFN is a premium sports-nutrition brand storefront. The website serves as a brand-led ecommerce experience where visitors explore three product lines (Sportline, Health & Vitality, Beauty), browse products by category or goal, and submit orders via a contact-based checkout (no real payment). The site is multilingual (Portuguese, English, German) and connects to an existing Django/DRF backend.

**Target users:** Fitness enthusiasts, athletes, gym-goers seeking premium sports nutrition supplements.
**Core value:** Discover and order premium sports nutrition products with a brand experience that emphasizes quality, performance, and trust.

## 2. Page Structure
| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Brand-led journey: Hero, Brand Lines, Goals, Why FFN, Trust, Product Finder, Sportline Products, Categories, Packs, Newsletter |
| `/produtos` | Product Listing | All products grid with filters and search |
| `/produtos/:slug` | Product Detail | Single product page with gallery, specs, benefits, add-to-cart |
| `/packs` | Bundles | Special product packs and combo deals |
| `/objetivos` | Shop by Goal | Products organized by fitness goal (muscle, energy, recovery, etc.) |
| `/sobre` | About FFN | Brand story, mission, values |
| `/politicas` | Policies | Shipping, returns, privacy policies |
| `/checkout` | Checkout | Order form: customer details + cart summary |
| `/confirmacao/:orderNumber` | Order Confirmation | Thank you page confirming order submission |
| `/offline` | Offline | Offline page for when the app is unreachable |
| `*` | 404 | Not found page |

## 3. Core Features
- [ ] Multilingual UI (PT, EN, DE) with i18next
- [ ] Dark premium theme derived from product packaging (orange + blue on black)
- [ ] Dynamic product fetching from Django/DRF API — no hardcoded products
- [ ] Product listing with filtering by category and line
- [ ] Product detail page with gallery, benefits, ingredients, how-to-use
- [ ] Cart context (add, remove, quantity, total)
- [ ] Contact-based checkout (no payment — submit order, store contacts customer)
- [ ] Brand line display: Sportline (buyable), Health & Vitality & Beauty (Coming Soon)
- [ ] Product packs / bundles section
- [ ] Shop by goal section
- [ ] Newsletter subscription form
- [ ] Responsive design with mobile menu
- [ ] Offline page support
- [ ] SEO optimization

## 4. Data Model Design
No local database needed — all data comes from Django/DRF backend.

**Frontend state only:**
- `Cart` → stored in React Context (product_id, product_name, quantity, unit_price, main_image)
- `Language` → stored in i18next + localStorage
- `UI preferences` → localStorage

## 5. Backend / Third-party Integration Plan
- **Django/DRF API** (primary): All product data, categories, orders, site content
  - `GET /api/products/` → Product list
  - `GET /api/products/:slug/` → Product detail
  - `GET /api/product-categories/` → Category list
  - `GET /api/product-lines/?brand=1` → Product lines (with `is_public` flag)
  - `GET /api/site-content/` → CMS/localized UI strings
  - `POST /api/orders/` → Create order
- **No Supabase** needed for this project (backend already exists)
- **No Shopify** needed (products managed in Django)
- **No Stripe** needed (no real payment — order request system)
- **API base URL**: Configurable via `VITE_API_URL` env var (default: same-origin `/api`)

## 6. Development Phase Plan

### Phase 1: Foundation + Core Pages
- **Goal**: Set up the project infrastructure, theme, API client, i18n, cart, and build the Home, Product Listing, and Product Detail pages.
- **Deliverables**:
  - Tailwind theme with dark palette (orange primary, blue accent, near-black background)
  - i18n setup (PT, EN, DE) with language switcher
  - API client with types for all endpoints
  - Cart context with add/remove/quantity
  - Navbar + Footer layout
  - Home page with all sections
  - Product listing page (`/produtos`)
  - Product detail page (`/produtos/:slug`)
  - 404 page

### Phase 2: Secondary Pages + Checkout
- **Goal**: Build the remaining static and dynamic pages, plus the full checkout flow.
- **Deliverables**:
  - About page (`/sobre`)
  - Policies page (`/politicas`)
  - Packs page (`/packs`)
  - Shop by Goal page (`/objetivos`)
  - Checkout page (`/checkout`) with form validation
  - Order confirmation page (`/confirmacao/:orderNumber`)
  - Offline page (`/offline`)
  - Newsletter form integration

### Phase 3: Polish + Optimization
- **Goal**: Animations, interactions, responsive polish, SEO, performance.
- **Deliverables**:
  - Page transitions and scroll animations
  - Mobile menu and responsive refinements
  - SEO meta tags and structured data
  - Loading skeletons and error states
  - Accessibility improvements
  - Final build verification

## 7. Color Palette (Derived from Product Images)

The product images show a consistent dark premium aesthetic:
- **Background**: Near-black (#0A0A0A, #111111) — matching product photography
- **Primary (Orange)**: #D65A0F — dominant accent from Sportline products
- **Accent (Blue)**: #1A8CE8 — from the pack/box product line, representing secondary lines
- **Secondary**: Dark charcoal (#1A1A1A, #222222) — card backgrounds
- **Foreground**: Light gray (#F0F0F0, #E8E8E8) — text on dark

StyleSystem tokens will be mapped to these values.
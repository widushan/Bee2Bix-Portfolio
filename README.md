<div align="center">

<br />

<img src="./public/images/bee2bix-logo.png" alt="Bee2Bix — B2B Wholesale & Inventory Ordering Platform" width="300" />

<h3>B2B Wholesale &amp; Inventory Ordering Platform — Marketing Web</h3>

<p>
  <strong>Connecting Wholesale Distributors &amp; Retail Shop Owners in One Smart, Web-Based Platform.</strong><br />
  Built with Next.js 14 App Router (SSR), TypeScript, Tailwind CSS, and complete Technical SEO.
</p>

<p>
  <a href="https://bee2bix.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/Live_Demo-bee2bix.vercel.app-F5B942?style=for-the-badge&logo=vercel&logoColor=142B3B" alt="Live Demo — bee2bix.vercel.app" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js_14-SSR_App_Router-142B3B?style=for-the-badge&logo=nextdotjs&logoColor=F5B942" alt="Next.js 14 SSR" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-142B3B?style=for-the-badge&logo=typescript&logoColor=F5B942" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-142B3B?style=for-the-badge&logo=tailwindcss&logoColor=F5B942" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Lucide-Icons-F5B942?style=for-the-badge&logoColor=142B3B" alt="Lucide Icons" />
  <img src="https://img.shields.io/badge/SEO-JSON--LD_%2B_OG-F5B942?style=for-the-badge&logoColor=142B3B" alt="SEO Ready" />
</p>

<p>
  <a href="https://bee2bix.vercel.app/">🌐 Live Demo</a> •
  <a href="#-about-bee2bix">About</a> •
  <a href="#-5-step-wholesale-workflow">Workflow</a> •
  <a href="#-design-system">Design System</a> •
  <a href="#-marketing-page-sections">Sections</a> •
  <a href="#-ssr--seo-architecture">SEO</a> •
  <a href="#-getting-started">Getting Started</a>
</p>

</div>

---

## 🐝 About Bee2Bix

**Bee2Bix** is a multi-industry **B2B Wholesale & Inventory Ordering Platform** designed to replace chaotic WhatsApp orders, stock mismatches, risky credit notebooks, and unverified deliveries with one disciplined web workflow.

Built as a **mobile-responsive web system** (zero app-download friction for shop owners) with an API-first architecture ready for future native mobile apps, Bee2Bix serves wholesale businesses across:

- 🛒 **Grocery & FMCG Distributors**
- 💊 **Pharmacies & Medical Suppliers**
- 🛠️ **Hardware & Construction Supply**
- ☕ **Beverages, Dairy & Bakery**
- ✨ **Cosmetics & Personal Care**
- ⚙️ **Electronics, Auto & Spare Parts**

---

## 🔄 5-Step Wholesale Workflow

```mermaid
flowchart LR
    A["01. Setup & Credit Limits<br/>(Distributor Portal)"] --> B["02. Browser Ordering<br/>(1-Click Re-order & Credit Guard)"]
    B --> C["03. Accept & Auto Stock<br/>(Printable PDF Invoice)"]
    C --> D["04. Dispatch & OTP/QR<br/>(Verified Handover)"]
    D --> E["05. Bank Slips & Reports<br/>(Auto Credit Ledger & Exports)"]
```

| Portal | Designed For | Core Capabilities |
| :--- | :--- | :--- |
| **Distributor Portal** | Wholesale & Warehouse Teams | Product catalog, wholesale prices & discounts, shop approvals & credit limits, instant sound-alert order queue, auto stock deduction, printable PDF invoices, bank slip approval, and Excel/PDF credit & sales reports. |
| **Shop Owner Portal** | Retail Shops (Mobile Web) | Instant Chrome/Safari access with no app install, 1-Click Re-order, COD or Credit checkout with live Credit Limit display, Out-for-Delivery tracking, SMS OTP / QR receipt confirmation, and bank slip uploads. |

---

## 🎨 Design System

### Palette 01 — Navy & Honey

| Swatch | Token | Hex | Usage |
| :---: | :--- | :---: | :--- |
| ![#142B3B](https://img.shields.io/badge/%20-142B3B?style=flat-square&color=142B3B) | `navy` / `primary` | `#142B3B` | Brand identity, headings, dark sections, primary CTAs |
| ![#F5B942](https://img.shields.io/badge/%20-F5B942?style=flat-square&color=F5B942) | `honey` / `accent` | `#F5B942` | Bee2Bix accent highlights, active badges, icons & CTAs |
| ![#FFFFFF](https://img.shields.io/badge/%20-FFFFFF?style=flat-square&color=FFFFFF) | `white` | `#FFFFFF` | Base canvas & elevated cards |
| ![#EAF0F3](https://img.shields.io/badge/%20-EAF0F3?style=flat-square&color=EAF0F3) | `light-grey` / `surface` | `#EAF0F3` | Soft backgrounds, section bands & subtle borders |

### Typography (`next/font/google` Variable Fonts)

- **Headings:** `Saira` (`font-heading`, variable `100`–`900`) — geometric, modern B2B authority
- **Body:** `Lexend` (`font-sans`, variable `100`–`900`) — clean, high-legibility SaaS reading experience

---

## 🧩 Marketing Page Sections

Every section is architected as a modular, mobile-first responsive component (`320px` mobile → tablet → laptop → ultrawide desktop):

1. **Sticky Navbar** — Bee2Bix branding, smooth anchor navigation, quick mobile CTA & slide-down menu.
2. **4-Slide Auto-Advancing Hero Carousel** — Touch-swipe enabled with custom interactive dashboard mockups & brand-matched warehouse visuals:
   - *Slide 1:* All-in-One Wholesale Ecosystem + Laptop Dashboard + Floating Module Cards
   - *Slide 2:* Real-Time Inventory Control + 4-Node Workflow + Distributor Analytics Dashboard
   - *Slide 3:* Connected Portals + 5-Step Process Strip + Multi-Category Velocity Dashboard
   - *Slide 4:* Multi-Industry Fulfillment + Live Timeline & 96% On-Time Delivery Donut
3. **Dual-Direction Infinite Marquee** — Seamless left-scrolling workflow strip + right-scrolling capabilities bar (pause on hover).
4. **Demo CTA Bar** — High-conversion inline demo strip wired to the interactive **Book a Demo Modal**.
5. **Wholesale Pain Points vs. Bee2Bix** — Side-by-side breakdown of the 4 biggest wholesale bottlenecks solved.
6. **Tailored 2-Portal Experience** — Interactive switcher between **Distributor Portal** and **Shop Owner Mobile Web Portal**.
7. **5-Step End-to-End Workflow** — Visual step cards from onboarding to bank slip settlement & exports.
8. **Multi-Industry Showcase** — High-contrast Navy grid for 6+ wholesale verticals.
9. **Core Features Bento Grid** — Spotlight on Smart Credit Limit Guard, Auto Stock Deduction, Printable PDF Bills, SMS OTP/QR Verification & Reports.
10. **Web-First Advantage** — Dual Desktop + Phone Chrome preview showing zero app-install friction & API-first scalability.
11. **Pricing Plans** — Monthly / Annual (`Save 20%`) toggle with Starter, Growth, and Enterprise tiers in LKR.
12. **FAQ Accordion, Final Conversion Banner & Branded Footer** — Expandable wholesale FAQs, high-impact CTA banner, and responsive footer.

---

## 🚀 SSR & SEO Architecture

- **Server-Side Rendering (SSR):** Next.js 14 App Router (`dynamic = "force-dynamic"`) delivering full crawlable HTML on every request.
- **Metadata API & Viewport:** Canonical URLs, targeted wholesale/inventory keywords, `themeColor: "#142B3B"`, and full OpenGraph + Twitter Large Image cards.
- **Dynamic OpenGraph Card (`/opengraph-image`):** Edge-rendered `1200×630` Navy & Honey social share card via `next/og`.
- **Schema.org JSON-LD Structured Data:** Embedded `Organization`, `WebSite`, `SoftwareApplication` (with LKR pricing offers), and `FAQPage` schemas for Google Rich Snippets.
- **Crawlability & Brand Icons:** Auto-generated `/robots.txt`, `/sitemap.xml`, branded `site.webmanifest`, and complete multi-device favicon set (`ico`, `svg`, `96×96`, `180×180`, `192×192`, `512×512`).

---

## 📁 Project Structure

```text
Marketing-Web/
├── public/
│   ├── images/
│   │   ├── bee2bix-logo.png
│   │   ├── warehouse-stock.jpg
│   │   ├── warehouse-team.jpg
│   │   └── operations-tablet.jpg
│   ├── favicon.ico / favicon.svg / favicon-96x96.png
│   ├── apple-touch-icon.png
│   ├── web-app-manifest-192x192.png / 512x512.png
│   └── site.webmanifest
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/          # Navbar.tsx, Footer.tsx
│   │   ├── providers/       # DemoModalProvider.tsx
│   │   ├── seo/             # StructuredData.tsx
│   │   ├── ui/              # DemoModal.tsx
│   │   └── sections/        # Modular marketing sections + hero/ (4 slides)
│   └── lib/
│       ├── seo.ts           # Central SEO & site URL config
│       └── utils.ts         # cn() Tailwind class helper
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** `20+`
- **npm** `10+`

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/widushan/Bee2Bix-Portfolio.git
cd Bee2Bix-Portfolio

# 2. Install dependencies
npm install

# 3. Start the SSR development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables (Optional for Production SEO)

Create a `.env.local` file to set your live domain for canonical URLs, `sitemap.xml`, `robots.txt`, and OpenGraph links:

```env
NEXT_PUBLIC_SITE_URL=https://bee2bix.vercel.app
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs Next.js SSR dev server on `http://localhost:3000` |
| `npm run typecheck` | Runs strict TypeScript check (`tsc --noEmit`) |
| `npm run build` | Creates an optimized Next.js production SSR build |
| `npm run start` | Starts the production Next.js server |

---

<div align="center">

Developed by **[PASINDU K.W](https://pasindu-widushan.vercel.app/)**

<sub>© 2026 Bee2Bix. All rights reserved.</sub>

</div>

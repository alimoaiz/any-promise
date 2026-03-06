# File Index & Navigation Guide

Quick reference guide to all files and their purposes.

## 📚 Documentation (Start Here!)

| File | Purpose |
|------|---------|
| **PROJECT_SUMMARY.md** | Complete overview of what's built (START HERE) |
| **QUICKSTART.md** | 5-minute setup guide |
| **README.md** | Full technical documentation |
| **DEPLOYMENT.md** | How to deploy to production |
| **PAYMENT_SETUP.md** | Payment integration guide |
| **FILE_INDEX.md** | This file - navigation guide |

## ⚙️ Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and scripts |
| `.env.example` | Template for environment variables |
| `.env.local` | Local development secrets (DO NOT COMMIT) |
| `tsconfig.json` | TypeScript configuration |
| `next.config.js` | Next.js build configuration |
| `tailwind.config.js` | Tailwind CSS customization |
| `postcss.config.js` | PostCSS configuration |
| `.prettierrc` | Code formatting rules |
| `.gitignore` | Files to exclude from Git |
| `middleware.ts` | Authentication middleware |

## 🗄️ Database & ORM

| File | Purpose |
|------|---------|
| `prisma/schema.prisma` | Database schema (models and relations) |
| `prisma/dev.db` | SQLite database (local development only) |
| `lib/prisma.ts` | Prisma client singleton |

## 🎨 Styling

| File | Purpose |
|------|---------|
| `app/globals.css` | Global styles, typography, animations, CSS variables |
| `tailwind.config.js` | Tailwind theme customization (colors, fonts, spacing) |

## 📄 Public Pages (User-Facing)

| File | Purpose | URL |
|------|---------|-----|
| `app/page.tsx` | Home page | `/` |
| `app/books/page.tsx` | Books library | `/books` |
| `app/books/[slug]/page.tsx` | Individual book details | `/books/the-echo-of-eternity` |
| `app/shop/page.tsx` | Shop/product page | `/shop` |
| `app/checkout/page.tsx` | Checkout form | `/checkout` |
| `app/about/page.tsx` | Author bio | `/about` |
| `app/contact/page.tsx` | Contact form | `/contact` |

## 👨‍💼 Admin Pages (Protected)

| File | Purpose | URL |
|------|---------|-----|
| `app/admin/login/page.tsx` | Admin login page | `/admin/login` |
| `app/admin/layout.tsx` | Admin layout (sidebar, header) | N/A |
| `app/admin/dashboard/page.tsx` | Dashboard overview | `/admin/dashboard` |
| `app/admin/books/page.tsx` | Books management CRUD | `/admin/books` |
| `app/admin/books/[id]/page.tsx` | Edit single book | `/admin/books/[id]` |
| `app/admin/orders/page.tsx` | Orders list | `/admin/orders` |
| `app/admin/orders/[id]/page.tsx` | Order details | `/admin/orders/[id]` |
| `app/admin/leads/page.tsx` | CRM leads list | `/admin/leads` |
| `app/admin/leads/[id]/page.tsx` | Lead details with notes | `/admin/leads/[id]` |
| `app/admin/categories/page.tsx` | Categories management | `/admin/categories` |
| `app/admin/settings/page.tsx` | Site settings | `/admin/settings` |

## 🔌 API Routes

### Public APIs (No Authentication)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/books/[slug]` | GET | Get book details |
| `/api/leads` | POST | Create CRM lead from contact form |
| `/api/orders` | POST | Create order from checkout |
| `/api/orders` | GET | Get all orders (for admin) |
| `/api/newsletter` | POST | Subscribe to newsletter |

### Admin APIs (Protected - Requires Auth)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/admin/auth/login` | POST | Admin login |
| `/api/admin/auth/login` | DELETE | Admin logout |
| `/api/admin/books` | GET | List all books |
| `/api/admin/books` | POST | Create new book |
| `/api/admin/books/[id]` | GET | Get single book |
| `/api/admin/books/[id]` | PUT | Update book |
| `/api/admin/books/[id]` | DELETE | Delete book |
| `/api/admin/orders` | GET | List all orders |
| `/api/admin/orders/[id]` | GET | Get order details |
| `/api/admin/orders/[id]` | PUT | Update order status |
| `/api/admin/leads` | GET | List all leads |
| `/api/admin/leads` | POST | Create lead via API |
| `/api/admin/leads/[id]` | GET | Get lead details |
| `/api/admin/leads/[id]` | PUT | Update lead stage |
| `/api/admin/leads/[id]` | POST | Add note to lead |

## 🧩 React Components

**Location**: `app/components/`

| Component | Purpose | Used In |
|-----------|---------|---------|
| `Header.tsx` | Navigation header with logo and menu | All pages |
| `Footer.tsx` | Footer with links and newsletter | All pages |

**Location**: `app/admin/components/` (TBD)

Would contain reusable admin components like tables, forms, modals (not yet created).

## 🛠️ Utility & Service Files

| File | Purpose | Key Functions |
|------|---------|----------------|
| `lib/utils.ts` | Utility functions | `hashPassword()`, `generateToken()`, `generateOrderNumber()`, `formatCurrency()`, `slugify()`, `isValidEmail()`, etc. |
| `lib/prisma.ts` | Database client | Singleton Prisma instance for all endpoints |
| `lib/payment.ts` | Payment processing abstraction | `createPaymentIntent()`, `confirmPayment()`, `refundPayment()` |
| `lib/geolocation.ts` | IP-based location capture | `getLocationFromIP()`, `enrichLeadWithLocation()` |
| `middleware.ts` | Route protection | Protects `/admin/*` and `/api/admin/*` routes |

## 📜 Scripts & Build

| File | Purpose |
|------|---------|
| `scripts/seed.js` | Populate database with demo data |
| `.next/` | Next.js build output (generated) |
| `node_modules/` | Dependencies (generated) |

## 🗂️ Folder Structure Reference

```
c:\xampp\htdocs\gabireal/
├── app/
│   ├── components/               # React components
│   ├── (public)/                 # Public pages grouping
│   ├── admin/                    # Admin dashboard pages
│   ├── api/                      # Next.js API routes
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── lib/                          # Utilities and services
├── prisma/                       # Database
├── scripts/                      # Build/seed scripts
├── public/                       # Static assets
├── types/                        # TypeScript types (optional)
├── middleware.ts                 # Auth middleware
├── package.json                  # Dependencies
├── tsconfig.json                 # TS config
├── next.config.js                # Next config
├── tailwind.config.js            # Tailwind config
└── [various config files]
```

## 🔍 Where to Make Changes

### Change Site Colors
- `app/globals.css` (CSS variables)
- `tailwind.config.js` (color palette)

### Change Typography
- `app/globals.css` (font imports)
- `app/layout.tsx` (font family CSS)

### Add New Public Page
1. Create `app/new-page-name/page.tsx`
2. Add import to `app/components/Header.tsx` navigation
3. Style with Tailwind

### Add Admin Feature
1. Create `app/admin/feature-name/page.tsx`
2. Add route to sidebar in `app/admin/layout.tsx`
3. Create API route in `app/api/admin/feature-name/route.ts`

### Add Database Model
1. Add to `prisma/schema.prisma`
2. Run: `npm run prisma:migrate` 
3. Create API routes to access data

## 📖 Reading Order for Setup

1. **PROJECT_SUMMARY.md** - Overview
2. **QUICKSTART.md** - Get it running
3. **README.md** - Deep dive into features
4. **Check these files**:
   - `app/page.tsx` - Home page code
   - `app/admin/dashboard/page.tsx` - Admin example
   - `lib/payment.ts` - Payment placeholder
   - `prisma/schema.prisma` - Database models
5. **DEPLOYMENT.md** - Ready to go live?
6. **PAYMENT_SETUP.md** - Integrate payments

## 🚀 Quick File Lookup

**"How do I...?"**

| Question | Look Here |
|----------|-----------|
| ...change colors? | `tailwind.config.js` + `app/globals.css` |
| ...add a book? | Admin dashboard or seed.js |
| ...create an order? | `app/api/orders/route.ts` + `app/checkout/page.tsx` |
| ...manage leads? | `app/admin/leads/page.tsx` + `app/api/admin/leads/route.ts` |
| ...add authentication? | `middleware.ts` + `lib/utils.ts` |
| ...add a payment provider? | `lib/payment.ts` |
| ...deploy? | `DEPLOYMENT.md` |
| ...add a new page? | Create `app/new-page/page.tsx` |
| ...understand the database? | `prisma/schema.prisma` |

## 📱 File Size Reference

```
Core files by priority:
- package.json          (small - dependencies list)
- prisma/schema.prisma  (small - data models)  
- app/page.tsx          (medium - home page logic)
- app/global.css        (medium - styling)
- lib/payment.ts        (medium - payment integration)
- app/admin/*           (large - admin dashboard)
- middleware.ts         (small - auth logic)
```

## 🎯 File Ownership

| Component | Key Files | Customize For |
|-----------|-----------|----------------|
| **Frontend** | app/page.tsx, app/components/Header.tsx, app/globals.css | Site look & feel |
| **Backend** | app/api/*, lib/*.ts, prisma/schema.prisma | Business logic |
| **Admin** | app/admin/*, app/api/admin/* | CRM features |
| **Database** | prisma/schema.prisma, prisma/dev.db | Data structure |
| **Payments** | lib/payment.ts, app/api/orders/route.ts | Payment providers |
| **Auth** | middleware.ts, lib/utils.ts | Security |

## 🔗 Important Relationships

```
app/page.tsx (home)
    ↓ imports
app/components/Header.tsx (navigation)
app/components/Footer.tsx (footer)

app/books/[slug]/page.tsx (book detail)
    ↓ fetches from
app/api/books/[slug]/route.ts
    ↓ queries
prisma/schema.prisma (Book model)

app/admin/books/page.tsx (admin)
    ↓ uses auth
middleware.ts
    ↓ validates token
lib/utils.ts (verifyToken)

app/checkout/page.tsx (checkout)
    ↓ calls
app/api/orders/route.ts
    ↓ creates order + lead
    ↓ calls
lib/payment.ts (processPayment)
```

## ✅ Next Steps

1. Read **PROJECT_SUMMARY.md** for overview
2. Follow **QUICKSTART.md** to get running
3. Explore the `/admin/dashboard` to see it in action
4. Reference this file when looking for specific code
5. Use **README.md** for detailed documentation

---

**Pro Tip**: Use VS Code's file search (Ctrl+P or Cmd+P) to quickly navigate to any file!

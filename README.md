# Author Book Website + CRM

A premium, modern author book website with integrated CRM, payment processing, and admin dashboard.

## Features

### Public Website
- **Home Page**: Hero section, featured books, latest releases, testimonials, author intro
- **Books Library**: Browse and filter books by category
- **Book Details**: Full book information, reviews, purchase options
- **Shop**: Complete book catalog with cart and checkout
- **About**: Author bio and achievements
- **Contact**: Contact form with lead capture
- **Newsletter**: Email subscription

### Admin Dashboard
- **Books Management**: Create, edit, delete books with pricing, stock, featured status
- **Orders Management**: View orders, update status, track payments
- **CRM Leads**: Manage leads with staging and notes, export capability
- **Dashboard Overview**: Key metrics and recent activity
- **Admin Auth**: Secure login with role-based access (Admin/Staff)

### CRM & Order Processing
- Automatic lead creation from contact forms and orders
- IP-based location capture with geolocation service
- Lead stages: New → Contacted → Qualified → Won/Lost
- Order tracking with payment status (Pending/Paid/Failed)
- Lead notes timeline for follow-ups
- CSV export for leads and orders

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL (or SQLite for local dev)
- **ORM**: Prisma
- **Authentication**: JWT-based admin auth
- **State**: Zustand (optional)

## Installation

### 1. Prerequisites
- Node.js 18+ and npm/yarn
- PostgreSQL 12+ (or use SQLite for local development)
- Git

### 2. Clone & Setup

```bash
cd c:\xampp\htdocs\gabireal

npm install
# or
yarn install
```

### 3. Environment Variables

Copy `.env.example` to `.env.local` (already provided):

```bash
cp .env.example .env.local
```

For **local development with SQLite** (recommended starting point):
```env
DATABASE_URL="file:./prisma/dev.db"
```

For **PostgreSQL**:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/author_book_db"
```

### 4. Database Setup

```bash
# Generate Prisma client
npm run prisma:generate

# Create database and run migrations
npm run prisma:migrate

# Seed with demo data
npm run seed
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Login Credentials

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`

**Staff:**
- Email: `staff@example.com`
- Password: `staff123`

## Project Structure

```
app/
  components/           # Reusable React components
    Header.tsx
    Footer.tsx
  api/
    admin/             # Admin API routes (protected)
      auth/
        login/route.ts
      books/
        [id]/route.ts
        route.ts
      orders/route.ts
      leads/route.ts
    books/
      [slug]/route.ts
    leads/route.ts
    orders/route.ts
    newsletter/route.ts
  admin/               # Admin dashboard pages
    login/page.tsx
    dashboard/page.tsx
    books/page.tsx
    orders/page.tsx
    leads/page.tsx
    layout.tsx
  (public)/
    books/
      [slug]/page.tsx
      page.tsx
    shop/page.tsx
    about/page.tsx
    contact/page.tsx
    checkout/page.tsx
  layout.tsx
  page.tsx             # Home page
  globals.css
lib/
  prisma.ts           # Prisma client
  utils.ts            # Utility functions
  payment.ts          # Payment service abstraction
  geolocation.ts      # Location capture
middleware.ts         # Auth middleware
prisma/
  schema.prisma       # Database schema
scripts/
  seed.js             # Demo data seeder
public/               # Static assets
types/                # TypeScript types
```

## Key Features Explained

### 1. Payment Integration

The payment system uses a pluggable abstraction in `lib/payment.ts`. Currently set to "mock" mode for testing:

```ts
// Create payment intent
const intent = await paymentService.createPaymentIntent(100, 'USD')

// Confirm payment
const confirmation = await paymentService.confirmPayment(intent.id)
```

**To integrate real payments:**
1. Update `STRIPE_SECRET_KEY` in `.env.local`
2. Modify `lib/payment.ts` to implement actual Stripe/PayPal logic
3. See instructions below under "Payment API Setup"

### 2. CRM Lead Capture

Leads are automatically created from:
- **Contact Form** (Contact Page) → `source: CONTACT_FORM`
- **Order Checkout** → `source: ORDER`
- **Newsletter Signup** → `source: NEWSLETTER`

Each lead captures:
- Full contact information
- IP address & approximate location (via geolocation API)
- Source and creation timestamp
- Current stage (New/Contacted/Qualified/Won/Lost)
- Associated order (if applicable)
- Notes timeline for staff interactions

### 3. Admin Authentication

- Protected routes via middleware (`middleware.ts`)
- JWT token stored in HTTP-only cookies
- Role-based access (Admin can do everything, Staff has read-only views)
- Auto-logout after 7 days of inactivity

### 4. Database Schema

Key models:
- **User**: Admin/staff accounts
- **Book**: Literature with pricing, stock, categories
- **Order**: Customer orders with items, shipping, payment status
- **OrderItem**: Individual book purchases within orders
- **Lead**: CRM leads with source, stage, and notes
- **LeadNote**: Timeline of admin interactions
- **Settings**: Site-wide configuration

## Setup Payment Processing

### Option A: Stripe (Recommended)

1. Sign up at [stripe.com](https://stripe.com)
2. Get your Secret and Publishable keys from the dashboard
3. Update `.env.local`:
   ```
   STRIPE_SECRET_KEY="sk_test_your_key_here"
   STRIPE_PUBLISHABLE_KEY="pk_test_your_key_here"
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_key_here"
   ```
4. Uncomment Stripe integration in `lib/payment.ts`
5. Install Stripe client library: `npm install @stripe/stripe-js`

### Option B: PayPal

1. Sign up at [paypal.com](https://paypal.com)
2. Get Client ID and Secret
3. Update `.env.local`:
   ```
   PAYPAL_MODE="sandbox"
   PAYPAL_CLIENT_ID="your_client_id"
   PAYPAL_CLIENT_SECRET="your_secret"
   ```
4. Implement PayPal integration in `lib/payment.ts`

### Option C: Local Testing (Current Setup)

The default mock payment provider is enabled for testing without real payment processing. Orders are marked as "PENDING" or "PAID" based on mock responses.

## Setup Geolocation

To capture user location by IP address:

1. Choose a provider:
   - **MaxMind GeoIP2** (recommended) - [maxmind.com](https://www.maxmind.com)
   - **ip2location** - [ip2location.com](https://www.ip2location.com)
   - **ipstack** - [ipstack.com](https://ipstack.com)

2. Get an API key and update `.env.local`:
   ```
   GEOLOCATION_API_KEY="your_api_key_here"
   ```

3. Update `lib/geolocation.ts` with provider-specific logic

4. Test by submitting a contact form - location should auto-fill

## Deployment

### Vercel (Recommended for Next.js)

1. Push to GitHub
2. Import at [vercel.com](https://vercel.com)
3. Set environment variables
4. Deploy

```bash
# One-time setup
npm install -g vercel
vercel env add DATABASE_URL
vercel env add STRIPE_SECRET_KEY
# ... add other vars
vercel
```

### Docker

Coming soon. For now, use traditional Node.js hosting:

```bash
npm run build
npm start
```

### Self-Hosted (Digital Ocean, AWS, etc.)

1. Install Node.js and PostgreSQL on server
2. Clone repository
3. Set environment variables
4. Run migrations: `npx prisma migrate deploy`
5. Start: `npm start`

## Database Migrations

Create a new migration after schema changes:

```bash
npm run prisma:migrate -- --name add_new_field
```

View database in Prisma Studio:

```bash
npm run prisma:studio
```

## Customization

### Change Site Colors

Edit `tailwind.config.js` and `app/globals.css`:

```css
--color-accent: 201 169 97;        /* Gold */
--color-accent-alt: 184 153 154;   /* Rose */
--color-text-primary: 42 42 42;    /* Charcoal */
```

Or use Tailwind utilities: `text-gold`, `text-rose`, `bg-cream`

### Change Fonts

In `app/layout.tsx` (already using Playfair Display + Inter):

```tsx
// Add to <head> or change Google Fonts import
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@700&display=swap" rel="stylesheet" />
```

### Add Book Cover Images

1. Upload covers via admin panel (placeholder for now)
2. Store in `public/covers/` or use external CDN
3. Update image URLs in database

### Newsletter Integration

1. Sign up at Mailchimp or ConvertKit
2. Get API key and List ID
3. Update `.env.local`:
   ```
   MAILCHIMP_API_KEY="your_key"
   MAILCHIMP_LIST_ID="your_list_id"
   ```
4. Implement in `app/api/newsletter/route.ts`

## Troubleshooting

### "Prisma Client not generated"

```bash
npm run prisma:generate
```

### "Database connection failed"

Check `DATABASE_URL` in `.env.local` and ensure PostgreSQL is running.

### "Admin login not working"

1. Check credentials in seed data (admin@example.com / admin123)
2. Verify database has `users` table: `npm run prisma:studio`
3. Reseed: `npm run seed`

### "Payment processing not working"

- Check `STRIPE_SECRET_KEY` is valid (starts with `sk_test_`)
- Verify payment module in `lib/payment.ts`
- Check browser console for errors

## API Reference

### Public APIs

`GET /api/books/:slug` - Get single book details
`POST /api/leads` - Create CRM lead
`POST /api/orders` - Create order
`POST /api/newsletter` - Subscribe to newsletter

### Admin APIs (Protected)

`GET /api/admin/books` - List all books
`POST /api/admin/books` - Create book
`PUT /api/admin/books/:id` - Update book
`DELETE /api/admin/books/:id` - Delete book

`GET /api/admin/orders` - List orders
`PUT /api/admin/orders/:id` - Update order status

`GET /api/admin/leads` - List leads
`PUT /api/admin/leads/:id` - Update lead stage
`POST /api/admin/leads/:id` - Add note to lead

`POST /api/admin/auth/login` - Admin login
`DELETE /api/admin/auth/login` - Admin logout

## Performance Optimization

- Images: Use Next.js `<Image>` component (future enhancement)
- Database: Add indexes on frequently queried fields
- Caching: Implement Redis for sessions (optional)
- CDN: Use Cloudflare for static assets

## Security Checklist

- ✅ Admin routes protected by middleware
- ✅ Passwords hashed with SHA-256 (upgrade to bcrypt in production)
- ✅ JWT tokens in HTTP-only cookies
- ✅ Input validation on forms
- ✅ CORS configured for API
- ⚠️ TODO: Rate limiting on contact/order forms
- ⚠️ TODO: CSRF protection
- ⚠️ TODO: SQL injection prevention (use Prisma parameterized queries)

## Support & Next Steps

1. **Customize Book Catalog**: Add your actual book data via admin dashboard
2. **Upload Covers**: Add book cover images
3. **Configure Email**: Set up transactional emails for orders
4. **Setup Payment**: Integrate real payment gateway
5. **Add Analytics**: Google Analytics or Plausible
6. **SSL Certificate**: Get HTTPS for production

## License

This project is provided as-is for the author brand website use case. Commercial use requires explicit permission.

---

**Need help?** Check the code comments throughout the project for implementation notes and TODO items.

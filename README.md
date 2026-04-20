# Kashmir Royal Traders

A complete full-stack e-commerce website for authentic Kashmiri handicrafts, built with Next.js 14, Supabase, and Tailwind CSS.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS
- **Backend**: Supabase (Database + Storage + Auth)
- **Deployment**: Vercel

---

## Setup Instructions

### Step 1: Clone / Download

```bash
cd Desktop
# The project is already in kashmir-royal-traders folder
cd kashmir-royal-traders
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click **New Project**
3. Choose your organization
4. Enter project name: `kashmir-royal-traders`
5. Set a strong database password (save it!)
6. Select region closest to you
7. Click **Create new project** and wait ~2 minutes

### Step 4: Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `supabase/schema.sql`
4. Paste it into the SQL editor
5. Click **Run** (or Ctrl+Enter)
6. You should see "Success. No rows returned" messages

### Step 5: Create Storage Buckets

In Supabase dashboard:

1. Go to **Storage** in the left sidebar
2. Click **New bucket** and create these 3 buckets:
   - Name: `products` → Check **Public bucket** → Save
   - Name: `hero-slides` → Check **Public bucket** → Save
   - Name: `gallery` → Check **Public bucket** → Save

### Step 6: Configure Environment Variables

1. In Supabase dashboard, go to **Project Settings** → **API**
2. Copy the values and fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> ⚠️ **Security**: Never commit `.env.local` to Git. The `service_role_key` has full database access.

### Step 7: Run the Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) 🎉

### Step 8: Create Your Admin Account

1. Go to [http://localhost:3000/register](http://localhost:3000/register)
2. Create your account with your email
3. Check your email for the confirmation link and click it
4. Come back and sign in at [http://localhost:3000/login](http://localhost:3000/login)

### Step 9: Seed Sample Data & Set Admin Role

1. Open `scripts/seed.js`
2. Change `ADMIN_EMAIL` to your email address (line near the bottom)
3. Run the seed script:

```bash
node scripts/seed.js
```

This will:
- Insert 12 sample products across all 4 categories
- Insert 3 hero slides
- Insert 8 gallery images
- Insert 2 testimonials
- Set your account as admin

### Step 10: Access Admin Panel

Go to [http://localhost:3000/admin](http://localhost:3000/admin)

You'll have access to:
- **Dashboard** — sales stats and recent orders
- **Products** — add, edit, delete products with image uploads
- **Orders** — view and manage all orders
- **Hero Slides** — manage homepage slider
- **Gallery** — manage gallery section images
- **Testimonials** — manage customer reviews
- **Settings** — update site info, social links

---

## Deploying to Vercel

### Step 11: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Kashmir Royal Traders"
```

Create a new repository on GitHub, then:

```bash
git remote add origin https://github.com/your-username/kashmir-royal-traders.git
git push -u origin main
```

### Step 12: Connect to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click **New Project**
4. Import your `kashmir-royal-traders` repository
5. Vercel auto-detects Next.js — click **Deploy**

### Step 13: Add Environment Variables to Vercel

In your Vercel project:
1. Go to **Settings** → **Environment Variables**
2. Add all 4 variables from your `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` → set to your Vercel URL (e.g., `https://kashmir-royal-traders.vercel.app`)
3. Click **Save** and **Redeploy**

---

## Features

### Customer Features
- Browse products by category (Furniture, Carpets, Paper Mache, Decor)
- Search and filter products by price range
- Product detail pages with image gallery
- Shopping cart (localStorage-based)
- Secure checkout with form validation
- Cash on Delivery payment (Razorpay ready to enable)
- Order confirmation page
- Order history for logged-in users
- User authentication (register/login)
- Wishlist functionality

### Admin Features
- Dashboard with sales statistics
- Full product management (CRUD with image uploads to Supabase Storage)
- Order management with status updates
- Hero slider management
- Gallery management
- Testimonial management
- Site settings management

---

## Folder Structure

```
kashmir-royal-traders/
├── app/               # Next.js App Router pages
│   ├── admin/         # Admin panel pages
│   ├── api/           # API route handlers
│   └── ...            # Customer-facing pages
├── components/        # Reusable React components
│   ├── admin/         # Admin-specific components
│   ├── home/          # Homepage section components
│   ├── layout/        # Navbar and Footer
│   ├── shop/          # Shop and product components
│   └── ui/            # Toast, LoadingSpinner
├── lib/               # Supabase clients and helpers
├── scripts/           # Seed script
└── supabase/          # Database schema
```

---

## License

MIT — Free to use for personal and commercial projects.

[README.md](https://github.com/user-attachments/files/28435103/README.md)
# NoMore360 — Weight No More Client Portal

A GitHub-ready Next.js starter for a Weight No More Solutions client portal serving men and women 40+ who want nutrition, weight-loss, habit, GLP-1-friendly education, and long-term lifestyle support.

This project includes:

- Next.js app router codebase
- Tailwind brand system
- Supabase auth/database schema
- Stripe Checkout routes
- Stripe webhook route
- AI Coach “Nora” backend routes
- Lifestyle Score generator
- Weekly Check-In summary route
- Public landing page
- Pricing and upgrade flow
- Client dashboard
- AI coach screen
- Resource library
- Admin console starter
- Netlify deployment config
- Seed data

## Important launch note

This is a strong deployable starter, not a fully audited medical software product. Before using with real patients or protected health information, review HIPAA, privacy, security, clinical, and legal requirements with qualified counsel and your compliance team.

## Tech Stack

- Next.js 15
- React 19
- Tailwind CSS
- Supabase Auth, Database, Storage-ready structure
- Stripe Checkout and webhooks
- OpenAI-compatible AI routes
- Recharts-ready dependency
- Netlify configuration

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Environment Variables

Add these to `.env.local` locally and to Netlify environment variables in production.

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PREMIUM_PRICE_ID=
STRIPE_STARTER_PRICE_ID=
STRIPE_CORE_PRICE_ID=
STRIPE_VIP_PRICE_ID=
OPENAI_API_KEY=
```

## Supabase Setup

1. Create a new Supabase project.
2. Open SQL Editor.
3. Run:

```bash
supabase/migrations/001_schema.sql
```

4. Then run:

```bash
supabase/seed.sql
```

5. Copy your Supabase project URL and anon key into `.env.local` and Netlify.
6. Copy your service role key into `.env.local` and Netlify. Never expose it publicly.

## Stripe Setup

Create Stripe products/prices:

1. NoMore360 Premium — recurring monthly — `$49/month`
2. Starter Coaching — one-time — `$399`
3. Core Coaching — one-time — `$597`
4. VIP Transformation — one-time — `$997`

Copy each Stripe price ID into the matching environment variable:

```bash
STRIPE_PREMIUM_PRICE_ID=
STRIPE_STARTER_PRICE_ID=
STRIPE_CORE_PRICE_ID=
STRIPE_VIP_PRICE_ID=
```

## Stripe Webhook

Local testing with Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Production webhook URL:

```bash
https://YOUR-NETLIFY-DOMAIN.netlify.app/api/stripe/webhook
```

Listen for:

- checkout.session.completed
- customer.subscription.updated
- customer.subscription.deleted

Copy webhook signing secret into:

```bash
STRIPE_WEBHOOK_SECRET=
```

## OpenAI / Nora AI Coach

Add:

```bash
OPENAI_API_KEY=
```

If no API key is present, the app falls back to safe placeholder responses so the UI still works.

## Netlify Deployment

1. Push project to GitHub.
2. In Netlify, choose **Add new site > Import an existing project**.
3. Select GitHub repository.
4. Build command:

```bash
npm run build
```

5. Publish directory:

```bash
.next
```

6. Add all environment variables in Netlify dashboard.
7. Install or allow the Netlify Next.js plugin.
8. Deploy.

## GitHub Setup

```bash
git init
git add .
git commit -m "Initial NoMore360 app"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## Admin Access

This starter includes an `/admin` page. To create your first admin:

1. Sign up in the app.
2. In Supabase SQL Editor, run:

```sql
update profiles set role = 'admin', plan_status = 'coaching' where email = 'YOUR_EMAIL@example.com';
```

For production, add route-level admin checks before launch.

## Main Routes

Public:

- `/`
- `/pricing`
- `/assessment`
- `/signup`
- `/login`
- `/success`
- `/cancel`
- `/privacy`
- `/terms`
- `/disclaimer`

Client:

- `/dashboard`
- `/dashboard/ai-coach`
- `/dashboard/checkin`
- `/dashboard/resources`

Admin:

- `/admin`

API:

- `/api/ai/nora`
- `/api/ai/lifestyle-score`
- `/api/ai/checkin-summary`
- `/api/stripe/checkout`
- `/api/stripe/webhook`

## Recommended Next Improvements

- Add middleware route protection
- Add full admin CRUD screens
- Add storage bucket upload for progress photos and PDFs
- Add Stripe customer portal route
- Add email notifications using Resend
- Add SMS reminders using Twilio
- Add role-based RLS policies for admin users
- Add form validation with Zod on all inputs
- Add test suite
- Add HIPAA-grade audit logging if handling PHI

## Medical Disclaimer

Weight No More Solutions provides health, wellness, nutrition, coaching, and medically guided weight-management support. Information in this app is for educational and program support purposes only and is not a substitute for emergency medical care, diagnosis, or individualized medical advice. If you are experiencing a medical emergency, call 911 or seek emergency care immediately.

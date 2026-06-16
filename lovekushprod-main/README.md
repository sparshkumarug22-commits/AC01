# Lovekush Productions — Portfolio Website

A full-stack cinematic portfolio SaaS website for a video editing studio, built with Next.js 15, Firebase, Stripe, and Framer Motion.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion + Lenis |
| Auth | Firebase Authentication |
| Database | Firestore |
| Storage | Firebase Storage |
| Payments | Stripe |
| Deployment | Vercel |

---

## Folder Structure

```
src/
├── app/
│   ├── page.tsx                    # Home
│   ├── about/page.tsx
│   ├── portfolio/page.tsx
│   ├── services/page.tsx
│   ├── pricing/page.tsx
│   ├── contact/page.tsx
│   ├── auth/
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── forgot-password/page.tsx
│   ├── dashboard/
│   │   ├── page.tsx
│   │   ├── profile/page.tsx
│   │   └── billing/page.tsx
│   ├── admin/
│   │   ├── page.tsx
│   │   ├── projects/page.tsx
│   │   └── users/page.tsx
│   └── api/
│       └── stripe/
│           ├── checkout/route.ts
│           ├── portal/route.ts
│           └── webhook/route.ts
├── components/
│   ├── layout/
│   │   ├── navbar.tsx
│   │   └── footer.tsx
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── stats.tsx
│   │   ├── work.tsx
│   │   ├── services.tsx
│   │   ├── testimonials.tsx
│   │   ├── pricing.tsx
│   │   └── cta.tsx
│   ├── animations/
│   │   └── smooth-scroll.tsx
│   └── ui/
│       ├── custom-cursor.tsx
│       └── magnetic.tsx
├── lib/
│   ├── firebase.ts
│   ├── auth-context.tsx
│   ├── stripe.ts
│   └── utils.ts
├── hooks/
│   └── use-scroll-reveal.ts
├── types/
│   └── index.ts
└── styles/
    └── globals.css
```

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication** → Email/Password + Google
4. Enable **Firestore Database** (production mode)
5. Enable **Storage**
6. Copy config to `.env.local`

**Firestore Collections to create:**
- `users`
- `projects`
- `testimonials`
- `pricingPlans`
- `contactLeads`
- `subscriptions`

**Firestore Security Rules:**
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
      allow read: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    match /projects/{id} {
      allow read: if true;
      allow write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    match /contactLeads/{id} {
      allow create: if true;
      allow read, write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    match /subscriptions/{id} {
      allow read: if request.auth.uid == resource.data.userId;
      allow write: if false; // only via webhook
    }
  }
}
```

### 3. Stripe Setup

1. Create a [Stripe account](https://stripe.com)
2. Create products/prices in the dashboard:
   - Starter: one-time $799
   - Pro: one-time $2,499
3. Copy price IDs to `.env.local`
4. Set up webhook endpoint: `https://yourdomain.com/api/stripe/webhook`
   - Events: `checkout.session.completed`, `customer.subscription.deleted`

### 4. Environment Variables

Copy `.env.local.example` to `.env.local` and fill in all values:

```bash
cp .env.local.example .env.local
```

### 5. Run locally

```bash
npm run dev
```

---

## Setting Admin Access

To make yourself an admin, go to Firestore → `users` collection → find your user doc → set `role: "admin"`.

---

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
# Settings → Environment Variables → add all from .env.local
```

**Stripe Webhook for Production:**
After deploying, add your production URL as a Stripe webhook endpoint:
`https://yourdomain.vercel.app/api/stripe/webhook`

Copy the webhook signing secret to your Vercel environment variables as `STRIPE_WEBHOOK_SECRET`.

---

## Adding Real Projects

1. Log in as admin
2. Go to `/admin/projects`
3. Click "Add Project" and upload thumbnail + fill details
4. Or directly add documents to the `projects` Firestore collection

---

## Customization

- **Colors:** `tailwind.config.ts` → `theme.extend.colors.orange`
- **Brand name:** Search and replace "Lovekush Productions" / "LP"
- **Hero text:** `src/components/sections/hero.tsx`
- **Services:** `src/components/sections/services.tsx`
- **Pricing:** `src/app/pricing/page.tsx`
- **Contact email:** `src/app/contact/page.tsx`

---

## Performance

- Images: Next.js `<Image>` with lazy loading
- Animations: Framer Motion with `whileInView` (viewport-triggered)
- Smooth scroll: Lenis (lightweight, ~3kb)
- Code splitting: Automatic via Next.js App Router
- Fonts: `next/font/google` (zero CLS)

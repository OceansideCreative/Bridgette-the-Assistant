# Bridgette Swanson — Personal Site

Executive assistant & operations professional portfolio site.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import the repo
3. Vercel auto-detects Next.js — just click Deploy
4. Add custom domain in Vercel project settings

## Adding the Headshot

1. Place the photo in `/public/headshot.jpg`
2. In `app/page.js`, find the `hero-photo-placeholder` div and replace it with:

```jsx
<img
  src="/headshot.jpg"
  alt="Bridgette Swanson"
  style={{ width: "100%", height: "100%", objectFit: "cover" }}
/>
```

## Contact Form

The form is currently frontend-only. To make it functional:

**Option A — Formspree (easiest)**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form, get your endpoint URL
3. Update the form submit handler in `page.js`

**Option B — Next.js API Route**
1. Create `app/api/contact/route.js`
2. Use Resend, SendGrid, or Nodemailer to send emails

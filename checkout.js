PLAYBOOK U — COMPLETE DEPLOY PACKAGE
=====================================
Everything is included and tested. This builds on Vercel with no extra steps.

WHAT'S INSIDE
- New front page: Sign in (email + password), Create account (first name,
  last name, email, password), Forgot password, email verification, and a
  required Terms of Service + Privacy Policy agreement.
- Wrestling sport (mat + situational moves) + "Describe your play" AI prompt.
- Share-a-play: recipients watch free, must sign up to build their own.
- Single plan: $9.99/month unlimited. Free accounts capped at 5 saved plays.

HOW TO UPLOAD (GitHub)
1. Create a NEW, empty GitHub repository (or use an empty one).
2. Upload the CONTENTS of this folder to the repo's top level:
   index.html, package.json, vite.config.js, vercel.json, .env.example,
   and the src, api, supabase folders.
   IMPORTANT: upload the files/folders INSIDE this folder — NOT this folder
   itself — so package.json sits at the top of the repo.
3. Connect the repo to your EXISTING Vercel project
   (Vercel > your project > Settings > Git > Connect Git Repository).
   This keeps your domain + Stripe/Supabase keys.

VERCEL SETTINGS (Settings > Build and Deployment)
- Framework Preset: Vite
- Root Directory: (leave BLANK if package.json is at the repo top)
- Build/Install/Output: defaults are correct for Vite.

ENV VARS (already on your project — just confirm)
- VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
- SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
- STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, PUBLIC_URL
- STRIPE_PRICE_UNLIMITED  <-- set this to your $9.99 price ID

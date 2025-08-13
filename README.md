
# Next.js Multi-Product Store (Stripe Checkout)

## Local
1. `cp .env.local.example .env.local` and fill values
2. `npm install`
3. `npm run dev`
4. Open http://localhost:3000

## Env Vars
STRIPE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_PRICE_ID_TIER1
STRIPE_PRICE_ID_TIER2
STRIPE_PRICE_ID_TIER3
STRIPE_WEBHOOK_SECRET
NEXT_PUBLIC_BASE_URL (optional)

## Railway
- Push to GitHub and deploy.
- Add the same variables in Railway → Variables.
- Webhook: https://<railway>.up.railway.app/api/webhook


import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const priceFromEnvName = (envName) => {
  const allowed = ['STRIPE_PRICE_ID_TIER1','STRIPE_PRICE_ID_TIER2','STRIPE_PRICE_ID_TIER3'];
  if(!allowed.includes(envName)) return null;
  return process.env[envName];
};

export default async function handler(req,res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  try {
    const { priceEnv } = req.body || {};
    const priceId = priceFromEnvName(priceEnv);
    if(!priceId) return res.status(400).json({error:'Invalid product'});

    const origin = req.headers.origin || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/success`,
      cancel_url: `${origin}/cancel`
    });
    return res.status(200).json({ url: session.url });
  } catch (e) {
    console.error('Create session error:', e);
    return res.status(500).json({error:'Internal error'});
  }
}

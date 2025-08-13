
import Stripe from 'stripe';

export const config = {
  api: { bodyParser: false },
};

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

async function getRawBody(req){
  return await new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).send('Method not allowed');

  const sig = req.headers['stripe-signature'];
  let event;

  try {
    const buf = await getRawBody(req);
    event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch(event.type){
      case 'checkout.session.completed': {
        const session = event.data.object;
        console.log('✅ checkout.session.completed', session.id);
        break;
      }
      case 'invoice.payment_succeeded':
        console.log('💰 invoice.payment_succeeded');
        break;
      case 'customer.subscription.updated':
        console.log('🔄 customer.subscription.updated');
        break;
      case 'customer.subscription.deleted':
        console.log('❌ customer.subscription.deleted');
        break;
      default:
        console.log('Unhandled event type', event.type);
    }
  } catch (err){
    console.error('Error handling event:', err);
    return res.status(500).send('Webhook handler error');
  }

  res.json({received:true});
}

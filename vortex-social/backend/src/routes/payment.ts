import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { PaymentService, PLANS, PlanType } from '../services/payment';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/plans', (req, res) => {
  const plans = Object.entries(PLANS).map(([key, plan]) => ({
    id: key,
    ...plan,
  }));
  res.json({ plans });
});

router.get('/current', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const plan = PLANS[user.plan as PlanType] || PLANS.free;
    
    res.json({
      plan: user.plan,
      planDetails: plan,
    });
  } catch (error) {
    console.error('Get current plan error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/checkout', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { planId } = req.body;
    const plan = PLANS[planId as PlanType];

    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(503).json({ error: 'Payment processing not configured' });
    }

    if (!plan || !plan.priceId) {
      return res.status(400).json({ error: 'Invalid plan' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    let customerId = (user as any).stripeCustomerId;

    if (!customerId) {
      const customer = await PaymentService.createCustomer(user.email, user.name || undefined);
      customerId = customer.id;
      await prisma.user.update({
        where: { id: req.userId },
        data: { stripeCustomerId: customerId },
      });
    }

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const session = await PaymentService.createCheckoutSession(
      customerId,
      plan.priceId,
      `${frontendUrl}/settings?success=true`,
      `${frontendUrl}/settings?canceled=true`
    );

    res.json({ url: session.url });
  } catch (error) {
    console.error('Create checkout error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/portal', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
    });

    if (!user || !(user as any).stripeCustomerId) {
      return res.status(400).json({ error: 'No active subscription' });
    }

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const session = await PaymentService.createPortalSession(
      (user as any).stripeCustomerId,
      `${frontendUrl}/settings`
    );

    res.json({ url: session.url });
  } catch (error) {
    console.error('Create portal error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/webhook', async (req, res) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(503).json({ error: 'Payment processing not configured' });
  }
  
  const sig = req.headers['stripe-signature'] as string;

  try {
    const event = PaymentService.constructWebhookEvent(req.body, sig);

    switch (event.type) {
      case 'customer.subscription.updated': {
        const subscription = event.data.object as any;
        await prisma.user.updateMany({
          where: { stripeCustomerId: subscription.customer },
          data: { 
            plan: subscription.status === 'active' ? 'pro' : 'free',
            stripeSubscriptionId: subscription.id,
          },
        });
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as any;
        await prisma.user.updateMany({
          where: { stripeCustomerId: subscription.customer },
          data: { 
            plan: 'free',
            stripeSubscriptionId: null,
          },
        });
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as any;
        console.log('Payment failed for invoice:', invoice.id);
        break;
      }
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).json({ error: 'Webhook error' });
  }
});

export default router;

import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';

export const stripe = stripeSecretKey 
  ? new Stripe(stripeSecretKey, {
      apiVersion: '2024-12-18.acacia',
    })
  : null;

export const PLANS = {
  free: {
    name: 'Free',
    price: 0,
    priceId: null,
    features: {
      accounts: 2,
      postsPerMonth: 10,
      analytics: 'basic',
      aiFeatures: false,
      scheduling: true,
      support: 'email',
    },
  },
  pro: {
    name: 'Pro',
    price: 29,
    priceId: process.env.STRIPE_PRO_PRICE_ID || 'price_pro',
    features: {
      accounts: 10,
      postsPerMonth: 100,
      analytics: 'advanced',
      aiFeatures: true,
      scheduling: true,
      support: 'priority',
    },
  },
  enterprise: {
    name: 'Enterprise',
    price: 99,
    priceId: process.env.STRIPE_ENTERPRISE_PRICE_ID || 'price_enterprise',
    features: {
      accounts: 50,
      postsPerMonth: -1,
      analytics: 'full',
      aiFeatures: true,
      scheduling: true,
      support: 'dedicated',
    },
  },
};

export type PlanType = keyof typeof PLANS;

export class PaymentService {
  
  static async createCustomer(email: string, name?: string): Promise<Stripe.Customer> {
    return stripe.customers.create({
      email,
      name: name || undefined,
    });
  }

  static async createCheckoutSession(
    customerId: string,
    priceId: string,
    successUrl: string,
    cancelUrl: string
  ): Promise<Stripe.Checkout.Session> {
    return stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: successUrl,
      cancel_url: cancelUrl,
    });
  }

  static async createPortalSession(
    customerId: string,
    returnUrl: string
  ): Promise<Stripe.BillingPortal.Session> {
    return stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    });
  }

  static async getSubscription(subscriptionId: string): Promise<Stripe.Subscription> {
    return stripe.subscriptions.retrieve(subscriptionId);
  }

  static async cancelSubscription(subscriptionId: string): Promise<Stripe.Subscription> {
    return stripe.subscriptions.cancel(subscriptionId);
  }

  static constructWebhookEvent(
    payload: string | Buffer,
    signature: string
  ): Stripe.Event {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';
    return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  }
}

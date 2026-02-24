# Stripe Integration Setup Guide

This guide will help you complete the Stripe integration for the FinCPI pricing page.

## Prerequisites

- Stripe account (sign up at https://stripe.com)
- Stripe CLI installed (optional, for testing webhooks locally)

## Step 1: Create Stripe Products and Prices

1. Log in to your Stripe Dashboard: https://dashboard.stripe.com
2. Navigate to **Products** > **Add Product**

### Professional Plan Product
- **Name**: Professional Plan
- **Description**: Advanced insights and analytics for professionals
- **Pricing**: 
  - Type: Recurring
  - Amount: $49
  - Billing period: Monthly
  - Currency: USD

After creating the product, **copy the Price ID** (it starts with `price_`). You'll need this for the next step.

## Step 2: Update the Price ID in the Code

Open `app/pricing/page.tsx` and update the `stripePriceId` for the Professional plan:

```typescript
{
  name: 'Professional',
  // ... other fields
  stripePriceId: 'price_YOUR_ACTUAL_PRICE_ID_HERE', // Replace with your Price ID
}
```

## Step 3: Set Up Stripe Webhook (for Production)

### Local Development (using Stripe CLI)

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Login to Stripe CLI:
   ```bash
   stripe login
   ```
3. Forward webhooks to your local server:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
4. Copy the webhook signing secret (starts with `whsec_`) and add it to `.env.local`:
   ```
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
   ```

### Production Setup

1. Go to **Developers** > **Webhooks** in your Stripe Dashboard
2. Click **Add endpoint**
3. Endpoint URL: `https://yourdomain.com/api/webhooks/stripe`
4. Select events to listen to:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
5. Copy the **Signing secret** and add it to your production environment variables

## Step 4: Test the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```
2. Navigate to http://localhost:3000/pricing
3. Click "Start Free Trial" on the Professional plan
4. You'll be redirected to Stripe Checkout (test mode)
5. Use Stripe test card: `4242 4242 4242 4242`
   - Any future expiry date
   - Any 3-digit CVC
   - Any ZIP code

## Step 5: Verify Environment Variables

Make sure your `.env.local` file contains:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## Important Notes

### Security
- Never commit `.env.local` to version control
- Use test keys for development
- Use live keys only in production

### Webhook Configuration
The webhook endpoint (`/api/webhooks/stripe`) handles:
- ✅ Payment confirmation
- ✅ Subscription updates
- ✅ Subscription cancellations
- ✅ Failed payments

### Next.js Configuration
If you encounter webhook issues, you may need to disable body parsing for the webhook route by creating a `next.config.js` configuration. This is already handled in the API route.

## Testing Checklist

- [ ] Stripe keys added to `.env.local`
- [ ] Price ID updated in pricing page
- [ ] Can click Professional plan button
- [ ] Redirects to Stripe Checkout
- [ ] Can complete test payment
- [ ] Redirects to success page after payment
- [ ] Webhook receives events (check console logs)

## Troubleshooting

### "Stripe failed to load"
- Check that `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is set correctly
- Restart your dev server after changing environment variables

### "Failed to create checkout session"
- Verify `STRIPE_SECRET_KEY` is correct
- Check console for detailed error messages
- Ensure Price ID is valid

### Webhook not receiving events
- Make sure Stripe CLI is running (`stripe listen`)
- Check webhook secret matches
- Verify endpoint URL is correct

## Going to Production

Before deploying to production:

1. Create live mode products and prices in Stripe
2. Replace test keys with live keys in production environment
3. Set up production webhook endpoint
4. Test thoroughly with real payment methods
5. Monitor Stripe Dashboard for any issues

## Additional Resources

- [Stripe Checkout Documentation](https://stripe.com/docs/payments/checkout)
- [Stripe Webhooks Guide](https://stripe.com/docs/webhooks)
- [Stripe Testing Guide](https://stripe.com/docs/testing)

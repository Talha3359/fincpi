# Quick Start: Stripe Payment Integration

Your Stripe payment integration is now complete! Here's what you need to do to start accepting payments:

## ✅ What's Already Done

- ✅ Stripe SDK installed
- ✅ Environment variables configured in `.env.local`
- ✅ Checkout API route created
- ✅ Pricing page integrated with Stripe
- ✅ Success page created
- ✅ Webhook handler set up

## 🚀 Next Steps (Required)

### 1. Create a Product in Stripe Dashboard

1. Go to: https://dashboard.stripe.com/test/products
2. Click **"Add Product"**
3. Fill in details:
   - **Name**: Professional Plan
   - **Description**: Advanced insights and analytics
   - **Pricing**: $49/month (recurring)
4. Click **"Save product"**
5. **Copy the Price ID** (starts with `price_`)

### 2. Update the Price ID in Your Code

Open `app/pricing/page.tsx` and find line ~47:

```typescript
stripePriceId: 'price_professional', // Replace with your actual Stripe Price ID
```

Replace `'price_professional'` with your actual Price ID from Step 1.

### 3. Test the Payment Flow

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to: http://localhost:3000/pricing

3. Click **"Start Free Trial"** on the Professional plan

4. You'll be redirected to Stripe Checkout

5. Use a test card:
   - Card number: `4242 4242 4242 4242`
   - Expiry: Any future date (e.g., 12/28)
   - CVC: Any 3 digits (e.g., 123)
   - ZIP: Any 5 digits (e.g., 12345)

6. Complete the payment

7. You should be redirected to the success page!

## 📝 Current Environment Variables

Your `.env.local` file has:
- ✅ `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Publishable key
- ✅ `STRIPE_SECRET_KEY` - Secret key
- ⚠️ `STRIPE_WEBHOOK_SECRET` - Needs to be updated for webhooks

## 🔔 Optional: Set Up Webhooks (For Production)

Webhooks allow you to receive real-time updates about payments. To set this up:

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Run in terminal:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
3. Copy the webhook secret (starts with `whsec_`)
4. Update `STRIPE_WEBHOOK_SECRET` in `.env.local`

## 🎯 Files Created/Modified

- `app/pricing/page.tsx` - Updated with Stripe checkout
- `app/api/checkout/route.ts` - Checkout session API
- `app/checkout/success/page.tsx` - Success page
- `app/api/webhooks/stripe/route.ts` - Webhook handler
- `lib/stripe.ts` - Stripe client utility
- `lib/stripe-config.ts` - Configuration file
- `.env.local` - Environment variables

## 🐛 Troubleshooting

**"Failed to create checkout session"**
- Make sure you updated the Price ID in `app/pricing/page.tsx`
- Verify your Stripe secret key is correct

**Page doesn't redirect to Stripe**
- Check browser console for errors
- Make sure you restarted the dev server after adding env variables

**Need help?**
See the detailed guide: `STRIPE_SETUP.md`

## 🎉 You're All Set!

Once you update the Price ID (Step 2), you can start testing payments immediately!

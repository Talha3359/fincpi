/**
 * Stripe Product Setup Script
 * This script creates products and prices in your Stripe account
 * Run with: node scripts/setup-stripe-products.js
 */

const Stripe = require('stripe');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env.local
const envPath = path.join(__dirname, '..', '.env.local');
const envContent = fs.readFileSync(envPath, 'utf-8');

const envVars = {};
envContent.split('\n').forEach(line => {
  const trimmedLine = line.trim();
  if (trimmedLine && !trimmedLine.startsWith('#')) {
    const [key, ...valueParts] = trimmedLine.split('=');
    if (key && valueParts.length > 0) {
      envVars[key.trim()] = valueParts.join('=').trim();
    }
  }
});

const stripeSecretKey = envVars.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  console.error('❌ Error: STRIPE_SECRET_KEY not found in .env.local');
  process.exit(1);
}

const stripe = new Stripe(stripeSecretKey, {
  apiVersion: '2026-01-28.clover',
});

async function setupProducts() {
  console.log('🚀 Setting up Stripe products and prices...\n');

  try {
    // Create Professional Plan Product
    console.log('Creating Professional Plan product...');
    const professionalProduct = await stripe.products.create({
      name: 'Professional Plan',
      description: 'Advanced insights and analytics for professionals',
      metadata: {
        plan: 'professional',
      },
    });
    console.log(`✅ Professional Product created: ${professionalProduct.id}`);

    // Create Professional Plan Price
    console.log('Creating Professional Plan price...');
    const professionalPrice = await stripe.prices.create({
      product: professionalProduct.id,
      unit_amount: 4900, // $49.00 in cents
      currency: 'usd',
      recurring: {
        interval: 'month',
      },
      metadata: {
        plan: 'professional',
      },
    });
    console.log(`✅ Professional Price created: ${professionalPrice.id}\n`);

    // Update the pricing page with the actual Price ID
    const pricingPagePath = path.join(__dirname, '..', 'app', 'pricing', 'page.tsx');
    let pricingPageContent = fs.readFileSync(pricingPagePath, 'utf-8');
    
    // Replace the placeholder price ID with the actual one
    pricingPageContent = pricingPageContent.replace(
      /stripePriceId: ['"]price_professional['"]/,
      `stripePriceId: '${professionalPrice.id}'`
    );
    
    fs.writeFileSync(pricingPagePath, pricingPageContent, 'utf-8');
    console.log('✅ Updated app/pricing/page.tsx with actual Price ID\n');

    // Save the price IDs to a config file for reference
    const configContent = `// Auto-generated Stripe configuration
// Generated on: ${new Date().toISOString()}

export const STRIPE_PRICE_IDS = {
  professional: '${professionalPrice.id}',
} as const;

export const STRIPE_PRODUCT_IDS = {
  professional: '${professionalProduct.id}',
} as const;
`;

    const configPath = path.join(__dirname, '..', 'lib', 'stripe-prices.ts');
    fs.writeFileSync(configPath, configContent, 'utf-8');
    console.log('✅ Created lib/stripe-prices.ts with product configuration\n');

    // Summary
    console.log('━'.repeat(60));
    console.log('🎉 Setup Complete!');
    console.log('━'.repeat(60));
    console.log('\n📋 Summary:');
    console.log(`   Product ID: ${professionalProduct.id}`);
    console.log(`   Price ID:   ${professionalPrice.id}`);
    console.log(`   Amount:     $49.00/month`);
    console.log('\n✅ Your pricing page has been automatically updated!');
    console.log('\n🧪 Next Steps:');
    console.log('   1. Start your dev server: npm run dev');
    console.log('   2. Go to: http://localhost:3000/pricing');
    console.log('   3. Click "Start Free Trial" on Professional plan');
    console.log('   4. Use test card: 4242 4242 4242 4242');
    console.log('\n📊 View in Stripe Dashboard:');
    console.log(`   https://dashboard.stripe.com/test/products/${professionalProduct.id}`);
    console.log('━'.repeat(60));

  } catch (error) {
    console.error('\n❌ Error setting up Stripe products:', error.message);
    
    if (error.type === 'StripeAuthenticationError') {
      console.error('\n💡 Make sure your STRIPE_SECRET_KEY in .env.local is correct');
    }
    
    process.exit(1);
  }
}

setupProducts();

# Mock Data Testing Guide

This guide will help you test the frontend with dummy data without needing a backend server.

## Setup

The mock API is already enabled in your `.env` file:
```
VITE_USE_MOCK_API=true
```

## Test Users

You can login with any of these test accounts:

### Admin Account
- **Email:** `admin@icecream.com`
- **Password:** `admin123`
- **Access:** Full admin dashboard with brands, products, orders, and analytics

### Shopkeeper Accounts

1. **Shop Owner**
   - **Email:** `shop@icecream.com`
   - **Password:** `shop123`
   - **Access:** Shop interface to browse products and place orders

2. **John Doe**
   - **Email:** `john@shop.com`
   - **Password:** `john123`
   - **Access:** Shop interface to browse products and place orders

3. **Sarah Smith**
   - **Email:** `sarah@shop.com`
   - **Password:** `sarah123`
   - **Access:** Shop interface to browse products and place orders

## What's Included

### Brands (4 brands)
- Ben & Jerry's
- Häagen-Dazs
- Baskin-Robbins
- Magnum

### Categories (4 categories)
- Tubs
- Bars
- Cones
- Sandwiches

### Products (8 products)
- Chocolate Fudge Brownie
- Vanilla Bean
- Strawberry Cheesecake
- Mint Chocolate Chip
- Almond Magnum Bar
- Caramel Cone
- Cookie Sandwich
- Pistachio Dream

### Product Variants (12 variants)
Each product has different sizes/packages with varying prices and stock levels:
- 500ml tubs: $7.99 - $11.99
- 1L tubs: $13.99 - $16.99
- 4-6 pack bars/cones: $9.99 - $12.99
- 12 pack bars: $22.99

### Orders (4 sample orders)
- Various order statuses: pending, confirmed, processing, delivered
- Different clients and order amounts

### Analytics Data
- Monthly sales data (6 months)
- Top selling SKUs
- Revenue by client

## Testing Features

### As Admin
1. Login with admin credentials
2. View dashboard with sales charts and analytics
3. Manage brands (create, edit, delete)
4. Manage products and variants
5. View all orders and update statuses
6. View client list

### As Shopkeeper
1. Login with any shopkeeper credentials
2. Browse products by brand/category
3. Add products to cart
4. Place orders
5. View order history

## How It Works

The mock API intercepts all API calls and returns dummy data with simulated delays (300-800ms) to mimic real API behavior. All CRUD operations work in-memory, so:

- ✅ You can create, edit, and delete items
- ✅ Changes persist during your session
- ❌ Changes are lost on page refresh (data resets to initial state)

## Switching to Real API

When you're ready to connect to a real backend:

1. Update `.env` file:
   ```
   VITE_USE_MOCK_API=false
   VITE_API_BASE_URL=http://your-backend-url/api
   ```

2. Restart your dev server

## Running the App

```bash
npm install
npm run dev
```

Then open http://localhost:5173 and login with any of the test accounts above.

## Tips

- Try different user roles to see different interfaces
- Test the cart and checkout flow as a shopkeeper
- Explore the admin dashboard analytics
- Create new products and brands to test CRUD operations
- All images use placeholder URLs from Unsplash

Enjoy testing! 🍦

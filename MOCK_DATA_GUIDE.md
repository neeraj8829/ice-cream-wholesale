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
1. **Login** with admin credentials (admin@icecream.com / admin123)
2. **Dashboard** - View sales charts, top products, and revenue analytics
3. **Brands** - Create, edit, delete brands with logo upload
4. **Categories** - Manage product categories (Tubs, Bars, Cones, Sandwiches)
5. **Products** - Full CRUD for products with brand/category assignment
6. **Orders** - View all orders, update status, see order details
7. **Clients** - Manage shopkeeper accounts

### As Shopkeeper
1. **Login** with any shopkeeper credentials (shop@icecream.com / shop123)
2. **Browse Brands** - View all available ice cream brands
3. **View Products** - Click on a brand to see its products
4. **Product Details** - Select variants (sizes), adjust quantity, add to cart
5. **Shopping Cart** - Review items, update quantities, remove items
6. **Checkout** - Place orders with idempotency handling
7. **Order History** - View past orders and their status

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

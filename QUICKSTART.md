# 🚀 Quick Start Guide

Get up and running with the Ice Cream Wholesale Platform in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

The app will open at `http://localhost:5173`

## First Login

The app is pre-configured with mock data for testing!

### 🔑 Test Credentials

**Admin Account** (Full Access)
```
Email: admin@icecream.com
Password: admin123
```

**Shopkeeper Account** (Shopping Portal)
```
Email: shop@icecream.com
Password: shop123
```

## 🎯 What to Test

### As Admin (admin@icecream.com)

1. **Dashboard** - View sales analytics and charts
   - Monthly sales trends
   - Top selling products
   - Revenue by client

2. **Brands** - Manage ice cream brands
   - Click "Add Brand" to create new
   - Edit existing brands
   - Upload brand logos

3. **Categories** - Organize products
   - View: Tubs, Bars, Cones, Sandwiches
   - Create new categories

4. **Products** - Manage catalog
   - 8 pre-loaded products
   - Assign to brands and categories
   - View product variants

5. **Orders** - Track all orders
   - 4 sample orders
   - Update order status
   - View order details

6. **Clients** - Manage shopkeepers
   - 3 registered clients
   - Add new shopkeeper accounts

### As Shopkeeper (shop@icecream.com)

1. **Browse Brands** - Home page shows 4 brands
   - Ben & Jerry's
   - Häagen-Dazs
   - Baskin-Robbins
   - Magnum

2. **View Products** - Click any brand
   - See all products for that brand
   - View product images and descriptions

3. **Product Details** - Click any product
   - Select variant (size/package)
   - Choose quantity
   - Add to cart

4. **Shopping Cart** - Click cart icon
   - Review items
   - Update quantities
   - Remove items
   - See total price

5. **Checkout** - Place order
   - Review order summary
   - Click "Place Order"
   - See success confirmation

6. **Order History** - View past orders
   - See all your orders
   - Check order status
   - View order details

## 🎨 Try These Features

### Theme Toggle
- Click the sun/moon icon in the header
- Switch between light and dark mode
- Theme persists across sessions

### Cart Persistence
- Add items to cart
- Refresh the page
- Cart items are still there!

### Order Status Updates (Admin)
- Go to Orders page
- Use dropdown to change status
- Watch the badge color change

### Real-time Validation
- Try creating a brand without a name
- See validation errors
- Form won't submit until valid

## 📊 Sample Data Overview

**Brands:** 4 brands with logos
**Categories:** 4 categories
**Products:** 8 products with images
**Variants:** 12 variants with different sizes/prices
**Orders:** 4 sample orders
**Clients:** 3 shopkeeper accounts

## 🔧 Configuration

The app is pre-configured with mock data. No backend needed!

### Environment Variables

Already set in `.env`:
```env
VITE_USE_MOCK_API=true
VITE_API_BASE_URL=/api
```

### To Connect Real Backend

1. Update `.env`:
```env
VITE_USE_MOCK_API=false
VITE_API_BASE_URL=http://your-backend-url/api
```

2. Restart dev server:
```bash
npm run dev
```

## 🎯 Testing Checklist

- [ ] Login as admin
- [ ] View dashboard charts
- [ ] Create a new brand
- [ ] Edit a product
- [ ] Update order status
- [ ] Login as shopkeeper
- [ ] Browse products
- [ ] Add items to cart
- [ ] Complete checkout
- [ ] View order history
- [ ] Toggle theme
- [ ] Test on mobile device

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173

# Or use different port
npm run dev -- --port 3000
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Mock Data Not Loading
- Check `.env` file exists
- Verify `VITE_USE_MOCK_API=true`
- Restart dev server

## 📚 Learn More

- **Full Features:** See `FEATURES.md`
- **Mock Data Guide:** See `MOCK_DATA_GUIDE.md`
- **README:** See `README.md`

## 🎉 You're Ready!

Start exploring the app and test all features with the dummy data. Everything works without a backend!

**Happy Testing! 🍦**

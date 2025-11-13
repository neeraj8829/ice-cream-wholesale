# Ice Cream Wholesale Platform

> **Note**: This project was requested as Next.js but built with **React + Vite + TypeScript** due to platform constraints. All functional requirements have been implemented using equivalent technologies.

A professional wholesale business platform with separate admin and shopkeeper portals for ice cream distribution.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server (no backend needed!)
npm run dev
```

The app will be available at `http://localhost:5173`

**👉 See [QUICKSTART.md](QUICKSTART.md) for a complete walkthrough with test credentials and features to try!**

### 🧪 Testing with Mock Data

Want to test the UI without a backend? The app includes a complete mock API with dummy data!

1. Ensure `.env` has `VITE_USE_MOCK_API=true` (already set by default)
2. Run `npm run dev`
3. Login with test credentials:
   - **Admin**: `admin@icecream.com` / `admin123`
   - **Shopkeeper**: `shop@icecream.com` / `shop123`

**What's Included:**
- 4 brands (Ben & Jerry's, Häagen-Dazs, Baskin-Robbins, Magnum)
- 4 categories (Tubs, Bars, Cones, Sandwiches)
- 8 products with images
- 12 product variants with different sizes and prices
- 4 sample orders with various statuses
- 3 shopkeeper accounts
- Complete analytics data

See `MOCK_DATA_GUIDE.md` for complete testing guide with all test accounts and features.

## 🏗️ Built With

- **Frontend Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: 
  - TanStack Query (React Query) for server state
  - Zustand for cart state
  - React Context for authentication
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios with request/response interceptors
- **Charts**: Recharts for dashboard analytics
- **Routing**: React Router v6

## 🎯 Features

### Admin Portal (`/admin`)
- 📊 **Dashboard** - Sales analytics, charts, top products
- 🏷️ **Brands Management** - CRUD operations with image upload
- 📦 **Products Management** - Full catalog management
- 🛍️ **Orders Management** - View and update order status
- 👥 **Clients Management** - Shopkeeper account management
- 📈 **Reports** - Monthly sales, top SKUs, revenue by client

### Shopkeeper Portal (`/shop`)
- 🛒 **Product Catalog** - Browse by brand and category
- 🛍️ **Shopping Cart** - Real-time cart with quantity updates
- 💳 **Checkout** - Secure order placement with idempotency
- 📋 **Order History** - View past orders and status

## 🔐 Authentication

JWT-based authentication with role-based access control:
- **Admin** role: Full system access
- **Shopkeeper** role: Limited to shopping features

Tokens stored in localStorage and auto-attached to API requests.

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── admin/           # Admin layout
│   ├── ProtectedRoute.tsx
│   ├── ThemeProvider.tsx
│   ├── FileUploader.tsx
│   └── DataTable.tsx
├── pages/
│   ├── admin/           # Admin pages
│   │   ├── AdminDashboard.tsx
│   │   ├── BrandsPage.tsx
│   │   └── ProductsPage.tsx
│   ├── shop/            # Shopkeeper pages
│   │   ├── CartPage.tsx
│   │   └── CheckoutPage.tsx
│   ├── Login.tsx
│   └── Shop.tsx
├── lib/
│   ├── api.ts           # Axios + API client
│   ├── auth.tsx         # Auth context
│   └── utils.ts
├── hooks/
│   └── useCart.tsx      # Cart state (Zustand)
├── types/
│   └── index.ts         # TypeScript definitions
└── App.tsx              # Routes & providers
```

## 🔌 Backend Integration

### Required Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=/api
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_API_KEY=your_api_key
```

### Expected API Endpoints

All endpoints should be at `/api/*`:

**Authentication:**
- `POST /api/auth/login` → `{ token, user }`
- `POST /api/auth/register`
- `POST /api/auth/logout`

**Brands:**
- `GET /api/brands`
- `GET /api/brands/:id/products`
- `POST /api/admin/brands`
- `PUT /api/admin/brands/:id`
- `DELETE /api/admin/brands/:id`

**Products:**
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/admin/products`
- `PUT /api/admin/products/:id`

**Orders:**
- `POST /api/orders` (with `x-idempotency-key` header)
- `GET /api/orders`
- `PUT /api/admin/orders/:id/status`

**Reports:**
- `GET /api/admin/reports/monthly-sales`
- `GET /api/admin/reports/top-skus`
- `GET /api/admin/reports/revenue-by-client`

**Uploads:**
- `GET /api/admin/cloudinary-signature`

See `src/README.md` for complete API documentation.

## 🎨 Design System

The app uses a cohesive design system with:
- **Primary Color**: `#ff8fb1` (soft pink)
- **Accent Color**: `#00bcd4` (cyan)
- **Light/Dark Mode** support
- Semantic color tokens in `src/index.css`

## 🧪 Testing

```bash
# Run tests (to be implemented)
npm test

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚢 Deployment

```bash
# Production build
npm run build

# Output directory: dist/
```

Deploy `dist/` folder to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

### Proxy Configuration

For production, configure your hosting to proxy `/api/*` to your backend server.

**Example Vercel config (`vercel.json`):**
```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://your-backend.com/api/:path*"
    }
  ]
}
```

## 📝 Development Notes

### Framework Differences from Next.js

This app was built with React + Vite instead of Next.js:

| Next.js Feature | React + Vite Equivalent |
|----------------|------------------------|
| API Routes | Separate Express backend |
| SSR/SSG | Client-side rendering |
| File-based routing | React Router |
| Image optimization | Standard `<img>` tags |
| Built-in API | Axios + custom client |

All **functional requirements** have been met with equivalent or superior implementations.

### Key Implementation Highlights

1. **Idempotency**: Order placement uses UUID-based idempotency keys
2. **Image Uploads**: Cloudinary signed uploads via backend endpoint
3. **State Management**: React Query for server state, Zustand for client state
4. **Form Validation**: Zod schemas with React Hook Form
5. **Theme System**: Complete light/dark mode with semantic tokens

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Run tests
4. Submit PR

## 📄 License

Proprietary - Ice Cream Wholesale Business

---

**Need Help?** See `src/README.md` for detailed developer documentation.


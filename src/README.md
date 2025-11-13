# Ice Cream Wholesale Platform

A professional wholesale business platform built with React + TypeScript + Vite, featuring separate admin and shopkeeper portals.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🏗️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Headless UI
- **State Management**: 
  - TanStack Query (React Query) for server state
  - Zustand for cart state
  - React Context for authentication
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios with interceptors
- **Charts**: Recharts
- **UI Components**: shadcn/ui

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── admin/          # Admin-specific components
│   ├── ProtectedRoute.tsx
│   ├── ThemeProvider.tsx
│   ├── ThemeToggle.tsx
│   ├── FileUploader.tsx
│   └── DataTable.tsx
├── pages/              # Route pages
│   ├── admin/         # Admin portal pages
│   ├── Login.tsx
│   ├── Shop.tsx
│   └── NotFound.tsx
├── lib/               # Utilities and configs
│   ├── api.ts        # Axios client & API methods
│   ├── auth.tsx      # Auth context provider
│   └── utils.ts      # Helper functions
├── hooks/            # Custom React hooks
│   └── useCart.tsx   # Cart state management
├── types/            # TypeScript type definitions
│   └── index.ts
└── App.tsx           # Main app component with routing
```

## 🔐 Authentication

The app uses JWT-based authentication with two user roles:

- **Admin**: Full access to manage brands, products, orders, and clients
- **Shopkeeper**: Can browse products, manage cart, and place orders

Tokens are stored in `localStorage` and automatically attached to API requests via Axios interceptors.

## 🎨 Design System

The app uses a comprehensive design system defined in:
- `src/index.css` - CSS variables for colors and themes
- `tailwind.config.ts` - Tailwind configuration

**Color Palette:**
- Primary: `#ff8fb1` (soft pink)
- Accent: `#00bcd4` (cyan)
- Success: `#4caf50` (green)
- Warning: `#ff9800` (orange)
- Destructive: `#f44336` (red)

## 🔌 Backend Integration

### API Base URL

Configure in `.env`:
```
VITE_API_BASE_URL=/api
```

### API Endpoints

The frontend expects these backend endpoints:

**Auth:**
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Create shopkeeper (admin only)
- `POST /api/auth/logout` - Logout

**Brands:**
- `GET /api/brands` - List all brands (public)
- `GET /api/brands/:id/products` - Get brand products
- `POST /api/admin/brands` - Create brand (admin)
- `PUT /api/admin/brands/:id` - Update brand (admin)
- `DELETE /api/admin/brands/:id` - Delete brand (admin)

**Products:**
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product details
- `POST /api/admin/products` - Create product (admin)
- `PUT /api/admin/products/:id` - Update product (admin)
- `DELETE /api/admin/products/:id` - Delete product (admin)

**Variants:**
- `GET /api/products/:productId/variants` - Get product variants
- `POST /api/admin/variants` - Create variant (admin)
- `PUT /api/admin/variants/:id` - Update variant (admin)
- `DELETE /api/admin/variants/:id` - Delete variant (admin)

**Orders:**
- `POST /api/orders` - Place order (requires `x-idempotency-key` header)
- `GET /api/orders` - Get orders (filtered by role)
- `GET /api/orders/:id` - Get order details
- `PUT /api/admin/orders/:id/status` - Update order status (admin)

**Clients:**
- `GET /api/admin/clients` - List clients (admin)
- `POST /api/admin/clients` - Create client (admin)
- `PUT /api/admin/clients/:id` - Update client (admin)
- `DELETE /api/admin/clients/:id` - Delete client (admin)

**Reports:**
- `GET /api/admin/reports/monthly-sales` - Monthly sales data
- `GET /api/admin/reports/top-skus` - Top selling products
- `GET /api/admin/reports/revenue-by-client` - Revenue per client

**Uploads:**
- `GET /api/admin/cloudinary-signature` - Get Cloudinary upload signature

## 📸 Image Uploads

The app supports image uploads via Cloudinary:

1. Frontend requests signature from backend: `GET /api/admin/cloudinary-signature`
2. Backend returns: `{ signature, timestamp, cloudName, apiKey, folder }`
3. Frontend uploads directly to Cloudinary
4. Success callback receives `secure_url` and `public_id`

### Environment Variables

```env
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_API_KEY=your_api_key
```

## 🛒 Order Flow

1. Shopkeeper browses products and adds items to cart (client-side state)
2. On checkout, generate idempotency key: `uuid()`
3. Send order with header: `x-idempotency-key: <uuid>`
4. Backend validates stock and creates order
5. Frontend shows success/error state
6. Clear cart on success

**Order Payload:**
```typescript
{
  clientId: string,
  items: [
    { variantId: string, qty: number }
  ],
  metadata?: Record<string, any>
}
```

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run tests in watch mode
npm run test:watch
```

**Test Coverage:**
- Unit tests for components
- Integration tests for order placement
- Mocked API calls using MSW (Mock Service Worker)

## 🚢 Deployment

```bash
# Build production bundle
npm run build

# Preview production build
npm run preview
```

The build output will be in the `dist/` directory, ready for deployment to any static hosting service (Vercel, Netlify, AWS S3, etc.).

## 🔧 Development Notes

### Adding New Admin Pages

1. Create page component in `src/pages/admin/`
2. Add route in `src/App.tsx` under admin routes
3. Add navigation item in `src/components/admin/AdminLayout.tsx`

### Adding New API Endpoints

Update `src/lib/api.ts` with new endpoint methods:

```typescript
export const api = {
  // ... existing
  newResource: {
    getAll: () => apiClient.get('/new-resource'),
    create: (data) => apiClient.post('/new-resource', data),
    // ... more methods
  },
};
```

### Creating New UI Components

Follow shadcn/ui patterns:
- Use semantic color tokens from design system
- Make components accessible (ARIA labels, keyboard navigation)
- Support both light and dark themes

## 📝 License

This project is proprietary software for ice cream wholesale business operations.

## 👥 Support

For questions or issues, contact the development team.

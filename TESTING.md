# Testing Guide

## Testing Stack

- **Test Runner**: Jest
- **React Testing**: React Testing Library
- **API Mocking**: MSW (Mock Service Worker)
- **Coverage**: Jest Coverage

## Setup (To Be Implemented)

```bash
# Install testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install --save-dev jest jest-environment-jsdom @types/jest
npm install --save-dev msw
```

## Test Structure

```
tests/
├── unit/
│   ├── components/
│   │   ├── DataTable.test.tsx
│   │   ├── FileUploader.test.tsx
│   │   └── ProtectedRoute.test.tsx
│   └── hooks/
│       └── useCart.test.tsx
├── integration/
│   ├── auth.test.tsx
│   └── orderPlacement.test.tsx
└── mocks/
    ├── handlers.ts
    └── server.ts
```

## Unit Test Examples

### Testing Components

```typescript
// tests/unit/components/DataTable.test.tsx
import { render, screen } from '@testing-library/react';
import { DataTable } from '@/components/DataTable';

describe('DataTable', () => {
  const mockData = [
    { id: '1', name: 'Product 1', price: 10 },
    { id: '2', name: 'Product 2', price: 20 },
  ];

  const columns = [
    { header: 'Name', accessor: 'name' as const },
    { header: 'Price', accessor: 'price' as const },
  ];

  it('renders table with data', () => {
    render(
      <DataTable
        data={mockData}
        columns={columns}
        keyExtractor={(row) => row.id}
      />
    );

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
  });

  it('shows empty message when no data', () => {
    render(
      <DataTable
        data={[]}
        columns={columns}
        keyExtractor={(row) => row.id}
        emptyMessage="No products found"
      />
    );

    expect(screen.getByText('No products found')).toBeInTheDocument();
  });
});
```

### Testing Hooks

```typescript
// tests/unit/hooks/useCart.test.tsx
import { renderHook, act } from '@testing-library/react';
import { useCart } from '@/hooks/useCart';

describe('useCart', () => {
  const mockVariant = {
    id: 'v1',
    productId: 'p1',
    sku: 'SKU001',
    price: 10,
    stock: 100,
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it('adds item to cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockVariant, 2);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
    expect(result.current.getTotalItems()).toBe(2);
  });

  it('updates item quantity', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockVariant, 1);
    });

    act(() => {
      result.current.updateQuantity('v1', 5);
    });

    expect(result.current.items[0].quantity).toBe(5);
  });

  it('removes item from cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockVariant, 1);
    });

    act(() => {
      result.current.removeItem('v1');
    });

    expect(result.current.items).toHaveLength(0);
  });

  it('calculates total price correctly', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockVariant, 3);
    });

    expect(result.current.getTotalPrice()).toBe(30);
  });
});
```

## Integration Test Example

### Order Placement Flow

```typescript
// tests/integration/orderPlacement.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@/lib/auth';
import CheckoutPage from '@/pages/shop/CheckoutPage';
import { server } from '../mocks/server';
import { rest } from 'msw';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

const Wrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {children}
      </AuthProvider>
    </QueryClientProvider>
  </BrowserRouter>
);

describe('Order Placement Integration', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('successfully places an order', async () => {
    // Mock successful order response
    server.use(
      rest.post('/api/orders', (req, res, ctx) => {
        return res(
          ctx.status(200),
          ctx.json({
            orderId: 'ORD-12345',
            totalAmount: 100,
            status: 'pending',
          })
        );
      })
    );

    render(<CheckoutPage />, { wrapper: Wrapper });

    const placeOrderButton = screen.getByText('Place Order');
    await userEvent.click(placeOrderButton);

    await waitFor(() => {
      expect(screen.getByText(/Order placed successfully/i)).toBeInTheDocument();
    });
  });

  it('handles insufficient stock error', async () => {
    server.use(
      rest.post('/api/orders', (req, res, ctx) => {
        return res(
          ctx.status(400),
          ctx.json({
            message: 'Insufficient stock for SKU: ICE-001',
          })
        );
      })
    );

    render(<CheckoutPage />, { wrapper: Wrapper });

    const placeOrderButton = screen.getByText('Place Order');
    await userEvent.click(placeOrderButton);

    await waitFor(() => {
      expect(screen.getByText(/Insufficient stock/i)).toBeInTheDocument();
    });
  });

  it('sends idempotency key header', async () => {
    let capturedHeaders: Headers | null = null;

    server.use(
      rest.post('/api/orders', (req, res, ctx) => {
        capturedHeaders = req.headers;
        return res(ctx.status(200), ctx.json({ orderId: 'ORD-123' }));
      })
    );

    render(<CheckoutPage />, { wrapper: Wrapper });

    const placeOrderButton = screen.getByText('Place Order');
    await userEvent.click(placeOrderButton);

    await waitFor(() => {
      expect(capturedHeaders?.get('x-idempotency-key')).toBeTruthy();
    });
  });
});
```

## MSW Mock Setup

```typescript
// tests/mocks/handlers.ts
import { rest } from 'msw';

export const handlers = [
  // Auth
  rest.post('/api/auth/login', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        token: 'mock-token',
        user: {
          id: 'user-1',
          email: 'test@example.com',
          name: 'Test User',
          role: 'shopkeeper',
        },
      })
    );
  }),

  // Brands
  rest.get('/api/brands', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: 'brand-1',
          name: 'Premium Ice Cream',
          description: 'Luxury ice cream brand',
          logoUrl: 'https://example.com/logo.png',
        },
      ])
    );
  }),

  // Products
  rest.get('/api/products', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: 'prod-1',
          name: 'Vanilla Supreme',
          brandId: 'brand-1',
          price: 10.99,
        },
      ])
    );
  }),

  // Orders
  rest.post('/api/orders', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        orderId: 'ORD-12345',
        totalAmount: 100,
        status: 'pending',
      })
    );
  }),
];
```

```typescript
// tests/mocks/server.ts
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test DataTable.test.tsx

# Run integration tests only
npm test -- tests/integration
```

## Coverage Goals

- **Unit Tests**: 80%+ coverage for components and hooks
- **Integration Tests**: Cover critical user flows
- **E2E Tests**: Main user journeys (to be implemented with Playwright/Cypress)

## Best Practices

1. **Test Behavior, Not Implementation**
   - Focus on what users see and do
   - Avoid testing internal component state directly

2. **Use Semantic Queries**
   ```typescript
   // Good
   screen.getByRole('button', { name: /place order/i })
   screen.getByLabelText(/email address/i)
   
   // Avoid
   screen.getByTestId('submit-button')
   ```

3. **Mock External Dependencies**
   - Use MSW for API calls
   - Mock file uploads
   - Mock third-party services (Cloudinary, etc.)

4. **Test Accessibility**
   ```typescript
   expect(screen.getByRole('button')).toBeEnabled();
   expect(screen.getByLabelText('Email')).toHaveAccessibleDescription();
   ```

5. **Async Testing**
   ```typescript
   await waitFor(() => {
     expect(screen.getByText('Success')).toBeInTheDocument();
   });
   ```

## CI/CD Integration

```yaml
# .github/workflows/test.yml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm ci
      - run: npm test -- --coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

## Next Steps

1. Install testing dependencies
2. Set up Jest configuration
3. Implement unit tests for core components
4. Add integration tests for critical flows
5. Set up CI pipeline
6. Monitor coverage reports

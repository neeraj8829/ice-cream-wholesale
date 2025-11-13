import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AdminLayout } from "@/components/admin/AdminLayout";
import Login from "./pages/Login";
import Shop from "./pages/Shop";
import BrandProductsPage from "./pages/shop/BrandProductsPage";
import ProductDetailPage from "./pages/shop/ProductDetailPage";
import CartPage from "./pages/shop/CartPage";
import CheckoutPage from "./pages/shop/CheckoutPage";
import OrdersPage from "./pages/shop/OrdersPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import BrandsPage from "./pages/admin/BrandsPage";
import CategoriesPage from "./pages/admin/CategoriesPage";
import ProductsPage from "./pages/admin/ProductsPage";
import AdminOrdersPage from "./pages/admin/OrdersPage";
import ClientsPage from "./pages/admin/ClientsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider defaultTheme="light" storageKey="icecream-theme">
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              
              {/* Shopkeeper Routes */}
              <Route
                path="/shop"
                element={
                  <ProtectedRoute requireShopkeeper>
                    <Shop />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/shop/brands/:brandId"
                element={
                  <ProtectedRoute requireShopkeeper>
                    <BrandProductsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/shop/products/:productId"
                element={
                  <ProtectedRoute requireShopkeeper>
                    <ProductDetailPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/shop/cart"
                element={
                  <ProtectedRoute requireShopkeeper>
                    <CartPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/shop/checkout"
                element={
                  <ProtectedRoute requireShopkeeper>
                    <CheckoutPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/shop/orders"
                element={
                  <ProtectedRoute requireShopkeeper>
                    <OrdersPage />
                  </ProtectedRoute>
                }
              />
              
              {/* Admin Routes */}
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminLayout>
                      <Routes>
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="brands" element={<BrandsPage />} />
                        <Route path="categories" element={<CategoriesPage />} />
                        <Route path="products" element={<ProductsPage />} />
                        <Route path="orders" element={<AdminOrdersPage />} />
                        <Route path="clients" element={<ClientsPage />} />
                        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
                      </Routes>
                    </AdminLayout>
                  </ProtectedRoute>
                }
              />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TooltipProvider>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;

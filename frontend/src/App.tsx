import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { CategoryPage } from '@/pages/CategoryPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { AuthPage } from '@/pages/AuthPage';
import { SellerDashboard } from '@/pages/SellerDashboard';
import { SellerProducts } from '@/pages/SellerProducts';
import { AddProduct } from '@/pages/AddProduct';
import { OrdersPage } from '@/pages/OrdersPage';


// Protected Route for Seller
const SellerRoute = ({ children }: { children: React.ReactNode }) => {
  const user = localStorage.getItem('user');
  if (!user) return <Navigate to="/auth" />;

  const userData = JSON.parse(user);
  if (userData.role !== 'seller') return <Navigate to="/" />;

  return <>{children}</>;
};

// Layout wrapper for customer pages
const CustomerLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Header />
    {children}
    <Footer />
  </>
);

function App() {
  useEffect(() => {
    const token = localStorage.getItem('token');
    // Token handling can be expanded here if needed
  }, []);

  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Routes>
            {/* Auth Page */}
            <Route path="/auth" element={<AuthPage />} />

            {/* Seller Routes */}
            <Route
              path="/seller/dashboard"
              element={
                <SellerRoute>
                  <SellerDashboard />
                </SellerRoute>
              }
            />
            <Route
              path="/seller/products"
              element={
                <SellerRoute>
                  <SellerProducts />
                </SellerRoute>
              }
            />
            <Route
              path="/seller/add-product"
              element={
                <SellerRoute>
                  <AddProduct />
                </SellerRoute>
              }
            />

            {/* Customer Routes */}
            <Route
              path="/"
              element={
                <CustomerLayout>
                  <HomePage />
                </CustomerLayout>
              }
            />
            <Route
              path="/product/:id"
              element={
                <CustomerLayout>
                  <ProductDetailPage />
                </CustomerLayout>
              }
            />
            <Route
              path="/category/:slug"
              element={
                <CustomerLayout>
                  <CategoryPage />
                </CustomerLayout>
              }
            />
            <Route
              path="/cart"
              element={
                <CustomerLayout>
                  <CartPage />
                </CustomerLayout>
              }
            />

            <Route
              path="/orders"
              element={
                <CustomerLayout>
                  <OrdersPage />
                </CustomerLayout>
              }
            />
            <Route
              path="/checkout"
              element={
                <CustomerLayout>
                  <CheckoutPage />
                </CustomerLayout>
              }
            />

            {/* Redirect unknown routes to home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

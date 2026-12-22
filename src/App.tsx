import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from '@/src/context/StoreContext';
import { MainLayout } from '@/src/layouts/MainLayout';
import { HomePage } from '@/src/pages/Home/HomePage';

const AllSportsPage = React.lazy(() =>
  import('@/src/pages/Sports/AllSportsPage').then((m) => ({ default: m.AllSportsPage }))
);
const SportCategoryPage = React.lazy(() =>
  import('@/src/pages/Sports/SportCategoryPage').then((m) => ({ default: m.SportCategoryPage }))
);
const ProductsPage = React.lazy(() =>
  import('@/src/pages/Products/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailsPage = React.lazy(() =>
  import('@/src/pages/ProductDetails/ProductDetailsPage').then((m) => ({
    default: m.ProductDetailsPage,
  }))
);
const AudienceCollectionPage = React.lazy(() =>
  import('@/src/pages/Collection/AudienceCollectionPage').then((m) => ({
    default: m.AudienceCollectionPage,
  }))
);
const CustomSportswearPage = React.lazy(() =>
  import('@/src/pages/CustomSportswear/CustomSportswearPage').then((m) => ({
    default: m.CustomSportswearPage,
  }))
);
const TeamOrdersPage = React.lazy(() =>
  import('@/src/pages/TeamOrders/TeamOrdersPage').then((m) => ({ default: m.TeamOrdersPage }))
);
const CartPage = React.lazy(() =>
  import('@/src/pages/Cart/CartPage').then((m) => ({ default: m.CartPage }))
);
const CheckoutPage = React.lazy(() =>
  import('@/src/pages/Checkout/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const OrderStatusPage = React.lazy(() =>
  import('@/src/pages/OrderStatus/OrderStatusPage').then((m) => ({
    default: m.OrderStatusPage,
  }))
);
const WishlistPage = React.lazy(() =>
  import('@/src/pages/Wishlist/WishlistPage').then((m) => ({ default: m.WishlistPage }))
);
const AboutPage = React.lazy(() =>
  import('@/src/pages/About/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = React.lazy(() =>
  import('@/src/pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqPage = React.lazy(() =>
  import('@/src/pages/FAQ/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const AdminDashboardPage = React.lazy(() =>
  import('@/src/pages/Admin/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  }))
);
const NotFoundPage = React.lazy(() =>
  import('@/src/pages/NotFound/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-72 rounded-2xl bg-[#F4F6F8] border border-[#E5E5E5] animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

function IdleRoutePrefetch() {
  useEffect(() => {
    const prefetch = () => {
      void import('@/src/pages/Products/ProductsPage');
      void import('@/src/pages/Sports/AllSportsPage');
      void import('@/src/pages/CustomSportswear/CustomSportswearPage');
      void import('@/src/pages/Cart/CartPage');
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(prefetch, { timeout: 2000 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(prefetch, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <IdleRoutePrefetch />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/sports" element={<AllSportsPage />} />
              <Route path="/sports/:sportSlug" element={<SportCategoryPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:id" element={<ProductDetailsPage />} />
              <Route path="/categories" element={<ProductsPage />} />
              <Route path="/men" element={<AudienceCollectionPage audience="Men" />} />
              <Route path="/women" element={<AudienceCollectionPage audience="Women" />} />
              <Route path="/kids" element={<AudienceCollectionPage audience="Kids" />} />
              <Route path="/custom-sportswear" element={<CustomSportswearPage />} />
              <Route path="/team-orders" element={<TeamOrdersPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-status" element={<OrderStatusPage />} />
              <Route path="/order-status/:orderId" element={<OrderStatusPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </StoreProvider>
  );
}

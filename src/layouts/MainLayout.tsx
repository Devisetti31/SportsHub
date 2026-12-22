import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '@/src/components/layout/Navbar';
import { Footer } from '@/src/components/layout/Footer';
import { CartDrawer } from '@/src/components/cart/CartDrawer';
import { QuickViewModal } from '@/src/components/product/QuickViewModal';
import { ScrollProgressBar } from '@/src/components/common/ScrollProgressBar';
import { ScrollToTopButton } from '@/src/components/common/ScrollToTopButton';
import { ToastContainer } from '@/src/components/common/ToastContainer';

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#171717]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTopButton />
      <CartDrawer />
      <QuickViewModal />
      <ToastContainer />
    </div>
  );
};

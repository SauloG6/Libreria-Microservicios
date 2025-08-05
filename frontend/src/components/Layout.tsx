'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import { CartDrawer } from './CartDrawer';

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export default function Layout({ 
  children, 
  className = ''
}: LayoutProps) {
  const pathname = usePathname();
  
  // Páginas que no deben mostrar header/footer
  const authPages = ['/auth/login', '/auth/register'];
  const shouldShowHeaderFooter = !authPages.includes(pathname);

  if (!shouldShowHeaderFooter) {
    return <>{children}</>;
  }

  return (
    <div className={`app-layout ${className}`}>
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { ShoppingCart, Menu, X, BookOpen, User, LogOut, Home, Package, Users, MessageSquare, FileText } from 'lucide-react';

interface HeaderProps {
  className?: string;
}

export default function Header({ className = '' }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { items } = useCart();
  const router = useRouter();
  const pathname = usePathname();

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path: string) => {
    return pathname === path || pathname.startsWith(path + '/');
  };

  const getNavigationLinks = () => {
    if (!user) {
      return [
        { href: '/', label: 'Inicio', icon: Home },
        { href: '/auth/login', label: 'Iniciar Sesión', icon: User },
        { href: '/auth/register', label: 'Registrarse', icon: User },
      ];
    }

    const baseLinks = [
      { href: '/', label: 'Inicio', icon: Home },
    ];

    if (user.role === 'ADMIN') {
      return [
        ...baseLinks,
        { href: '/admin/dashboard', label: 'Dashboard Admin', icon: Home },
        { href: '/admin/products', label: 'Productos', icon: Package },
        { href: '/admin/users', label: 'Usuarios', icon: Users },
        { href: '/admin/orders', label: 'Pedidos', icon: FileText },
      ];
    } else {
      return [
        ...baseLinks,
        { href: '/cliente/dashboard', label: 'Mi Dashboard', icon: Home },
        { href: '/cliente/products', label: 'Catálogo', icon: Package },
        { href: '/cliente/orders', label: 'Mis Pedidos', icon: FileText },
        { href: '/cliente/chat', label: 'Soporte', icon: MessageSquare },
      ];
    }
  };

  const navigationLinks = getNavigationLinks();

  return (
    <header className={`app-header ${className}`}>
      <div className="header-container">
        {/* Logo */}
        <Link href="/" className="header-logo">
          <div className="header-logo-icon">
            <BookOpen size={18} />
          </div>
          <span>Librería Digital</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="header-nav">
          <ul className="nav-links">
            {navigationLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`nav-link ${isActivePath(link.href) ? 'active' : ''}`}
                  >
                    <IconComponent size={16} />
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* User Actions */}
          <div className="flex items-center gap-2">
            {user && user.role === 'CLIENTE' && (
              <button className="cart-button" onClick={() => {
                // Esta función será manejada por el CartDrawer
                const event = new CustomEvent('toggleCart');
                window.dispatchEvent(event);
              }}>
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="cart-badge">{totalItems}</span>
                )}
              </button>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  Hola, {user.firstName}
                </span>
                <button
                  onClick={handleLogout}
                  className="nav-button flex items-center gap-1"
                >
                  <LogOut size={16} />
                  Salir
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/auth/login" className="nav-button">
                  Iniciar Sesión
                </Link>
                <Link href="/auth/register" className="nav-button primary">
                  Registrarse
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            <ul className="mobile-nav-links">
              {navigationLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`mobile-nav-link ${isActivePath(link.href) ? 'active' : ''}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <IconComponent size={16} />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              
              {user && (
                <li>
                  <button
                    onClick={handleLogout}
                    className="mobile-nav-link w-full text-left flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Cerrar Sesión
                  </button>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

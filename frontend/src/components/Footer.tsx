'use client';

import Link from 'next/link';
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  className?: string;
}

export default function Footer({ className = '' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`app-footer ${className}`}>
      <div className="footer-container">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="header-logo-icon" style={{ width: '24px', height: '24px' }}>
              <BookOpen size={14} />
            </div>
            <span className="text-sm font-medium text-gray-700">Librería Digital</span>
          </div>
          <div className="footer-text">
            © {currentYear} Librería Digital. Todos los derechos reservados.
          </div>
        </div>

        <ul className="footer-links">
          <li>
            <Link href="/about" className="footer-link flex items-center gap-1">
              <Mail size={14} />
              Contacto
            </Link>
          </li>
          <li>
            <Link href="/privacy" className="footer-link flex items-center gap-1">
              <Phone size={14} />
              Soporte
            </Link>
          </li>
          <li>
            <Link href="/terms" className="footer-link flex items-center gap-1">
              <MapPin size={14} />
              Ubicación
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

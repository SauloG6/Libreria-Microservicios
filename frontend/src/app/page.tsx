'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader, BookOpen, Users, ShoppingCart, BarChart3 } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        if (user.role === 'ADMIN') {
          router.push('/admin/dashboard');
        } else if (user.role === 'CLIENTE') {
          router.push('/cliente/dashboard');
        }
      }
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Redirigiendo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Hero Section */}
      <div className="text-center py-16">
        <div className="header-logo-icon mx-auto mb-6" style={{ width: '80px', height: '80px' }}>
          <BookOpen size={40} />
        </div>
        <h1 className="page-title mb-4">Bienvenido a Librería Digital</h1>
        <p className="page-subtitle mb-8 max-w-2xl mx-auto">
          Tu plataforma digital para descubrir, comprar y gestionar libros. 
          Una experiencia moderna basada en microservicios.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth/login" className="btn btn-primary btn-lg">
            Iniciar Sesión
          </Link>
          <Link href="/auth/register" className="btn btn-secondary btn-lg">
            Crear Cuenta
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 py-16">
        <div className="card text-center">
          <div className="card-content">
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="card-title mb-2">Catálogo Digital</h3>
            <p className="text-gray-600">
              Explora nuestra amplia colección de libros digitales organizados por categorías.
            </p>
          </div>
        </div>

        <div className="card text-center">
          <div className="card-content">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="card-title mb-2">Gestión de Usuarios</h3>
            <p className="text-gray-600">
              Sistema completo de roles para administradores y clientes con funciones específicas.
            </p>
          </div>
        </div>

        <div className="card text-center">
          <div className="card-content">
            <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="card-title mb-2">Analytics Avanzado</h3>
            <p className="text-gray-600">
              Herramientas de análisis para administradores con estadísticas en tiempo real.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="card bg-gray-900 text-white text-center">
        <div className="card-content py-12">
          <h2 className="text-2xl font-bold mb-4">¿Listo para comenzar?</h2>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">
            Únete a nuestra plataforma y descubre una nueva forma de gestionar tu biblioteca digital.
          </p>
          <Link href="/auth/register" className="btn btn-primary btn-lg">
            Crear Cuenta Gratuita
          </Link>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { 
  ShoppingCart, 
  FileText, 
  MessageSquare, 
  User,
  Package,
  TrendingUp,
  Clock,
  CreditCard,
} from 'lucide-react';

export default function ClienteDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'CLIENTE')) {
      router.push('/auth/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user || user.role !== 'CLIENTE') {
    return null;
  }

  const stats = [
    {
      name: 'Pedidos Totales',
      value: '12',
      change: '+2 este mes',
      icon: ShoppingCart,
      color: 'text-blue-600',
    },
    {
      name: 'Facturas',
      value: '8',
      change: '3 pendientes',
      icon: FileText,
      color: 'text-green-600',
    },
    {
      name: 'Total Gastado',
      value: '€1,234',
      change: '+€234 este mes',
      icon: CreditCard,
      color: 'text-purple-600',
    },
    {
      name: 'Consultas',
      value: '5',
      change: '1 sin respuesta',
      icon: MessageSquare,
      color: 'text-yellow-600',
    },
  ];

  const quickActions = [
    {
      name: 'Explorar Productos',
      description: 'Descubre nuestro catálogo',
      href: '/cliente/products',
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      name: 'Mis Pedidos',
      description: 'Ver historial de pedidos',
      href: '/cliente/orders',
      icon: ShoppingCart,
      color: 'bg-green-500',
    },
    {
      name: 'Mis Facturas',
      description: 'Gestionar facturas',
      href: '/cliente/invoices',
      icon: FileText,
      color: 'bg-purple-500',
    },
    {
      name: 'Soporte',
      description: 'Contactar con soporte',
      href: '/cliente/chat',
      icon: MessageSquare,
      color: 'bg-yellow-500',
    },
    {
      name: 'Mi Perfil',
      description: 'Actualizar información',
      href: '/cliente/profile',
      icon: User,
      color: 'bg-gray-500',
    },
  ];

  const recentOrders = [
    {
      id: 'ORD-001',
      product: 'JavaScript: The Good Parts',
      date: '2024-01-15',
      status: 'Entregado',
      amount: '€29.99',
      statusColor: 'text-green-600 bg-green-100',
    },
    {
      id: 'ORD-002',
      product: 'Clean Code',
      date: '2024-01-12',
      status: 'En tránsito',
      amount: '€39.99',
      statusColor: 'text-blue-600 bg-blue-100',
    },
    {
      id: 'ORD-003',
      product: 'Design Patterns',
      date: '2024-01-10',
      status: 'Procesando',
      amount: '€45.99',
      statusColor: 'text-yellow-600 bg-yellow-100',
    },
  ];

  const recommendations = [
    {
      id: 1,
      title: 'The Pragmatic Programmer',
      author: 'David Thomas',
      price: '€34.99',
      image: '/placeholder-book.jpg',
    },
    {
      id: 2,
      title: 'You Don\'t Know JS',
      author: 'Kyle Simpson',
      price: '€28.99',
      image: '/placeholder-book.jpg',
    },
    {
      id: 3,
      title: 'Refactoring',
      author: 'Martin Fowler',
      price: '€42.99',
      image: '/placeholder-book.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Mi Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            Bienvenido de vuelta, {user.firstName} {user.lastName}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd>
                      <div className="text-2xl font-semibold text-gray-900">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-500">
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Acciones Rápidas
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickActions.map((action) => (
                    <a
                      key={action.name}
                      href={action.href}
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className={`flex-shrink-0 w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                        <action.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-sm font-medium text-gray-900">
                          {action.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {action.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Pedidos Recientes
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-gray-900">
                          {order.product}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Pedido {order.id} • {order.date}
                        </p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${order.statusColor}`}>
                          {order.status}
                        </span>
                        <span className="text-sm font-medium text-gray-900">
                          {order.amount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recomendado para ti
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recommendations.map((book) => (
                    <div key={book.id} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-16 h-20 bg-gray-200 rounded-md flex items-center justify-center">
                        <Package className="h-8 w-8 text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {book.title}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {book.author}
                        </p>
                        <p className="text-sm font-medium text-primary-600 mt-1">
                          {book.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <a
                    href="/cliente/products"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    Ver más productos
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

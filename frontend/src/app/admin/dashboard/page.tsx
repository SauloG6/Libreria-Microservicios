'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { 
  Users, 
  Package, 
  FileText, 
  MessageSquare, 
  Settings,
  TrendingUp,
  DollarSign,
  Activity,
  AlertCircle,
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'ADMIN')) {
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

  if (!user || user.role !== 'ADMIN') {
    return null;
  }

  const stats = [
    {
      name: 'Total Usuarios',
      value: '1,234',
      change: '+12%',
      changeType: 'increase',
      icon: Users,
    },
    {
      name: 'Productos',
      value: '567',
      change: '+3%',
      changeType: 'increase',
      icon: Package,
    },
    {
      name: 'Facturas',
      value: '89',
      change: '+23%',
      changeType: 'increase',
      icon: FileText,
    },
    {
      name: 'Ingresos',
      value: '€45,231',
      change: '+15%',
      changeType: 'increase',
      icon: DollarSign,
    },
  ];

  const quickActions = [
    {
      name: 'Gestionar Usuarios',
      description: 'Administrar cuentas de usuario',
      href: '/admin/users',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Productos',
      description: 'Gestionar catálogo de productos',
      href: '/admin/products',
      icon: Package,
      color: 'bg-green-500',
    },
    {
      name: 'Facturas',
      description: 'Ver y gestionar facturas',
      href: '/admin/invoices',
      icon: FileText,
      color: 'bg-purple-500',
    },
    {
      name: 'Chat',
      description: 'Atender consultas de clientes',
      href: '/admin/chat',
      icon: MessageSquare,
      color: 'bg-yellow-500',
    },
    {
      name: 'Configuración',
      description: 'Configuración del sistema',
      href: '/admin/settings',
      icon: Settings,
      color: 'bg-gray-500',
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'user',
      message: 'Nuevo usuario registrado: juan.perez@email.com',
      timestamp: '2 minutos',
      icon: Users,
    },
    {
      id: 2,
      type: 'order',
      message: 'Nueva factura generada #INV-001',
      timestamp: '5 minutos',
      icon: FileText,
    },
    {
      id: 3,
      type: 'chat',
      message: 'Nueva consulta en el chat',
      timestamp: '8 minutos',
      icon: MessageSquare,
    },
    {
      id: 4,
      type: 'product',
      message: 'Producto actualizado: Libro de JavaScript',
      timestamp: '15 minutos',
      icon: Package,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Panel de Administración
          </h1>
          <p className="mt-2 text-gray-600">
            Bienvenido, {user.firstName} {user.lastName}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {stat.value}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                        <TrendingUp className="h-4 w-4 flex-shrink-0" />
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
          <div className="lg:col-span-2">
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
          </div>

          {/* Recent Activity */}
          <div>
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Actividad Reciente
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start">
                      <div className="flex-shrink-0">
                        <activity.icon className="h-5 w-5 text-gray-400" />
                      </div>
                      <div className="ml-3 flex-1">
                        <p className="text-sm text-gray-900">
                          {activity.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Hace {activity.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

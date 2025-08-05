'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

interface ServiceStatus {
  name: string;
  url: string;
  port: string;
  status: 'online' | 'offline' | 'checking';
  description: string;
}

export default function SystemStatusPage() {
  const [services, setServices] = useState<ServiceStatus[]>([
    {
      name: 'Auth Service',
      url: 'http://localhost:3010/api/auth/health',
      port: '3010',
      status: 'checking',
      description: 'Autenticación y gestión de usuarios'
    },
    {
      name: 'Product Service',
      url: 'http://localhost:3020/api/products/health',
      port: '3020',
      status: 'checking',
      description: 'Catálogo de productos y libros'
    },
    {
      name: 'Invoice Service',
      url: 'http://localhost:3030/api/health',
      port: '3030',
      status: 'checking',
      description: 'Gestión de facturas y pagos'
    },
    {
      name: 'Chat Service',
      url: 'http://localhost:3040/api/health',
      port: '3040',
      status: 'checking',
      description: 'Sistema de mensajería y soporte'
    }
  ]);

  const [stats, setStats] = useState({
    totalUsers: 3,
    totalProducts: 0,
    totalInvoices: 2,
    totalMessages: 2
  });

  useEffect(() => {
    checkServices();
    fetchStats();
  }, []);

  const checkServices = async () => {
    const updatedServices = await Promise.all(
      services.map(async (service) => {
        try {
          const response = await fetch(service.url);
          return {
            ...service,
            status: response.ok ? 'online' as const : 'offline' as const
          };
        } catch (error) {
          return {
            ...service,
            status: 'offline' as const
          };
        }
      })
    );
    
    setServices(updatedServices);
  };

  const fetchStats = async () => {
    try {
      // Obtener productos
      const productsResponse = await fetch('http://localhost:3020/api/products');
      const productsData = await productsResponse.json();
      
      if (productsData.success) {
        setStats(prev => ({
          ...prev,
          totalProducts: productsData.products.length
        }));
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case 'offline':
        return <XCircle className="h-6 w-6 text-red-500" />;
      default:
        return <Clock className="h-6 w-6 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-100 text-green-800';
      case 'offline':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🚀 Sistema de Librería - Microservicios
          </h1>
          <p className="text-lg text-gray-600">
            Panel de estado y pruebas del sistema
          </p>
        </div>

        {/* Credenciales */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-blue-900 mb-4">
            🔑 Credenciales para Probar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">👨‍💼 Administrador</h3>
              <p className="text-sm text-gray-600 mt-1">
                📧 admin@libreria.com<br/>
                🔑 admin123
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">👤 Cliente</h3>
              <p className="text-sm text-gray-600 mt-1">
                📧 cliente@libreria.com<br/>
                🔑 cliente123
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">🧪 Usuario Test</h3>
              <p className="text-sm text-gray-600 mt-1">
                📧 test@test.com<br/>
                🔑 123456
              </p>
            </div>
          </div>
        </div>

        {/* Estado de Servicios */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              📊 Estado de Microservicios
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {services.map((service, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{service.name}</h3>
                    {getStatusIcon(service.status)}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">:{service.port}</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(service.status)}`}>
                      {service.status === 'online' ? 'En línea' : 
                       service.status === 'offline' ? 'Fuera de línea' : 'Verificando...'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              📈 Estadísticas del Sistema
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{stats.totalUsers}</div>
                <div className="text-sm text-gray-600">Usuarios Registrados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{stats.totalProducts}</div>
                <div className="text-sm text-gray-600">Productos Disponibles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">{stats.totalInvoices}</div>
                <div className="text-sm text-gray-600">Facturas Simuladas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600">{stats.totalMessages}</div>
                <div className="text-sm text-gray-600">Mensajes de Chat</div>
              </div>
            </div>
          </div>
        </div>

        {/* Enlaces de Prueba */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              🔗 Enlaces de Prueba
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Frontend</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="/auth/login" className="text-blue-600 hover:text-blue-800 underline">
                      📝 Página de Login
                    </a>
                  </li>
                  <li>
                    <a href="/admin/dashboard" className="text-blue-600 hover:text-blue-800 underline">
                      👨‍💼 Dashboard Administrador
                    </a>
                  </li>
                  <li>
                    <a href="/cliente/dashboard" className="text-blue-600 hover:text-blue-800 underline">
                      👤 Dashboard Cliente
                    </a>
                  </li>
                  <li>
                    <a href="/admin/products" className="text-blue-600 hover:text-blue-800 underline">
                      📚 Gestión de Productos (Admin)
                    </a>
                  </li>
                  <li>
                    <a href="/cliente/products" className="text-blue-600 hover:text-blue-800 underline">
                      🛒 Catálogo de Productos (Cliente)
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">APIs (Endpoints)</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <code className="bg-gray-100 px-2 py-1 rounded">GET /api/auth/health</code>
                    <span className="ml-2 text-gray-600">- Estado Auth Service</span>
                  </li>
                  <li>
                    <code className="bg-gray-100 px-2 py-1 rounded">GET /api/products</code>
                    <span className="ml-2 text-gray-600">- Lista de productos</span>
                  </li>
                  <li>
                    <code className="bg-gray-100 px-2 py-1 rounded">GET /api/invoices</code>
                    <span className="ml-2 text-gray-600">- Lista de facturas</span>
                  </li>
                  <li>
                    <code className="bg-gray-100 px-2 py-1 rounded">GET /api/messages</code>
                    <span className="ml-2 text-gray-600">- Mensajes de chat</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Acciones */}
        <div className="mt-8 text-center">
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 mr-4"
          >
            🔄 Actualizar Estado
          </button>
          <a
            href="/auth/login"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 inline-block"
          >
            🚀 Empezar a Probar
          </a>
        </div>
      </div>
    </div>
  );
}

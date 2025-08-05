'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/lib/api';
import AuthLayout from '@/components/AuthLayout';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const result = await authApi.login({ email, password });
      
      if (result.success) {
        setMessage(`✅ Login exitoso! Bienvenido ${result.user?.name} (${result.user?.role})`);
        
        // Llamar al contexto de auth para guardar el usuario y redirigir
        if (result.user && result.token) {
          // Simular la estructura que espera useAuth
          const authUser = {
            id: result.user.id.toString(),
            firstName: result.user.name.split(' ')[0] || '',
            lastName: result.user.name.split(' ').slice(1).join(' ') || '',
            email: result.user.email,
            phone: '',
            role: result.user.role as 'ADMIN' | 'CLIENTE',
            status: 'ACTIVE' as const,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          
          // Guardar en localStorage
          localStorage.setItem('token', result.token);
          localStorage.setItem('user', JSON.stringify(authUser));
          
          // Redirigir según el rol
          setTimeout(() => {
            if (result.user?.role === 'ADMIN') {
              window.location.href = '/admin/dashboard';
            } else {
              window.location.href = '/cliente/dashboard';
            }
          }, 1500);
        }
      } else {
        setMessage(`❌ ${result.message}`);
      }
    } catch (error) {
      console.error('Error en login:', error);
      setMessage('❌ Error de conexión');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout 
      title="Iniciar Sesión" 
      subtitle="Ingresa tus credenciales para continuar"
    >
      {/* Mensaje de estado */}
      {message && (
        <div className={`mb-6 p-4 rounded-lg text-sm font-medium ${
          message.includes('✅') 
            ? 'bg-green-50 text-green-700 border border-green-200' 
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message}
        </div>
      )}
      
      {/* Formulario */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Campo Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
            Correo Electrónico
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
            placeholder="ejemplo@correo.com"
            required
          />
        </div>

        {/* Campo Contraseña */}
        <div>
          <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
            placeholder="Ingresa tu contraseña"
            required
          />
        </div>

        {/* Botón de Login */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Iniciando sesión...
            </div>
          ) : (
            'Iniciar Sesión'
          )}
        </button>
      </form>

      {/* Enlaces adicionales */}
      <div className="mt-8 text-center">
        <Link 
          href="/auth/register" 
          className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
        >
          ¿No tienes cuenta? Regístrate aquí
        </Link>
      </div>
    </AuthLayout>
  );
}

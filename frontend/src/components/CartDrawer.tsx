'use client';

import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';
import { ShoppingCart, Plus, Minus, Trash2, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Escuchar el evento personalizado para abrir/cerrar el carrito
  useEffect(() => {
    const handleToggleCart = () => {
      setIsOpen(prev => !prev);
    };

    window.addEventListener('toggleCart', handleToggleCart);
    return () => window.removeEventListener('toggleCart', handleToggleCart);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleCheckout = async () => {
    if (!user) {
      alert('Debes iniciar sesión para procesar el pedido');
      return;
    }

    setIsCheckingOut(true);
    
    // Simular proceso de checkout
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Crear una factura simulada
      const invoice = {
        id: `INV-${Date.now()}`,
        userId: user.id,
        userName: `${user.firstName} ${user.lastName}`,
        items: items,
        total: totalPrice,
        status: 'pending',
        date: new Date().toISOString()
      };

      console.log('Factura creada:', invoice);
      alert(`¡Pedido procesado exitosamente!\n\nFactura: ${invoice.id}\nTotal: €${totalPrice.toFixed(2)}\n\nEstado: Pendiente de pago`);
      
      clearCart();
      handleClose();
    } catch (error) {
      alert('Error al procesar el pedido. Inténtalo de nuevo.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={handleClose} />
      
      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-semibold flex items-center">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Carrito ({totalItems})
            </h2>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Tu carrito está vacío</p>
                <p className="text-sm text-gray-500 mt-2">
                  Agrega algunos productos para comenzar
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-medium text-sm">{item.title}</h3>
                        <p className="text-xs text-gray-600">por {item.author}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-100 rounded"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-gray-100 rounded"
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-sm">€{(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-xs text-gray-500">€{item.price} c/u</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total:</span>
                <span className="font-bold text-lg">€{totalPrice.toFixed(2)}</span>
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCheckingOut ? 'Procesando...' : 'Procesar Pedido'}
                </button>
                
                <button
                  onClick={clearCart}
                  className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300"
                >
                  Vaciar Carrito
                </button>
              </div>

              {!user && (
                <p className="text-xs text-gray-600 text-center">
                  Debes iniciar sesión para procesar el pedido
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

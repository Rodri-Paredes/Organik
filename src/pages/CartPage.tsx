import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useEffect } from 'react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <ShoppingBag className="h-16 w-16 sm:h-24 sm:w-24 text-gray-300 mx-auto mb-4 sm:mb-6" />
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
            Tu carrito está vacío
          </h2>
          <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">
            Añade productos para comenzar tu compra
          </p>
          <Link
            to="/productos"
            className="inline-block bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-green-700 transition active:scale-95 text-sm sm:text-base"
          >
            Explorar Productos
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8"
        >
          Carrito de Compras
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {cart.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 sm:p-6 border-b last:border-b-0 hover:bg-gray-50 transition"
                >
                  <div className="flex gap-3 sm:gap-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 sm:w-24 sm:h-24 object-cover rounded-lg flex-shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-semibold text-gray-900 line-clamp-2">
                            {item.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-500">{item.category}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 flex-shrink-0"
                          title="Eliminar"
                        >
                          <Trash2 className="h-4 w-4 sm:h-5 sm:w-5" />
                        </button>
                      </div>

                      <div className="flex justify-between items-center mt-4 gap-2 sm:gap-4">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 sm:p-2 hover:bg-gray-100 active:scale-95 transition"
                            title="Decrementar"
                          >
                            <Minus className="h-3 w-3 sm:h-4 sm:w-4" />
                          </button>
                          <span className="px-2 sm:px-4 py-1.5 sm:py-2 border-x border-gray-300 text-sm sm:text-base font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 sm:p-2 hover:bg-gray-100 active:scale-95 transition"
                            title="Incrementar"
                          >
                            <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                          </button>
                        </div>

                        <span className="text-lg sm:text-xl font-bold text-white flex-shrink-0">
                          €{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <button
              onClick={clearCart}
              className="mt-3 sm:mt-4 text-red-600 hover:text-red-700 font-medium text-sm sm:text-base"
            >
              Vaciar Carrito
            </button>
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-md p-6 lg:sticky lg:top-24"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
                Resumen del Pedido
              </h2>

              <div className="space-y-3 sm:space-y-4 mb-6">
                <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                  <span>Subtotal</span>
                  <span>€{getTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                  <span>Envío</span>
                  <span className="text-white font-medium">Gratis</span>
                </div>
                <div className="border-t pt-3 sm:pt-4 flex justify-between text-lg sm:text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-green-600">€{getTotal().toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => alert('¡Funcionalidad de pago en desarrollo!')}
                className="w-full bg-green-600 text-white py-3 sm:py-4 rounded-full font-semibold hover:bg-green-700 transition active:scale-95 mb-3 sm:mb-4 text-sm sm:text-base"
              >
                Proceder al Pago
              </button>

              <Link
                to="/productos"
                className="block text-center text-green-600 hover:text-green-700 font-medium text-sm sm:text-base"
              >
                Continuar Comprando
              </Link>

              <div className="mt-6 p-3 sm:p-4 bg-green-50 rounded-lg">
                <p className="text-xs sm:text-sm text-green-800">
                  <strong>Envío gratis</strong> en todos los pedidos
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

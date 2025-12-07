import { Link } from 'react-router-dom';
import { ShoppingCart, Leaf, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Navbar() {
  const { getItemCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-black shadow-md sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <Leaf className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
            <span className="text-xl sm:text-2xl font-bold text-white">Organik</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1 lg:space-x-8">
            <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">
              Inicio
            </Link>
            <Link to="/productos" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">
              Productos
            </Link>
            <Link to="/nosotros" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">
              Nosotros
            </Link>
            <Link to="/contacto" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">
              Contacto
            </Link>
            <Link to="/carrito" className="relative ml-2">
              <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 text-gray-300 hover:text-white transition" />
              {getItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                  {getItemCount()}
                </span>
              )}
            </Link>
          </div>

          <button
            className="md:hidden flex-shrink-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-gray-800 shadow-lg">
          <div className="px-4 sm:px-6 py-4 space-y-2">
            <Link
              to="/"
              className="block text-gray-300 hover:text-white hover:bg-gray-900 px-3 py-2 rounded-md transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link
              to="/productos"
              className="block text-gray-300 hover:text-white hover:bg-gray-900 px-3 py-2 rounded-md transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Productos
            </Link>
            <Link
              to="/nosotros"
              className="block text-gray-300 hover:text-white hover:bg-gray-900 px-3 py-2 rounded-md transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Nosotros
            </Link>
            <Link
              to="/contacto"
              className="block text-gray-300 hover:text-white hover:bg-gray-900 px-3 py-2 rounded-md transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Contacto
            </Link>
            <Link
              to="/carrito"
              className="flex items-center text-gray-300 hover:text-white hover:bg-gray-900 px-3 py-2 rounded-md transition font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Carrito ({getItemCount()})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

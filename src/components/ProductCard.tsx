import { motion } from 'framer-motion';
import { ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-gray-900 rounded-3xl overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-800"
    >
      <Link to={`/producto/${product.id}`}>
        <div className="relative overflow-hidden bg-black h-64 sm:h-80">
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-white text-black px-3 py-1 rounded-full text-xs font-bold">
              NATURAL
            </span>
          </div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex justify-between items-center">
              <span className="bg-white/95 backdrop-blur text-black px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg">
                {product.category}
              </span>
              <div className="bg-white/95 backdrop-blur p-2 rounded-full">
                <Eye className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-gray-300 transition">
            {product.name}
          </h3>
          <p className="text-gray-400 text-xs sm:text-sm mb-4 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-gray-800">
            <div>
              <p className="text-xs text-gray-500 mb-1">Precio</p>
              <span className="text-2xl sm:text-3xl font-bold text-white">
                ${product.price.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              className="bg-white text-black px-4 py-3 rounded-xl hover:bg-gray-200 transition active:scale-95 transform duration-200 shadow-lg hover:shadow-xl flex items-center gap-2 text-sm font-semibold"
              title="Añadir al carrito"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Añadir</span>
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

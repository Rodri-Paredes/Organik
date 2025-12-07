import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingCart, ArrowLeft, Check, Leaf } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Producto no encontrado</h2>
          <Link to="/productos" className="text-white hover:text-gray-300">
            Volver a productos
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/productos"
          className="inline-flex items-center text-white hover:text-gray-300 mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Volver a productos
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <span className="inline-block bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 w-fit">
              {product.category}
            </span>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>

            <p className="text-xl text-gray-600 mb-6">{product.description}</p>

            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 mb-8 border border-gray-700">
              <p className="text-sm text-gray-600 mb-2">Precio especial</p>
              <span className="text-5xl font-bold text-white">
                ${product.price.toFixed(2)}
              </span>
              <div className="flex gap-3 mt-4">
                <span className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-green-600 border border-green-200">
                  ✓ Envío Gratis
                </span>
                <span className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-green-600 border border-green-200">
                  ✓ Garantía 30 días
                </span>
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Leaf className="h-5 w-5 mr-2 text-white" />
                Beneficios
              </h3>
              <ul className="space-y-2">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-white mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Ingredientes Naturales
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ingredient, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <label className="text-gray-700 font-medium">Cantidad:</label>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-gray-300">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 ${
                added
                  ? 'bg-gradient-to-r from-green-700 to-green-800 text-white'
                  : 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800'
              }`}
            >
              {added ? (
                <>
                  <Check className="h-6 w-6" />
                  ¡Añadido al Carrito!
                </>
              ) : (
                <>
                  <ShoppingCart className="h-6 w-6" />
                  Añadir al Carrito
                </>
              )}
            </button>
            
            <div className="mt-8 bg-gray-50 rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-4">¿Por qué elegirnos?</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="h-4 w-4 text-white mr-2 flex-shrink-0" />
                  Certificación orgánica internacional
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="h-4 w-4 text-white mr-2 flex-shrink-0" />
                  Dermatológicamente testado
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="h-4 w-4 text-white mr-2 flex-shrink-0" />
                  Resultados visibles en 2 semanas
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="h-4 w-4 text-white mr-2 flex-shrink-0" />
                  Envío gratuito en compras superiores a $50
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

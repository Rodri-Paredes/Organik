import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState<'all' | 'low' | 'mid' | 'high'>('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesPrice = true;
    if (priceRange === 'low') matchesPrice = product.price < 15;
    if (priceRange === 'mid') matchesPrice = product.price >= 15 && product.price < 25;
    if (priceRange === 'high') matchesPrice = product.price >= 25;
    
    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-black">
      <div className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white py-20 overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
          >
            Colección Premium
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl sm:text-2xl text-gray-400"
          >
            Descubre la excelencia en cosmética natural certificada
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex items-center gap-4 text-gray-400"
          >
            <span className="text-sm">✓ Certificado Orgánico</span>
            <span className="text-sm">✓ Cruelty Free</span>
            <span className="text-sm">✓ Vegano</span>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <div className="bg-gray-900 rounded-3xl shadow-lg p-6 mb-6 border border-gray-800">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal className="h-5 w-5 text-white" />
              <h3 className="font-bold text-white">Filtros Avanzados</h3>
            </div>
            
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Buscar productos por nombre o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black border-2 border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-white mb-3">Categorías</label>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-5 py-2.5 rounded-full font-medium transition-all ${
                      selectedCategory === category
                        ? 'bg-white text-black shadow-lg scale-105'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-3">Rango de Precio</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setPriceRange('all')}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all ${
                    priceRange === 'all'
                      ? 'bg-white text-black shadow-lg'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setPriceRange('low')}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all ${
                    priceRange === 'low'
                      ? 'bg-white text-black shadow-lg'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  Menos de $15
                </button>
                <button
                  onClick={() => setPriceRange('mid')}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all ${
                    priceRange === 'mid'
                      ? 'bg-white text-black shadow-lg'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  $15 - $25
                </button>
                <button
                  onClick={() => setPriceRange('high')}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all ${
                    priceRange === 'high'
                      ? 'bg-white text-black shadow-lg'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  $25 o más
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center mb-4">
            <p className="text-gray-400">
              <span className="font-bold text-white">{filteredProducts.length}</span> productos encontrados
            </p>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-gray-900 rounded-3xl shadow-lg p-12 text-center border border-gray-800"
          >
            <div className="max-w-md mx-auto">
              <div className="bg-gray-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                No encontramos productos
              </h3>
              <p className="text-gray-400 mb-6">
                No hay productos que coincidan con tus criterios de búsqueda. Intenta con otros filtros.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('Todos');
                  setPriceRange('all');
                }}
                className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
              >
                Limpiar Filtros
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

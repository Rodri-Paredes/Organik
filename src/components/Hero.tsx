import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Leaf, Heart } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Sparkles className="h-6 w-6 text-white" />
              <span className="text-white font-medium">100% Natural y Orgánico</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Ciencia Natural
              <span className="block text-gray-400">Resultados Visibles</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-8 leading-relaxed">
              Fórmulas avanzadas con ingredientes certificados 100% naturales.
              Cosméticos de lujo desarrollados por expertos que respetan tu piel
              y el medio ambiente. Belleza consciente con resultados comprobados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/productos"
                className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition text-center"
              >
                Explorar Productos
              </Link>
              <Link
                to="/nosotros"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-900 transition text-center"
              >
                Nuestra Historia
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-10 sm:mt-12">
              <div className="text-center">
                <div className="bg-gray-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs sm:text-sm text-gray-400 font-medium">100% Natural</p>
              </div>
              <div className="text-center">
                <div className="bg-gray-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs sm:text-sm text-gray-400 font-medium">Hecho a Mano</p>
              </div>
              <div className="text-center">
                <div className="bg-gray-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs sm:text-sm text-gray-400 font-medium">Cruelty Free</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop"
                alt="Cosmética Natural"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent"></div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-gray-900 rounded-2xl shadow-xl p-6 border border-gray-800"
            >
              <p className="text-3xl font-bold text-white">+1000</p>
              <p className="text-gray-400 text-sm">Clientes Felices</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute top-20 right-20 w-72 h-72 bg-gray-800 rounded-full mix-blend-lighten filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-gray-700 rounded-full mix-blend-lighten filter blur-3xl opacity-30 animate-pulse delay-700"></div>
    </div>
  );
}

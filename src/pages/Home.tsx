import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Certifications from '../components/Certifications';
import Ingredients from '../components/Ingredients';
import Science from '../components/Science';
import { products, testimonials } from '../data/products';
import { Star, Quote } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <Hero />

      <Certifications />

      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Productos Destacados
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Descubre nuestra selección de productos más populares
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <Link
              to="/productos"
              className="inline-block bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-gray-200 transition active:scale-95"
            >
              Ver Todos los Productos
            </Link>
          </div>
        </div>
      </section>

      <Ingredients />

      <Science />

      <section className="py-16 sm:py-20 bg-black border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <p className="text-lg sm:text-xl text-gray-400">
              Miles de personas confían en Organik
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 sm:p-8 relative border border-gray-800"
              >
                <Quote className="h-8 sm:h-12 w-8 sm:w-12 text-gray-700 absolute top-3 sm:top-4 right-3 sm:right-4" />
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic text-sm sm:text-base">"{testimonial.text}"</p>
                <p className="font-semibold text-white text-sm sm:text-base">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-gray-900 text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">
              ¿Lista para transformar tu rutina de belleza?
            </h2>
            <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-gray-400">
              Únete a miles de personas que ya confían en la cosmética natural
            </p>
            <Link
              to="/productos"
              className="inline-block bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-gray-200 transition active:scale-95"
            >
              Comenzar Ahora
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

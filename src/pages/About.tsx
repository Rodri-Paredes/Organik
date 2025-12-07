import { motion } from 'framer-motion';
import { Heart, Leaf, Sparkles, Users, Award, Globe } from 'lucide-react';
import { useEffect } from 'react';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const values = [
    {
      icon: Leaf,
      title: '100% Natural',
      description: 'Todos nuestros productos están elaborados con ingredientes naturales y orgánicos certificados.'
    },
    {
      icon: Heart,
      title: 'Hecho a Mano',
      description: 'Cada producto es elaborado artesanalmente con amor y dedicación en nuestro taller.'
    },
    {
      icon: Sparkles,
      title: 'Cruelty Free',
      description: 'Nunca testamos en animales. Creemos en la belleza ética y sostenible.'
    },
    {
      icon: Users,
      title: 'Comunidad',
      description: 'Formamos parte de una comunidad comprometida con el bienestar y el medio ambiente.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-4"
          >
            Nuestra Historia
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-green-100"
          >
            Belleza natural desde el corazón
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Bienvenida a Organik
            </h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Organik nació en Tarija, Bolivia, de una visión revolucionaria: crear cosmética
              de lujo utilizando la biodiversidad única de nuestra región. Fundada por un equipo
              de químicos cosméticos y botánicos especializados, combinamos ciencia avanzada con
              ingredientes ancestrales bolivianos para desarrollar fórmulas de efectividad comprobada.
            </p>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              En nuestro laboratorio de última generación, cada producto pasa por rigurosos
              controles de calidad y pruebas dermatológicas. Trabajamos con extractos de plantas
              nativas certificadas orgánicamente, preservando tanto su pureza como la biodiversidad
              de nuestros ecosistemas.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Hemos sido reconocidos internacionalmente por nuestro compromiso con la excelencia
              y la sostenibilidad. Cuando eliges Organik, no solo obtienes resultados visibles
              en tu piel, también apoyas la economía local, la conservación ambiental y prácticas
              de comercio justo con comunidades indígenas.
            </p>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-2xl">
                <p className="text-3xl font-bold text-green-600 mb-2">15+</p>
                <p className="text-gray-700 font-medium">Años de Experiencia</p>
              </div>
              <div className="bg-green-50 p-6 rounded-2xl">
                <p className="text-3xl font-bold text-green-600 mb-2">50K+</p>
                <p className="text-gray-700 font-medium">Clientes Satisfechos</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://via.placeholder.com/600x700/90C695/FFFFFF?text=Taller+Organik"
              alt="Nuestro taller"
              className="rounded-3xl shadow-2xl"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Nuestros Valores
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-8 text-center"
              >
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-600 to-green-700 rounded-3xl p-12 text-white text-center"
        >
          <h2 className="text-4xl font-bold mb-4">Únete a Nuestra Comunidad</h2>
          <p className="text-xl mb-8 text-green-100">
            Descubre productos que transformarán tu rutina de belleza
          </p>
          <a
            href="/productos"
            className="inline-block bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-green-50 transition"
          >
            Explorar Productos
          </a>
        </motion.div>
      </div>
    </div>
  );
}

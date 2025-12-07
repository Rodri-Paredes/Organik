import { motion } from 'framer-motion';
import { Shield, Award, Heart, Sprout, Droplet, Flower } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      icon: Shield,
      title: "Certificado Orgánico",
      description: "100% ingredientes orgánicos certificados"
    },
    {
      icon: Award,
      title: "Dermatológicamente Testado",
      description: "Probado en todo tipo de pieles"
    },
    {
      icon: Heart,
      title: "Cruelty Free",
      description: "Nunca testado en animales"
    },
    {
      icon: Sprout,
      title: "Vegano",
      description: "Sin ingredientes de origen animal"
    },
    {
      icon: Droplet,
      title: "Sostenible",
      description: "Envases reciclables y biodegradables"
    },
    {
      icon: Flower,
      title: "Sin Tóxicos",
      description: "Libre de parabenos, sulfatos y siliconas"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-black border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
            Compromiso con la Excelencia
          </h2>
          <p className="text-lg sm:text-xl text-gray-400">
            Certificaciones que garantizan la más alta calidad
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="bg-gray-900 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:bg-gray-800 transition-colors">
                <cert.icon className="h-7 w-7 sm:h-10 sm:w-10 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">
                {cert.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400">
                {cert.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

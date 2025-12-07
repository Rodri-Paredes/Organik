import { motion } from 'framer-motion';
import { Beaker, Microscope, Users, Clock } from 'lucide-react';

export default function Science() {
  const features = [
    {
      icon: Beaker,
      title: "Laboratorio Propio",
      description: "Desarrollo de fórmulas exclusivas con tecnología de vanguardia"
    },
    {
      icon: Microscope,
      title: "Investigación Continua",
      description: "Colaboramos con universidades para innovar en cosmética natural"
    },
    {
      icon: Users,
      title: "Expertos Dermacosméticos",
      description: "Equipo de químicos y dermatólogos especializados"
    },
    {
      icon: Clock,
      title: "15 Años de Experiencia",
      description: "Líderes en cosmética orgánica certificada"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">
            Ciencia Natural Avanzada
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Combinamos la sabiduría ancestral de las plantas con la tecnología moderna
            para crear productos que realmente funcionan
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="bg-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <feature.icon className="h-7 w-7 sm:h-10 sm:w-10 text-black" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 bg-gray-950 backdrop-blur rounded-3xl p-6 sm:p-10 text-center border border-gray-800"
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            Resultados Clínicamente Comprobados
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-6 sm:mt-8">
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white mb-2">95%</p>
              <p className="text-sm sm:text-base text-gray-400">Mayor hidratación en 2 semanas</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white mb-2">89%</p>
              <p className="text-sm sm:text-base text-gray-400">Reducción visible de arrugas</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white mb-2">100%</p>
              <p className="text-sm sm:text-base text-gray-400">Ingredientes naturales certificados</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

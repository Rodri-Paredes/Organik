import { motion } from 'framer-motion';

export default function Ingredients() {
  const ingredients = [
    {
      name: "Ácido Hialurónico",
      description: "Hidratación profunda y efecto plumping",
      image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Vitamina C",
      description: "Luminosidad y protección antioxidante",
      image: "https://images.pexels.com/photos/4041279/pexels-photo-4041279.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Rosa Mosqueta",
      description: "Regeneración celular y anti-edad",
      image: "https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Manteca de Karité",
      description: "Nutrición intensiva y reparación",
      image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
            Ingredientes Activos de Lujo
          </h2>
          <p className="text-lg sm:text-xl text-gray-400">
            Extractos puros de la más alta calidad farmacéutica
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 h-48 sm:h-64">
                <img
                  src={ingredient.image}
                  alt={ingredient.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-lg sm:text-xl font-bold mb-1">
                    {ingredient.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90">
                    {ingredient.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 max-w-3xl mx-auto">
            Cada ingrediente es cuidadosamente seleccionado y procesado para preservar su máxima eficacia.
            Trabajamos directamente con productores certificados para garantizar pureza y trazabilidad.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

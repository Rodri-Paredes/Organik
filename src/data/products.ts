export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  benefits: string[];
  ingredients: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Crema Hidratante de Aloe Vera",
    description: "Hidratación profunda con ingredientes 100% naturales",
    price: 24.99,
    category: "Cremas",
    image: "https://images.pexels.com/photos/4041279/pexels-photo-4041279.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Hidratación profunda", "Calma la piel", "Regeneración celular"],
    ingredients: ["Aloe vera orgánico", "Aceite de coco", "Vitamina E", "Manteca de karité"]
  },
  {
    id: 2,
    name: "Sérum Facial de Rosa Mosqueta",
    description: "Antiedad natural para una piel radiante",
    price: 32.99,
    category: "Sérums",
    image: "https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Reduce arrugas", "Mejora elasticidad", "Regenera la piel"],
    ingredients: ["Rosa mosqueta orgánica", "Ácido hialurónico", "Aceite de argán", "Vitamina C"]
  },
  {
    id: 3,
    name: "Jabón Natural de Lavanda",
    description: "Limpieza suave con aroma relajante",
    price: 8.99,
    category: "Jabones",
    image: "https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Limpieza profunda", "Aroma relajante", "Para todo tipo de piel"],
    ingredients: ["Aceite de lavanda", "Aceite de oliva", "Glicerina vegetal", "Arcilla blanca"]
  },
  {
    id: 4,
    name: "Exfoliante de Café y Cacao",
    description: "Elimina células muertas y revitaliza tu piel",
    price: 18.99,
    category: "Exfoliantes",
    image: "https://images.pexels.com/photos/3738355/pexels-photo-3738355.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Exfoliación suave", "Estimula circulación", "Piel suave y renovada"],
    ingredients: ["Café orgánico", "Cacao en polvo", "Aceite de almendras", "Azúcar morena"]
  },
  {
    id: 5,
    name: "Mascarilla de Arcilla Verde",
    description: "Purifica y desintoxica profundamente",
    price: 15.99,
    category: "Mascarillas",
    image: "https://images.pexels.com/photos/3865676/pexels-photo-3865676.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Desintoxica", "Reduce poros", "Controla grasa"],
    ingredients: ["Arcilla verde", "Aceite de árbol de té", "Menta", "Agua de rosas"]
  },
  {
    id: 6,
    name: "Bálsamo Labial de Miel",
    description: "Nutrición intensa para labios suaves",
    price: 6.99,
    category: "Labiales",
    image: "https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Hidratación duradera", "Protección natural", "Labios suaves"],
    ingredients: ["Miel orgánica", "Cera de abeja", "Aceite de coco", "Manteca de cacao"]
  },
  {
    id: 7,
    name: "Aceite Corporal de Almendras",
    description: "Nutrición y suavidad para todo el cuerpo",
    price: 21.99,
    category: "Aceites",
    image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Nutrición profunda", "Piel sedosa", "Aroma suave"],
    ingredients: ["Aceite de almendras dulces", "Vitamina E", "Aceite de jojoba", "Esencia natural"]
  },
  {
    id: 8,
    name: "Crema de Manos de Caléndula",
    description: "Protección y cuidado para manos delicadas",
    price: 12.99,
    category: "Cremas",
    image: "https://images.pexels.com/photos/7797382/pexels-photo-7797382.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Protección diaria", "Reparación", "No grasa"],
    ingredients: ["Caléndula", "Manteca de karité", "Aceite de girasol", "Glicerina vegetal"]
  },
  {
    id: 9,
    name: "Contorno de Ojos Antiedad",
    description: "Reduce ojeras, bolsas y líneas de expresión",
    price: 29.99,
    category: "Sérums",
    image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Reduce ojeras", "Descongestiona", "Efecto lifting", "Hidratación intensa"],
    ingredients: ["Cafeína orgánica", "Péptidos", "Vitamina K", "Ácido hialurónico"]
  },
  {
    id: 10,
    name: "Tónico Facial de Té Verde",
    description: "Equilibra, refresca y prepara tu piel",
    price: 16.99,
    category: "Tónicos",
    image: "https://images.pexels.com/photos/7797303/pexels-photo-7797303.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Equilibra el pH", "Antioxidante", "Minimiza poros", "Refresca"],
    ingredients: ["Té verde orgánico", "Hamamelis", "Niacinamida", "Aloe vera"]
  },
  {
    id: 11,
    name: "Crema Nocturna Regeneradora",
    description: "Reparación intensiva mientras duermes",
    price: 34.99,
    category: "Cremas",
    image: "https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Regeneración celular", "Anti-arrugas", "Nutrición profunda", "Firmeza"],
    ingredients: ["Retinol vegetal", "Aceite de rosa mosqueta", "Ceramidas", "Squalano"]
  },
  {
    id: 12,
    name: "Protector Solar Mineral SPF 50",
    description: "Protección natural de amplio espectro",
    price: 27.99,
    category: "Protección",
    image: "https://images.pexels.com/photos/4202323/pexels-photo-4202323.jpeg?auto=compress&cs=tinysrgb&w=600",
    benefits: ["Protección UVA/UVB", "No químico", "Resistente al agua", "Anti-luz azul"],
    ingredients: ["Óxido de zinc", "Dióxido de titanio", "Vitamina E", "Extracto de algas"]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "María González",
    text: "Los productos de Organik han transformado mi piel. Me encanta saber que son 100% naturales.",
    rating: 5
  },
  {
    id: 2,
    name: "Laura Martínez",
    text: "El sérum de rosa mosqueta es increíble. He notado una gran diferencia en mi piel.",
    rating: 5
  },
  {
    id: 3,
    name: "Ana Rodríguez",
    text: "Finalmente encontré productos que no irritan mi piel sensible. ¡Altamente recomendado!",
    rating: 5
  }
];

export const categories = ["Todos", "Cremas", "Sérums", "Jabones", "Exfoliantes", "Mascarillas", "Labiales", "Aceites", "Tónicos", "Protección"];

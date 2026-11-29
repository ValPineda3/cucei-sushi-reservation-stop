import especialesImage from "@/assets/especiales.jpg";
import empanizadosImage from "@/assets/empanizados.jpg";
import ramenImage from "@/assets/ramen.jpg";
import tepanyakiImage from "@/assets/tepanyaki.jpg";
import arrocesImage from "@/assets/arroces.jpg";
import alitasImage from "@/assets/alitas.jpg";
import entradasImage from "@/assets/entradas.jpg";
import bebidasImage from "@/assets/bebidas.jpg";
import postresImage from "@/assets/postres.jpg";
import especialesCardImage from "@/assets/sushis-especiales-categoria.png.asset.json";

export const categories = [
  {
    id: "especiales",
    name: "Sushis especiales",
  },
  {
    id: "empanizados",
    name: "Sushis empanizados",
  },
  {
    id: "ramen",
    name: "Ramen",
  },
  {
    id: "tepanyaki",
    name: "Tepanyaki",
  },
  {
    id: "arroces",
    name: "Arroces",
  },
  {
    id: "alitas",
    name: "Alitas",
  },
  {
    id: "entradas",
    name: "Entradas",
  },
  {
    id: "bebidas",
    name: "Bebidas",
  },
  {
    id: "postres",
    name: "Postres",
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export interface MenuProduct {
  id: string;
  name: string;
  price: number;
  description: string;
  category: CategoryId;
}

export const categoryImages: Record<CategoryId, string> = {
  especiales: especialesImage,
  empanizados: empanizadosImage,
  ramen: ramenImage,
  tepanyaki: tepanyakiImage,
  arroces: arrocesImage,
  alitas: alitasImage,
  entradas: entradasImage,
  bebidas: bebidasImage,
  postres: postresImage,
};

// Fotografía aportada para la portada de la categoría en el apartado "Un mundo de sabores".
export const categoryCardImages: Record<CategoryId, string> = {
  ...categoryImages,
  especiales: especialesCardImage.url,
};

export const products: MenuProduct[] = [
  {
    id: "especiales-1",
    name: "Tuna Spicy",
    price: 170,
    description:
      "Rollo California capeado en tempura suave y coronado con una mezcla de atún fresco adobado en chipotle, una rebanada de aguacate y chile toreado.",
    category: "especiales",
  },
  {
    id: "especiales-2",
    name: "Maguma Roll",
    price: 170,
    description:
      "Envuelto en salmón flameado, bañado con aderezo de la casa y kanikama kakiague (frito).",
    category: "especiales",
  },
  {
    id: "especiales-3",
    name: "Lemon Roll",
    price: 170,
    description:
      "Envuelto en alga de soya, relleno con camarón tempura, aguacate y Philadelphia, coronado con ensalada de atún y ralladura de limón.",
    category: "especiales",
  },
  {
    id: "especiales-4",
    name: "Greñudo",
    price: 170,
    description:
      "Envuelto en pulpo y aguacate, coronado con ensalada de cangrejo, camarón empanizado, salsa de anguila y ajonjolí.",
    category: "especiales",
  },
  {
    id: "especiales-5",
    name: "Ebiroll Especial",
    price: 160,
    description:
      "Envuelto en camarón, coronado con aderezo de masago y mayonesa, camarones empanizados, salsa de anguila y ajonjolí.",
    category: "especiales",
  },
  {
    id: "especiales-6",
    name: "Chivas Especial",
    price: 160,
    description:
      "Envuelto en kanikama y aguacate, coronado con aderezo de masago y mayonesa, camarón empanizado y bañado en salsa de anguila y ajonjolí.",
    category: "especiales",
  },
  {
    id: "especiales-7",
    name: "Siake Roll Especial",
    price: 160,
    description:
      "Envuelto en salmón y aguacate. Coronado con ensalada kani, trozo de pulpo, twist de limón y un toque de siracha.",
    category: "especiales",
  },
  {
    id: "especiales-8",
    name: "Maguro Roll Especial",
    price: 160,
    description: "Envuelto en atún coronado con atún spicy, twist de limón y un toque de siracha.",
    category: "especiales",
  },
  {
    id: "especiales-9",
    name: "Kiurimaki Especial",
    price: 110,
    description:
      "Envuelto en hoja de pepino, coronado con aderezo y camarones empanizados. (6 bocadillos).",
    category: "especiales",
  },
  {
    id: "especiales-10",
    name: "Tempura Roll",
    price: 120,
    description:
      "Sushi capeado en tempura, relleno con ensalada de surimi, camarón, Philadelphia, aguacate y pepino, bañado con aderezo de chipotle.",
    category: "especiales",
  },
  {
    id: "especiales-11",
    name: "Red Roll",
    price: 130,
    description:
      "Envuelto en camarón, capeado en tempura spicy, bañado con aderezo chipotle, con un twist de limón y un toque de siracha.",
    category: "especiales",
  },
  {
    id: "especiales-12",
    name: "Salmón Loco",
    price: 160,
    description: "Envuelto en salmón, coronado con ensalada de cangrejo y piel de salmón frita.",
    category: "especiales",
  },
  {
    id: "especiales-13",
    name: "Marino Roll",
    price: 160,
    description:
      "Envuelto en kani empanizado, coronado con ensalada de mariscos (kanikama, pulpo, salmón y camarón) y un trozo de aguacate.",
    category: "especiales",
  },
  {
    id: "especiales-14",
    name: "Guamuchilito",
    price: 130,
    description:
      "Sushi empanizado con camarón, coronado con ensalada de surimi, aguacate y aderezo de chipotle.",
    category: "especiales",
  },
  {
    id: "especiales-15",
    name: "Manchego Roll",
    price: 130,
    description: "Descripción pendiente de confirmación.",
    category: "especiales",
  },
  {
    id: "especiales-16",
    name: "Sushineitor",
    price: 160,
    description:
      "Sushi empanizado con res, aguacate y pepino por dentro, gratinado con queso gouda y tocino, coronado con ensalada de surimi y camarón cocido.",
    category: "especiales",
  },
  {
    id: "empanizados-1",
    name: "Philadelphia Empanizado 10 pz",
    price: 95,
    description: "Relleno con camarón, pepino y aguacate.",
    category: "empanizados",
  },
  {
    id: "empanizados-2",
    name: "Bomba Especial 10 pz",
    price: 115,
    description:
      "Bola de arroz empanizada rellena de camarón, carne de res, aguacate y queso Philadelphia, arriba ensalada de surimi y chipotle.",
    category: "empanizados",
  },
  {
    id: "empanizados-3",
    name: "Monchoso 10 pz Grandes",
    price: 140,
    description:
      "Sushi gigante, relleno de camarón, tocino, pollo, res, tampico, aguacate, Philadelphia y pepino, empanizado por fuera.",
    category: "empanizados",
  },
  {
    id: "empanizados-4",
    name: "Empanizado con Ensalada 10 pz",
    price: 120,
    description:
      "Sushi empanizado relleno con camarón, Philadelphia y pepino, coronado con ensalada de cangrejo.",
    category: "empanizados",
  },
  {
    id: "empanizados-5",
    name: "Chesse Tocino 10 pz",
    price: 115,
    description:
      "Rollo relleno de carne de res, aguacate y pepino, por fuera empanizado y cubierto con queso gratinado y tocino.",
    category: "empanizados",
  },
  {
    id: "empanizados-6",
    name: "Guamuchilito 10 pz",
    price: 120,
    description:
      "Sushi empanizado con camarón, arriba ensalada de surimi, aguacate y aderezo de chipotle.",
    category: "empanizados",
  },
  {
    id: "empanizados-7",
    name: "Empanizado de Camarón 10 pz",
    price: 90,
    description: "Relleno de camarón, Philadelphia y pepino.",
    category: "empanizados",
  },
  {
    id: "empanizados-8",
    name: "3 Quesos 10 pz",
    price: 105,
    description:
      "Envuelto en manchego, Philadelphia y queso amarillo, relleno con camarón y aguacate.",
    category: "empanizados",
  },
  {
    id: "empanizados-9",
    name: "Mar y Tierra 10 pz",
    price: 95,
    description: "Relleno con carne de res, camarón, queso y aguacate.",
    category: "empanizados",
  },
  {
    id: "empanizados-10",
    name: "Volcán",
    price: 170,
    description:
      "Envuelto en camarón, ensalada de mariscos, camarones empanizados y queso gratinado, bañado en aderezo y salsa de anguila.",
    category: "empanizados",
  },
  {
    id: "empanizados-11",
    name: "Sushi Pizza",
    price: 170,
    description:
      "Envuelto en alga, arriba ensalada de kani, camarones empanizados y queso gratinado, bañado con aderezo de chipotle.",
    category: "empanizados",
  },
  {
    id: "empanizados-12",
    name: "Salmoncito",
    price: 170,
    description:
      "Envuelto de salmón, coronado con ensalada de mariscos, queso gouda y aderezo chipotle.",
    category: "empanizados",
  },
  {
    id: "ramen-1",
    name: "Spicy Ramen con Panceta",
    price: 170,
    description:
      "Caldo a base de cerdo con un toque picante, acompañado de pasta ramen, carne de cerdo (chashu), huevo cocido, germinado de soya, cebollita frita, champiñones, naruto y alga deshidratada.",
    category: "ramen",
  },
  {
    id: "ramen-2",
    name: "Ramen de Mariscos",
    price: 170,
    description: "Caldo de marisco con pasta artesanal, camarones, pulpo y kanikama.",
    category: "ramen",
  },
  {
    id: "ramen-3",
    name: "Miso Ramen",
    price: 170,
    description:
      "Caldo miso con toque de la casa, pasta, huevo cocido, camarón tempura, pollo kakiague, elote y champiñones.",
    category: "ramen",
  },
  {
    id: "ramen-4",
    name: "Ramen Mixto",
    price: 170,
    description: "Caldo especial de la casa con pasta artesanal, panceta de cerdo y camarones.",
    category: "ramen",
  },
  {
    id: "tepanyaki-1",
    name: "Tepanyaki Salmón",
    price: 170,
    description: "Verduras a la plancha con una porción de arroz (frito o al vapor) con salmón.",
    category: "tepanyaki",
  },
  {
    id: "tepanyaki-2",
    name: "Tepanyaki Camarón",
    price: 160,
    description: "Verduras a la plancha con una porción de arroz (frito o al vapor) con camarón.",
    category: "tepanyaki",
  },
  {
    id: "tepanyaki-3",
    name: "Tepanyaki Atún",
    price: 170,
    description: "Verduras a la plancha con una porción de arroz (frito o al vapor) con atún.",
    category: "tepanyaki",
  },
  {
    id: "tepanyaki-4",
    name: "Tepanyaki Arrachera",
    price: 160,
    description: "Verduras a la plancha con una porción de arroz (frito o al vapor) con res.",
    category: "tepanyaki",
  },
  {
    id: "tepanyaki-5",
    name: "Tepanyaki Pollo",
    price: 140,
    description: "Verduras a la plancha con una porción de arroz (frito o al vapor) con pollo.",
    category: "tepanyaki",
  },
  {
    id: "arroces-1",
    name: "Culichi Stop",
    price: 140,
    description:
      "Arroz yakimeshi acompañado de aguacate, queso Philadelphia, camarones empanizados, ensalada Tampico y un delicioso aderezo de la casa.",
    category: "arroces",
  },
  {
    id: "arroces-2",
    name: "Culichi Especial",
    price: 115,
    description: "Yakimeshi con aguacate, Philadelphia y camarones empanizados.",
    category: "arroces",
  },
  {
    id: "arroces-3",
    name: "Yakimeshi",
    price: 110,
    description: "Arroz a la plancha con verduras y camarón, pollo o res.",
    category: "arroces",
  },
  {
    id: "arroces-4",
    name: "Gohan Especial",
    price: 110,
    description:
      "Arroz al vapor con ensalada de surimi, queso Philadelphia, camarones empanizados y aderezo de chipotle.",
    category: "arroces",
  },
  {
    id: "arroces-5",
    name: "Arroz Culichi",
    price: 115,
    description: "Yakimeshi con aguacate y Philadelphia.",
    category: "arroces",
  },
  {
    id: "alitas-1",
    name: "Alitas Ajo Parmesano",
    price: 130,
    description: "",
    category: "alitas",
  },
  {
    id: "alitas-2",
    name: "Alitas Cajun",
    price: 130,
    description: "",
    category: "alitas",
  },
  {
    id: "alitas-3",
    name: "Alitas BBQ (10 piezas)",
    price: 130,
    description: "",
    category: "alitas",
  },
  {
    id: "alitas-4",
    name: "Alitas Mango Habanero (10 piezas)",
    price: 130,
    description: "",
    category: "alitas",
  },
  {
    id: "alitas-5",
    name: "Alitas Búfalo (10 piezas)",
    price: 130,
    description: "",
    category: "alitas",
  },
  {
    id: "entradas-1",
    name: "Conito 93",
    price: 85,
    description: "Cono de alga marina relleno de ensalada de atún (atún, masago y siracha).",
    category: "entradas",
  },
  {
    id: "entradas-2",
    name: "Ceviche de Mariscos",
    price: 85,
    description: "Pulpo, camarón, kanikama y pepino.",
    category: "entradas",
  },
  {
    id: "entradas-3",
    name: "Rollito Primavera de Camarón",
    price: 25,
    description: "Relleno de camarón, Philadelphia y ensalada Tampico.",
    category: "entradas",
  },
  {
    id: "entradas-4",
    name: "Brochetas de Queso Empanizadas",
    price: 80,
    description: "",
    category: "entradas",
  },
  {
    id: "entradas-5",
    name: "Primavera Vegetales",
    price: 20,
    description: "",
    category: "entradas",
  },
  {
    id: "entradas-6",
    name: "Brochetas de Camarón y Philadelphia Empanizadas",
    price: 85,
    description: "",
    category: "entradas",
  },
  {
    id: "entradas-7",
    name: "Giozas de Res",
    price: 70,
    description: "6 empanadas fritas rellenas con res.",
    category: "entradas",
  },
  {
    id: "entradas-8",
    name: "Conito 94",
    price: 85,
    description:
      "Cono envuelto en hoja de pepino, relleno con arroz, aderezo, aguacate, Philadelphia y camarones empanizados, bañado con salsa de anguila.",
    category: "entradas",
  },
  {
    id: "entradas-9",
    name: "Oreo Roll",
    price: 40,
    description: "Rollito primavera relleno de mezcla de la casa con galleta Oreo.",
    category: "entradas",
  },
  {
    id: "bebidas-1",
    name: "Hata Ramune Fresa",
    price: 80,
    description: "Refresco japonés sabor fresa.",
    category: "bebidas",
  },
  {
    id: "bebidas-2",
    name: "Hata Ramune Dos Moras",
    price: 80,
    description: "",
    category: "bebidas",
  },
  {
    id: "bebidas-3",
    name: "Calpico",
    price: 30,
    description: "Bebida tradicional oriental.",
    category: "bebidas",
  },
  {
    id: "bebidas-4",
    name: "Té de Jazmín",
    price: 28,
    description: "Té de jazmín con una nota ligera cítrica.",
    category: "bebidas",
  },
  {
    id: "postres-1",
    name: "Helado Frito de Vainilla",
    price: 70,
    description: "",
    category: "postres",
  },
  {
    id: "postres-2",
    name: "New York Cheese Cake",
    price: 70,
    description: "",
    category: "postres",
  },
];

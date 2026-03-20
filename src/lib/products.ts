const cocina1 = "/images/cocina1.jpg";
const cocina2 = "/images/cocina2.jpg";
const cocina3 = "/images/cocina3.jpg";
const cocina4 = "/images/cocina4.jpg";
const cocina5 = "/images/cocina5.jpg";

export type ProductCategory = "decoracion" | "regalos" | "corporativo" | "cocina" | "todos";

export interface Product {
  id: string;
  name: string;
  description: string;
  price?: string;
  category: ProductCategory;
  image: string;
  featured?: boolean;
}

export const categories: { value: ProductCategory; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "decoracion", label: "Decoración" },
  { value: "regalos", label: "Regalos" },
  { value: "corporativo", label: "Corporativo" },
  { value: "cocina", label: "Cocina" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Cocina Integral Moderna",
    description: "Cocina de diseño contemporáneo con acabados en madera de roble y detalles en negro mate.",
    category: "cocina",
    image: cocina1,
    featured: true,
  },
  {
    id: "2",
    name: "Cocina Minimalista Oscura",
    description: "Diseño elegante con gabinetes en madera natural, mesón de mármol y herrajes negros.",
    category: "cocina",
    image: cocina2,
    featured: true,
  },
  {
    id: "3",
    name: "Cocina Clásica en Nogal",
    description: "Gabinetes artesanales en madera de nogal con acabado satinado y mármol blanco.",
    category: "cocina",
    image: cocina3,
    featured: true,
  },
  {
    id: "4",
    name: "Cocina Luminosa Natural",
    description: "Diseño abierto en tonos claros con madera de fresno y superficies en blanco.",
    category: "cocina",
    image: cocina4,
    featured: true,
  },
  {
    id: "5",
    name: "Cocina Rústica en Cedro",
    description: "Cocina cálida con gabinetes en madera de cedro rojizo y mesón de cuarzo blanco.",
    category: "cocina",
    image: cocina5,
  },
];

export const WHATSAPP_NUMBER = "526144434317";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function getWhatsAppProductUrl(productName: string) {
  const message = encodeURIComponent(`Hola! Me interesa "${productName}" de NAZARE. ¿Podrías darme más información?`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

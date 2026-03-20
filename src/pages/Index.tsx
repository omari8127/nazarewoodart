import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Heart, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/FadeInSection";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { products, Product, WHATSAPP_URL } from "@/lib/products";
import { useState } from "react";
const headerImg = "/images/header.jpg";
const cocina3 = "/images/cocina3.jpg";

const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

const values = [
  { icon: Sparkles, title: "Hecho a Mano", desc: "Cada pieza es única, tallada con dedicación artesanal." },
  { icon: Heart, title: "Con Pasión", desc: "Amamos la madera y eso se refleja en cada detalle." },
  { icon: Shield, title: "Calidad Premium", desc: "Maderas seleccionadas y acabados duraderos." },
];

const Index = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${headerImg}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <FadeInSection>
            <p className="text-cream/80 tracking-[0.3em] uppercase text-sm mb-4">Arte en Madera</p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold text-cream leading-tight">
              Más que Muebles<br />Arte para tu Hogar
            </h1>
            <p className="mt-6 text-cream/80 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
              Creamos obras artesanales en madera que transforman espacios y cuentan historias.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="outline" className="gap-2 text-base border-cream/60 text-cream bg-cream/10 hover:bg-cream/20 hover:text-cream" asChild>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Hacer un Pedido
                </a>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 text-base border-cream/60 text-cream bg-cream/10 hover:bg-cream/20 hover:text-cream" asChild>
                <Link to="/catalogo">
                  Ver Catálogo <ArrowRight size={18} />
                </Link>
              </Button>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="container mx-auto px-4 md:px-8">
          <FadeInSection>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground">
              El Valor de lo Artesanal
            </h2>
            <p className="text-muted-foreground text-center mt-3 max-w-lg mx-auto">
              Cada creación lleva la huella de nuestras manos y el amor por la madera.
            </p>
          </FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {values.map((v, i) => (
              <FadeInSection key={v.title} delay={i * 0.15}>
                <div className="text-center p-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/15 text-accent mb-5">
                    <v.icon size={26} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">{v.title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm">{v.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-8">
          <FadeInSection>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground">
              Piezas Destacadas
            </h2>
            <p className="text-muted-foreground text-center mt-3 max-w-lg mx-auto">
              Una selección de nuestras creaciones más populares.
            </p>
          </FadeInSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {featuredProducts.map((product, i) => (
              <FadeInSection key={product.id} delay={i * 0.1}>
                <ProductCard product={product} onSelect={setSelectedProduct} />
              </FadeInSection>
            ))}
          </div>
          <FadeInSection>
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="gap-2" asChild>
                <Link to="/catalogo">Ver Todo el Catálogo <ArrowRight size={18} /></Link>
              </Button>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* About preview */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <img
                src={cocina3}
                alt="Taller artesanal NAZARE"
                className="rounded-lg shadow-lg w-full object-cover aspect-[4/3]"
                loading="lazy"
              />
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <p className="text-accent tracking-widest uppercase text-sm font-medium">Nuestra Historia</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
                Tradición y Pasión por la Madera
              </h2>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                En NAZARE convertimos la madera en arte. Cada pieza nace de la selección cuidadosa
                del material, el diseño inspirado y el trabajo paciente de manos expertas.
              </p>
              <Button variant="outline" className="mt-6 gap-2" asChild>
                <Link to="/nosotros">Conocer Más <ArrowRight size={16} /></Link>
              </Button>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <FadeInSection>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              ¿Tienes una Idea en Mente?
            </h2>
            <p className="mt-4 text-primary-foreground/70 max-w-lg mx-auto text-lg">
              Creamos piezas personalizadas con grabado láser. Regalos únicos, reconocimientos corporativos y más.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="gap-2 text-base" asChild>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Cotizar por WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="secondary" className="gap-2 text-base" asChild>
                <Link to="/personalizacion">Ver Personalización</Link>
              </Button>
            </div>
          </FadeInSection>
        </div>
      </section>

      <ProductModal product={selectedProduct} open={!!selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
};

export default Index;

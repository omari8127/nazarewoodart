import { Pen, Gift, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import FadeInSection from "@/components/FadeInSection";
import { WHATSAPP_URL } from "@/lib/products";
const cocina2 = "/images/cocina2.jpg";

const services = [
  {
    icon: Pen,
    title: "Grabado Láser",
    desc: "Nombres, fechas, frases, logos o diseños personalizados con precisión milimétrica sobre cualquier pieza.",
  },
  {
    icon: Gift,
    title: "Regalos Únicos",
    desc: "Creamos piezas a medida para ocasiones especiales: bodas, aniversarios, cumpleaños y más.",
  },
  {
    icon: Building2,
    title: "Corporativo",
    desc: "Pedidos en volumen con tu logo grabado: reconocimientos, regalos empresariales y artículos promocionales.",
  },
];

const Personalizacion = () => (
  <>
    {/* Hero */}
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${cocina2}')` }}
      />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center">
        <FadeInSection>
          <p className="text-cream/70 tracking-[0.3em] uppercase text-sm mb-3">Servicio Especial</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream">
            Personalización & Grabado
          </h1>
          <p className="text-cream/70 mt-4 max-w-lg mx-auto">
            Hacemos que cada pieza sea tan única como tú. Cuéntanos tu idea y la hacemos realidad.
          </p>
        </FadeInSection>
      </div>
    </section>

    {/* Services */}
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <FadeInSection key={s.title} delay={i * 0.1}>
              <div className="p-8 bg-card rounded-lg border border-border text-center h-full">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/15 text-accent mb-5">
                  <s.icon size={26} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{s.desc}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <FadeInSection>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground">
            ¿Cómo Funciona?
          </h2>
          <div className="mt-12 space-y-8">
            {[
              { step: "1", title: "Cuéntanos tu idea", desc: "Escríbenos por WhatsApp o formulario con tu idea, texto o logo." },
              { step: "2", title: "Diseñamos juntos", desc: "Te enviamos una propuesta de diseño y opciones de material." },
              { step: "3", title: "Creamos tu pieza", desc: "Fabricamos y grabamos con dedicación artesanal." },
              { step: "4", title: "Entrega perfecta", desc: "Empaquetamos con cuidado y te la enviamos lista." },
            ].map((item) => (
              <div key={item.step} className="flex gap-5 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 md:py-28 bg-primary text-primary-foreground text-center">
      <div className="container mx-auto px-4 md:px-8">
        <FadeInSection>
          <h2 className="font-serif text-3xl md:text-4xl font-bold">
            ¿Listo para Crear Algo Único?
          </h2>
          <p className="mt-4 text-primary-foreground/70 max-w-md mx-auto">
            Contáctanos y hagamos realidad tu idea en madera.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="gap-2" asChild>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Cotizar por WhatsApp
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link to="/contacto">Formulario de Contacto <ArrowRight size={16} /></Link>
            </Button>
          </div>
        </FadeInSection>
      </div>
    </section>
  </>
);

export default Personalizacion;

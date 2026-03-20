import { TreePine, Hammer, Paintbrush, PackageCheck } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
const cocina1 = "/images/cocina1.jpg";

const steps = [
  { icon: TreePine, title: "Selección", desc: "Elegimos las mejores maderas: nogal, roble, cedro y olivo." },
  { icon: Hammer, title: "Tallado", desc: "Cada pieza es tallada a mano con herramientas tradicionales." },
  { icon: Paintbrush, title: "Acabado", desc: "Aplicamos aceites naturales y acabados que resaltan la veta." },
  { icon: PackageCheck, title: "Entrega", desc: "Empaquetamos con cuidado para que llegue perfecta a tu hogar." },
];

const Nosotros = () => (
  <>
    {/* Hero */}
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${cocina1}')` }}
      />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center">
        <FadeInSection>
          <p className="text-cream/70 tracking-[0.3em] uppercase text-sm mb-3">Nuestra Historia</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream">
            Artesanos de Corazón
          </h1>
        </FadeInSection>
      </div>
    </section>

    {/* Story */}
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <FadeInSection>
          <h2 className="font-serif text-3xl font-bold text-foreground text-center">
            De un Taller Pequeño al Arte
          </h2>
          <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed">
            <p>
              NAZARE nació de la pasión por transformar la madera en algo más que un objeto: en una pieza
              con alma. Lo que comenzó como un pequeño taller familiar se convirtió en un espacio donde
              la tradición artesanal se encuentra con el diseño contemporáneo.
            </p>
            <p>
              Cada pieza que creamos es el resultado de horas de trabajo paciente, donde la madera nos
              guía con sus vetas, sus nudos y su historia. No fabricamos en serie: cada creación es
              única, como la persona que la recibirá.
            </p>
            <p>
              Creemos en el valor de lo hecho a mano, en la belleza de lo imperfecto y en la conexión
              que se crea cuando un objeto cuenta una historia. Esa es la esencia de NAZARE.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>

    {/* Process */}
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4 md:px-8">
        <FadeInSection>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground">
            Nuestro Proceso
          </h2>
          <p className="text-muted-foreground text-center mt-3 max-w-lg mx-auto">
            De la madera en bruto a una obra de arte: así trabajamos.
          </p>
        </FadeInSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
          {steps.map((step, i) => (
            <FadeInSection key={step.title} delay={i * 0.1}>
              <div className="text-center p-6 bg-background rounded-lg">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/15 text-accent mb-4">
                  <step.icon size={26} />
                </div>
                <div className="text-xs text-accent font-bold mb-2">Paso {i + 1}</div>
                <h3 className="font-serif text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground text-sm mt-2">{step.desc}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl text-center">
        <FadeInSection>
          <h2 className="font-serif text-3xl font-bold text-foreground">Nuestros Valores</h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { title: "Autenticidad", desc: "Cada pieza refleja la esencia natural de la madera." },
              { title: "Calidad", desc: "Solo usamos maderas nobles y acabados de primera." },
              { title: "Compromiso", desc: "Trabajamos hasta que cada detalle sea perfecto." },
            ].map((v) => (
              <div key={v.title}>
                <h3 className="font-serif text-xl font-semibold text-accent">{v.title}</h3>
                <p className="text-muted-foreground text-sm mt-2">{v.desc}</p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  </>
);

export default Nosotros;

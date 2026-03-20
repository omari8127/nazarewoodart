import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Mail, Phone, Instagram, MapPin, MessageCircle, Clock, Star, Facebook } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import { WHATSAPP_URL } from "@/lib/products";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Ingresa tu nombre").max(100),
  email: z.string().trim().email("Ingresa un email válido").max(255),
  type: z.string().min(1, "Selecciona un tipo de consulta"),
  message: z.string().trim().min(1, "Escribe tu mensaje").max(2000),
});

type ContactForm = z.infer<typeof contactSchema>;

const reviews = [
  { author: "El Traveler", text: "Mi esposa y yo quedamos encantados con nuestra cocina.", stars: 5 },
  { author: "Paulina Murga", text: "Excelente calidad y servicio.", stars: 5 },
];

const Contacto = () => {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", type: "", message: "" },
  });

  const onSubmit = (data: ContactForm) => {
    console.info("Contact form submitted:", { name: data.name, type: data.type });
    setSubmitted(true);
    toast.success("¡Mensaje enviado! Te contactaremos pronto.");
    form.reset();
  };

  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <FadeInSection>
            <p className="text-accent tracking-[0.3em] uppercase text-sm mb-3">Hablemos</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Contacto &amp; Pedidos
            </h1>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
              ¿Tienes una pregunta, un proyecto o un pedido especial? Estamos para ayudarte.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Phone */}
            <a href="tel:6144434317" className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center text-accent flex-shrink-0">
                <Phone size={22} />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Teléfono</p>
                <p className="text-sm text-muted-foreground">614 443 4317</p>
              </div>
            </a>
            {/* Address */}
            <a
              href="https://maps.google.com/?q=C.+Juan+de+la+Barrera+4106,+Nombre+de+Dios,+31150+Chihuahua"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center text-accent flex-shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Dirección</p>
                <p className="text-xs text-muted-foreground leading-snug">C. Juan de la Barrera 4106, Nombre de Dios, 31150 Chihuahua</p>
              </div>
            </a>
            {/* Hours */}
            <div className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border">
              <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center text-accent flex-shrink-0">
                <Clock size={22} />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Horario</p>
                <p className="text-xs text-muted-foreground">Abre a las 9:00 a.m.</p>
                <p className="text-xs text-muted-foreground">Lun – Sáb</p>
              </div>
            </div>
            {/* WhatsApp */}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[hsl(142,70%,41%)]/15 flex items-center justify-center text-[hsl(142,70%,41%)] flex-shrink-0">
                <MessageCircle size={22} />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">WhatsApp</p>
                <p className="text-sm text-muted-foreground">Respuesta rápida</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Form + Side info */}
      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <FadeInSection>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Envíanos un Mensaje</h2>
              {submitted ? (
                <div className="p-8 bg-accent/10 rounded-lg text-center">
                  <p className="text-lg font-semibold text-foreground">¡Gracias por tu mensaje!</p>
                  <p className="text-muted-foreground mt-2">Te responderemos a la brevedad.</p>
                  <Button className="mt-4" onClick={() => setSubmitted(false)}>Enviar otro mensaje</Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nombre</FormLabel>
                        <FormControl><Input placeholder="Tu nombre" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl><Input type="email" placeholder="tu@email.com" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="type" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de consulta</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Selecciona..." /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="general">Consulta general</SelectItem>
                            <SelectItem value="pedido">Pedido / Cotización</SelectItem>
                            <SelectItem value="personalizado">Pieza personalizada</SelectItem>
                            <SelectItem value="corporativo">Pedido corporativo</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="message" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mensaje</FormLabel>
                        <FormControl><Textarea placeholder="Cuéntanos sobre tu idea o consulta..." rows={5} {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <Button type="submit" size="lg" className="w-full">Enviar Mensaje</Button>
                  </form>
                </Form>
              )}
            </FadeInSection>

            {/* Side: Social + Reviews */}
            <FadeInSection delay={0.2}>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Síguenos y Opina</h2>
              <div className="space-y-4">
                {/* Instagram */}
                <a href="https://instagram.com/nazare.arte" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center text-accent">
                    <Instagram size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Instagram</p>
                    <p className="text-sm text-muted-foreground">@nazare.arte</p>
                  </div>
                </a>
                {/* Facebook */}
                <a href="https://facebook.com/nazare.arte" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center text-accent">
                    <Facebook size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Facebook</p>
                    <p className="text-sm text-muted-foreground">NAZARE Arte en Madera</p>
                  </div>
                </a>
                {/* Email */}
                <a href="mailto:hola@nazare.art"
                  className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center text-accent">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-sm text-muted-foreground">hola@nazare.art</p>
                  </div>
                </a>
              </div>

              {/* Google Reviews */}
              <div className="mt-8">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Star size={20} className="text-yellow-500 fill-yellow-500" />
                  Opiniones de Google
                </h3>
                <div className="space-y-3">
                  {reviews.map((r) => (
                    <div key={r.author} className="p-4 bg-card rounded-lg border border-border">
                      <div className="flex items-center gap-1 mb-1">
                        {Array.from({ length: r.stars }).map((_, i) => (
                          <Star key={i} size={14} className="text-yellow-500 fill-yellow-500" />
                        ))}
                      </div>
                      <p className="text-sm text-foreground font-semibold">{r.author}</p>
                      <p className="text-sm text-muted-foreground mt-1">"{r.text}"</p>
                    </div>
                  ))}
                  <a
                    href="https://maps.google.com/?q=NAZARE+Arte+en+Madera+Chihuahua"
                    target="_blank" rel="noopener noreferrer"
                    className="inline-block text-sm text-accent hover:underline mt-1"
                  >
                    Ver todas las opiniones en Google →
                  </a>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-8">
          <FadeInSection>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6 text-center">Cómo Llegarnos</h2>
            <div className="rounded-xl overflow-hidden border border-border shadow-md" style={{ height: "420px" }}>
              <iframe
                title="NAZARE Arte en Madera - Ubicación"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.1!2d-106.0667!3d28.7066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea43b0c0000001%3A0x1!2sC.+Juan+de+la+Barrera+4106%2C+Nombre+de+Dios%2C+31150+Chihuahua%2C+Chih.!5e0!3m2!1ses!2smx!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="text-center text-sm text-muted-foreground mt-3">
              <MapPin size={14} className="inline mr-1" />
              C. Juan de la Barrera 4106, Nombre de Dios, 31150 Chihuahua, Chih.
            </p>
          </FadeInSection>
        </div>
      </section>
    </>
  );
};

export default Contacto;

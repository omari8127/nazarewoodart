import { Link } from "react-router-dom";
import { Instagram, Mail, Phone, MapPin, Clock, Facebook } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/products";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <h3 className="text-2xl font-bold mb-3">NAZARE</h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Arte en Madera — Piezas únicas hechas a mano con pasión y dedicación artesanal.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-serif text-lg font-semibold mb-4">Navegación</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <Link to="/" className="hover:text-primary-foreground transition-colors">Inicio</Link>
            <Link to="/catalogo" className="hover:text-primary-foreground transition-colors">Catálogo</Link>
            <Link to="/nosotros" className="hover:text-primary-foreground transition-colors">Nosotros</Link>
            <Link to="/personalizacion" className="hover:text-primary-foreground transition-colors">Personalización</Link>
            <Link to="/contacto" className="hover:text-primary-foreground transition-colors">Contacto</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif text-lg font-semibold mb-4">Contacto</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/70">
            <a href="tel:6144434317" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Phone size={15} /> 614 443 4317
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Phone size={15} /> WhatsApp
            </a>
            <a href="mailto:hola@nazare.art" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Mail size={15} /> hola@nazare.art
            </a>
            <a href="https://instagram.com/nazare.arte" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Instagram size={15} /> @nazare.arte
            </a>
            <a href="https://facebook.com/nazare.arte" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Facebook size={15} /> NAZARE Arte en Madera
            </a>
          </div>
        </div>

        {/* Address & Hours */}
        <div>
          <h4 className="font-serif text-lg font-semibold mb-4">Ubicación</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/70">
            <div className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 flex-shrink-0" />
              <span>C. Juan de la Barrera 4106, Nombre de Dios, 31150 Chihuahua, Chih.</span>
            </div>
            <div className="flex items-start gap-2">
              <Clock size={15} className="mt-0.5 flex-shrink-0" />
              <span>Abre a las 9:00 a.m.<br />Lunes – Sábado</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} NAZARE Arte en Madera. Todos los derechos reservados.
      </div>
    </div>
  </footer>
);

export default Footer;

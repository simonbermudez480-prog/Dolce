'use client'

import { Phone, Mail, Instagram, MessageCircle, MapPin, Clock } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/584122861719?text=Hola%20Dolce%20Candy%20%F0%9F%8D%AD%20quiero%20hacer%20un%20pedido";

const CONTACT_METHODS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+58 412 2861719",
    href: WHATSAPP_URL,
    gradient: "from-green-400 to-emerald-500",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@dolce.candy.boutique",
    href: "https://www.instagram.com/dolce.candy.boutique",
    gradient: "from-fuchsia-500 via-pink-500 to-orange-400",
  },
  {
    icon: Mail,
    label: "Email",
    value: "dolcecandyboutique@gmail.com",
    href: "mailto:dolcecandyboutique@gmail.com",
    gradient: "from-amber-400 to-orange-500",
  },
];

export function Contact() {
  return (
    <section
      id="contacto"
      className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-white to-candy-cream"
    >
      <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-candy-pink/15 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-candy-gold/15 blur-3xl -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-script text-2xl text-candy-gold">
            ¡Hablemos!
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-candy-espresso mt-2 heading-underline">
            Contáctanos
          </h2>
          <p className="mt-6 text-lg text-candy-espresso/70 leading-relaxed">
            ¿Tienes dudas, quieres hacer un pedido o solo decirnos hola?
            Escríbenos por cualquiera de estos canales y te responderemos lo
            antes posible.
          </p>
        </div>

        {/* Contact methods */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {CONTACT_METHODS.map((m) => (
            <a
              key={m.label}
              href={m.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-3xl p-7 border border-candy-pink/10 shadow-lg shadow-candy-pink/5 lift-on-hover text-center"
            >
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${m.gradient} text-white shadow-lg mb-4 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500`}
              >
                <m.icon className="w-8 h-8" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-candy-gold mb-1">
                {m.label}
              </p>
              <p className="font-display font-bold text-lg text-candy-espresso break-all">
                {m.value}
              </p>
            </a>
          ))}
        </div>

        {/* Big WhatsApp CTA */}
        <div className="relative bg-gradient-to-br from-candy-espresso via-candy-cocoa to-candy-espresso rounded-3xl p-8 sm:p-12 overflow-hidden">
          <div className="absolute inset-0 bg-dots-gold opacity-20" />
          <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-candy-pink/20 blur-3xl" />
          <div className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full bg-candy-gold/20 blur-3xl" />

          <div className="relative flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1 text-center lg:text-left">
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
                Haz tu pedido ahora
                <br />
                por <span className="text-gradient-rainbow">WhatsApp</span>
              </h3>
              <p className="mt-4 text-white/70 leading-relaxed">
                Chatea directamente con nosotros. Te ayudamos a elegir las
                mejores golosinas, confirmamos disponibilidad y coordinamos la
                entrega. Delivery en Caracas y envíos a todo el país por MRW.
              </p>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-2xl shadow-green-500/30 hover:scale-105 transition-transform whitespace-nowrap"
            >
              <MessageCircle className="w-6 h-6" />
              +58 412 2861719
            </a>
          </div>
        </div>

        {/* Quick info */}
        <div className="mt-10 grid sm:grid-cols-2 gap-4">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-candy-pink/15 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-candy-pink shrink-0 mt-0.5" />
            <div>
              <p className="font-display font-bold text-candy-espresso">
                2 sedes en Caracas
              </p>
              <p className="text-sm text-candy-espresso/70">
                Campo Claro · El Bosque
              </p>
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-candy-pink/15 flex items-start gap-3">
            <Clock className="w-5 h-5 text-candy-gold shrink-0 mt-0.5" />
            <div>
              <p className="font-display font-bold text-candy-espresso">
                Abierto toda la semana
              </p>
              <p className="text-sm text-candy-espresso/70">
                Desde las 8 AM · Consulta horarios por sede
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-candy-espresso text-white pt-16 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-dots-pink opacity-10" />
      <div className="absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-candy-pink/15 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative">
        <div className="grid md:grid-cols-12 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/dolce/logo-espiral.png"
                alt="Dolce Candy Boutique"
                className="w-14 h-14 object-contain"
              />
              <div className="leading-none">
                <p className="font-display font-bold text-xl">Dolce Candy</p>
                <p className="font-script text-candy-gold">Boutique</p>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed max-w-sm">
              El primer Coffee Candy Bar de Venezuela. La combinación perfecta
              entre el mejor café y las golosinas más exclusivas del mundo.
              Como un niño en una dulcería. 🍭
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.instagram.com/dolce.candy.boutique"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-fuchsia-500 hover:via-pink-500 hover:to-orange-400 flex items-center justify-center transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-green-400 hover:to-emerald-500 flex items-center justify-center transition-all"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="mailto:dolcecandyboutique@gmail.com"
                aria-label="Email"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-amber-400 hover:to-orange-500 flex items-center justify-center transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h4 className="font-display font-bold text-candy-gold uppercase text-sm tracking-wider mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Concepto", href: "#concepto" },
                { label: "Catálogo", href: "#catalogo" },
                { label: "Categorías", href: "#categorias" },
                { label: "Reviews", href: "#reviews" },
                { label: "Sedes", href: "#sedes" },
                { label: "Contacto", href: "#contacto" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/70 hover:text-candy-pink transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sedes */}
          <div className="md:col-span-4">
            <h4 className="font-display font-bold text-candy-gold uppercase text-sm tracking-wider mb-4">
              Nuestras sedes
            </h4>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-display font-bold text-white">Campo Claro</p>
                <p className="text-white/60 leading-relaxed">
                  Avenida Principal de Campo Claro, Edificio San Antonio
                </p>
                <p className="text-candy-pink mt-1">
                  Lun-Vier 8AM-6PM · Sáb 10AM-4PM
                </p>
              </div>
              <div>
                <p className="font-display font-bold text-white">El Bosque</p>
                <p className="text-white/60 leading-relaxed">
                  Av. Principal del Bosque, Edificio El Bosque
                </p>
                <p className="text-candy-pink mt-1">
                  Lun-Vier 9AM-7PM · Sáb 10AM-6PM · Dom 12PM-6PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>
            © {new Date().getFullYear()} Dolce Candy Boutique · Caracas,
            Venezuela
          </p>
          <p className="flex items-center gap-1.5">
            Hecho con <span className="text-candy-pink">❤</span> para los amantes
            de los dulces
          </p>
        </div>
      </div>
    </footer>
  );
}

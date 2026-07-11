'use client'

import { MapPin, Clock, Navigation, Phone, ExternalLink } from "lucide-react";

type Location = {
  name: string;
  area: string;
  address: string;
  reference: string;
  image: string;
  schedule: { day: string; hours: string; closed?: boolean }[];
  mapsUrl: string;
  accent: string;
};

const LOCATIONS: Location[] = [
  {
    name: "Campo Claro",
    area: "Caracas",
    address: "Avenida Principal de Campo Claro, Edificio San Antonio",
    reference:
      "Bajando por la calle de la taberna El Greco, en la siguiente esquina, frente a la Pescadería Puerto Santo. Local de toldos de rayas rojas.",
    image: "/dolce/campo-claro.jpeg",
    schedule: [
      { day: "Lunes a Viernes", hours: "8:00 AM - 6:00 PM" },
      { day: "Sábado", hours: "10:00 AM - 4:00 PM" },
      { day: "Domingo", hours: "Cerrado", closed: true },
    ],
    mapsUrl:
      "https://www.google.com/maps/place/Dolce+Candy+boutique/@10.4921324,-66.8311459,20z/data=!4m6!3m5!1s0x8c2a592bab8cb72b:0x193d00d576f1fa49!8m2!3d10.49191!4d-66.8312609!16s%2Fg%2F11sg06nlzq",
    accent: "from-red-500 to-rose-600",
  },
  {
    name: "El Bosque",
    area: "Caracas",
    address: "Av. Principal del Bosque, Edificio El Bosque",
    reference:
      "Local de la esquina con Santa Marias Rojas, frente al módulo de policía, bajando hacia Chacaito.",
    image: "/dolce/el-bosque.jpeg",
    schedule: [
      { day: "Lunes a Viernes", hours: "9:00 AM - 7:00 PM" },
      { day: "Sábado", hours: "10:00 AM - 6:00 PM" },
      { day: "Domingo", hours: "12:00 PM - 6:00 PM" },
    ],
    mapsUrl: "https://www.google.com/maps/search/Dolce+Candy+Boutique+El+Bosque+Caracas",
    accent: "from-pink-500 to-fuchsia-600",
  },
];

const WHATSAPP_URL = "https://wa.me/584122861719";

export function Locations() {
  return (
    <section id="sedes" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-candy-cream to-white -z-10" />
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-candy-pink/10 blur-3xl -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-candy-pink/10 mb-4">
            <MapPin className="w-4 h-4 text-candy-pink" />
            <span className="text-sm font-semibold text-candy-berry">
              Encuéntranos
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-candy-espresso heading-underline">
            Nuestras sedes
          </h2>
          <p className="mt-6 text-lg text-candy-espresso/70 leading-relaxed">
            Dos tiendas en las mejores zonas de Caracas. Ven a vivir la
            experiencia Dolce Candy Boutique, o pide por delivery y te lo
            llevamos a casa.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.name}
              className="group bg-white rounded-3xl overflow-hidden border border-candy-pink/10 shadow-xl shadow-candy-pink/5 lift-on-hover"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={loc.image}
                  alt={`Sede ${loc.name}`}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${loc.accent} opacity-40 mix-blend-multiply`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Location badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-candy-berry text-xs font-bold">
                    <MapPin className="w-3.5 h-3.5" />
                    {loc.area}
                  </span>
                </div>

                {/* Title overlay */}
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="font-script text-candy-gold text-lg leading-none">
                    Sede
                  </p>
                  <h3 className="font-display font-bold text-3xl leading-tight">
                    {loc.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-7">
                {/* Address */}
                <div className="mb-4">
                  <p className="text-sm font-bold uppercase tracking-wider text-candy-gold mb-1">
                    Dirección
                  </p>
                  <p className="text-candy-espresso font-medium leading-snug mb-2">
                    {loc.address}
                  </p>
                  <p className="text-sm text-candy-espresso/60 leading-relaxed">
                    {loc.reference}
                  </p>
                </div>

                {/* Schedule */}
                <div className="mb-5">
                  <p className="text-sm font-bold uppercase tracking-wider text-candy-gold mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Horarios
                  </p>
                  <div className="space-y-1.5">
                    {loc.schedule.map((s) => (
                      <div
                        key={s.day}
                        className="flex items-center justify-between py-1.5 border-b border-candy-pink/8 last:border-0"
                      >
                        <span className="text-sm font-medium text-candy-espresso/80">
                          {s.day}
                        </span>
                        <span
                          className={`text-sm font-semibold ${
                            s.closed
                              ? "text-red-500"
                              : "text-candy-berry"
                          }`}
                        >
                          {s.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r ${loc.accent} text-white font-semibold px-4 py-3 rounded-2xl shadow-lg hover:-translate-y-0.5 transition-all`}
                  >
                    <Navigation className="w-4 h-4" />
                    Cómo llegar
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-candy-pink/10 text-candy-berry font-semibold px-4 py-3 rounded-2xl hover:bg-candy-pink/20 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Pide por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Delivery banner */}
        <div className="mt-8 bg-gradient-to-r from-candy-gold/15 via-candy-pink/15 to-candy-violet/15 rounded-3xl p-6 sm:p-8 border border-candy-pink/20 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <div className="text-4xl sm:text-5xl">🚚</div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-display font-bold text-xl text-candy-espresso">
              Delivery en Caracas + envíos nacionales por MRW
            </h3>
            <p className="text-sm text-candy-espresso/70 mt-1">
              Pídenos por WhatsApp y recíbelo donde estés. Cobertura nacional en
              Venezuela.
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-candy-espresso text-white font-semibold px-6 py-3 rounded-2xl hover:bg-candy-cocoa transition-colors"
          >
            Solicitar delivery
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

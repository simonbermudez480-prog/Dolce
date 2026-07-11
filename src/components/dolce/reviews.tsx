'use client'

import { Instagram, Play, Heart, MessageCircle, ArrowRight } from "lucide-react";

const REVIEWS = [
  {
    title: "¡SNICKERS XTREME! ❤️",
    handle: "@dolce.candy.boutique",
    image: "/dolce/snickers.png",
    likes: "1.2k",
    comments: "84",
    color: "from-amber-500 to-orange-600",
  },
  {
    title: "¡PIÑAS 4D de AMOS! 🍍",
    handle: "@dolce.candy.boutique",
    image: "/dolce/amos.png",
    likes: "987",
    comments: "62",
    color: "from-yellow-400 to-amber-500",
  },
  {
    title: "¡EL PEPINO PICANTE DE CHEETOS! 🥒",
    handle: "@dolce.candy.boutique",
    image: "/dolce/cheetos.png",
    likes: "1.5k",
    comments: "112",
    color: "from-lime-400 to-green-500",
  },
  {
    title: "¡KINDER DELICE! 🍫",
    handle: "@dolce.candy.boutique",
    image: "/dolce/feastables.png",
    likes: "856",
    comments: "47",
    color: "from-amber-600 to-yellow-700",
  },
];

const STATS = [
  { value: "+50", label: "Golosinas probadas en vivo" },
  { value: "+500", label: "Clientes felices" },
  { value: "2", label: "Sedes en Caracas" },
  { value: "100%", label: "Dulces importados" },
];

export function Reviews() {
  return (
    <section
      id="reviews"
      className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-white via-candy-cream to-white"
    >
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-candy-pink/10 blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-candy-gold/10 blur-3xl -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 mb-4">
            <Instagram className="w-4 h-4 text-white" />
            <span className="text-sm font-semibold text-white">
              Candy Reviews en vivo
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-candy-espresso heading-underline">
            ¿Quieres ver cómo saben?
          </h2>
          <p className="mt-6 text-lg text-candy-espresso/70 leading-relaxed">
            Cada semana probamos nuevas golosinas en nuestros reels de
            Instagram. Descubre las texturas, sabores y reacciones antes de
            venir a probarlas. ¡Más de 50 golosinas ya probadas en vivo!
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {REVIEWS.map((r, i) => (
            <a
              key={r.title}
              href="https://www.instagram.com/dolce.candy.boutique/reels"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[9/14] rounded-3xl overflow-hidden bg-candy-espresso lift-on-hover"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Background image */}
              <img
                src={r.image}
                alt={r.title}
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-110 transition-all duration-700"
              />

              {/* Gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t ${r.color} opacity-30 mix-blend-multiply group-hover:opacity-50 transition-opacity`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/30 transition-all">
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                </div>
              </div>

              {/* Top label */}
              <div className="absolute top-3 left-3 right-3 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  REEL
                </span>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="text-xs text-white/70 mb-1">{r.handle}</p>
                <h3 className="font-display font-bold text-base leading-tight mb-2 line-clamp-2">
                  {r.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-white/80">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-white/80" />
                    {r.likes}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" />
                    {r.comments}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Stats banner */}
        <div className="bg-gradient-to-r from-candy-pink via-candy-rose to-candy-berry rounded-3xl p-8 sm:p-10 shadow-2xl shadow-candy-pink/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-dots-pink opacity-30" />
          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center text-white">
                <p className="font-display font-bold text-4xl sm:text-5xl tracking-tight">
                  {s.value}
                </p>
                <p className="mt-1 text-sm font-medium text-white/80">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href="https://www.instagram.com/dolce.candy.boutique"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-candy-berry font-bold hover:gap-3 transition-all"
          >
            Síguenos en Instagram @dolce.candy.boutique
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

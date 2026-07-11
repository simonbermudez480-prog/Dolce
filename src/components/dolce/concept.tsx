'use client'

import { Coffee, Candy, Sparkles, Heart } from "lucide-react";

const PILLARS = [
  {
    icon: Coffee,
    title: "Café de especialidad",
    desc: "Baristas expertos que preparan cada taza con dedicación. Espresso, latte, cold brew y más.",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
    text: "text-amber-700",
  },
  {
    icon: Candy,
    title: "Golosinas del mundo",
    desc: "Más de 50 dulces raros y exclusivos importados: Lindt Dubai, Feastables, Nerds, Amos y muchos más.",
    color: "from-pink-400 to-rose-500",
    bg: "bg-pink-50",
    text: "text-rose-700",
  },
  {
    icon: Sparkles,
    title: "Experiencia única",
    desc: "El primer Coffee Candy Bar de Venezuela. Un espacio donde el café y el dulce se encuentran.",
    color: "from-violet-400 to-purple-500",
    bg: "bg-violet-50",
    text: "text-violet-700",
  },
];

export function Concept() {
  return (
    <section id="concepto" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-candy-cream to-white -z-10" />
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-candy-pink/10 blur-3xl -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-script text-2xl text-candy-gold">
            Nuestro concepto
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-candy-espresso mt-2 heading-underline">
            Dos mundos en un solo lugar
          </h2>
          <p className="mt-6 text-lg text-candy-espresso/70 leading-relaxed">
            En Dolce Candy Boutique reinventamos la experiencia de ir a una
            dulcería. Combinamos el arte del café de especialidad con las
            golosinas más exclusivas del mundo, en un espacio acogedor donde
            cada visita es una invitación a ser niño otra vez. Cada producto
            que llega a nuestras tiendas es seleccionado cuidadosamente para
            sorprender tu paladar y despertar tu sentido de maravilla.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className={`group relative ${p.bg} rounded-3xl p-8 border border-white shadow-lg shadow-black/5 lift-on-hover overflow-hidden`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${p.color} opacity-10 group-hover:scale-150 transition-transform duration-700`}
              />
              <div
                className={`relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${p.color} text-white shadow-lg mb-6`}
              >
                <p.icon className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-2xl text-candy-espresso mb-3">
                {p.title}
              </h3>
              <p className="text-candy-espresso/70 leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <div className="relative bg-gradient-to-br from-candy-pink/5 via-candy-gold/5 to-candy-violet/5 rounded-3xl p-8 sm:p-10 border border-candy-pink/15">
            <Heart className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 text-candy-pink fill-candy-pink bg-candy-cream rounded-full p-1" />
            <p className="font-script text-2xl sm:text-3xl text-candy-berry leading-relaxed">
              "La combinación perfecta entre el mejor café y las golosinas más
              exclusivas en un solo lugar."
            </p>
            <p className="mt-4 text-sm font-semibold text-candy-espresso/60 uppercase tracking-wider">
              — Dolce Candy Boutique
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

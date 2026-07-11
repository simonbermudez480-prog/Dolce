'use client'

import { Candy, Coffee, Cookie, IceCream, Cake, Gift } from "lucide-react";

const CATEGORIES = [
  {
    icon: Candy,
    title: "Chupetas",
    desc: "Paletas artesanales y de marcas internacionales",
    count: "+15 tipos",
    gradient: "from-pink-400 via-rose-400 to-red-400",
    glow: "bg-rose-400/20",
  },
  {
    icon: Coffee,
    title: "Café de especialidad",
    desc: "Espresso, latte, cappuccino, cold brew y más",
    count: "Baristas expertos",
    gradient: "from-amber-700 via-amber-600 to-yellow-600",
    glow: "bg-amber-400/20",
  },
  {
    icon: Cookie,
    title: "Chocolates",
    desc: "Lindt Dubai, Feastables, Hershey's y exclusivos",
    count: "+20 variedades",
    gradient: "from-amber-900 via-amber-800 to-orange-900",
    glow: "bg-orange-400/20",
  },
  {
    icon: IceCream,
    title: "Gomitas y Nerds",
    desc: "Nerds Clusters, Amos, gominolas importadas",
    count: "+12 tipos",
    gradient: "from-fuchsia-400 via-purple-400 to-violet-500",
    glow: "bg-violet-400/20",
  },
  {
    icon: Cake,
    title: "Tortas y postres",
    desc: "Tortas caseras, brownies y delicias recién hechas",
    count: "Recién horneado",
    gradient: "from-rose-400 via-pink-400 to-fuchsia-400",
    glow: "bg-pink-400/20",
  },
  {
    icon: Gift,
    title: "Candy Lab",
    desc: "Ediciones especiales, virales y combinaciones únicas",
    count: "Exclusivo Dolce",
    gradient: "from-teal-400 via-emerald-400 to-cyan-400",
    glow: "bg-emerald-400/20",
  },
];

export function Categories() {
  return (
    <section
      id="categorias"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-candy-espresso -z-10" />
      <div className="absolute inset-0 bg-dots-gold opacity-30 -z-10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-candy-pink/20 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-candy-gold/15 blur-3xl -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-script text-2xl text-candy-gold">
            Para cada antojo
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-2">
            Nuestras{" "}
            <span className="text-gradient-rainbow">categorías</span>
          </h2>
          <p className="mt-6 text-lg text-white/70 leading-relaxed">
            Desde el café perfecto para empezar la mañana hasta el dulce más
            exótico del mundo. Tenemos todo lo que tu paladar pueda imaginar.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="group relative bg-white/5 backdrop-blur-sm rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-white/30 transition-all duration-500 hover:bg-white/10 overflow-hidden"
            >
              <div
                className={`absolute -top-10 -right-10 w-32 h-32 rounded-full ${cat.glow} blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative flex items-start gap-4">
                <div
                  className={`shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} text-white shadow-lg group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500`}
                >
                  <cat.icon className="w-7 h-7" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-display font-bold text-xl text-white">
                      {cat.title}
                    </h3>
                    <span className="text-xs font-semibold text-candy-gold bg-candy-gold/10 px-2 py-0.5 rounded-full whitespace-nowrap">
                      {cat.count}
                    </span>
                  </div>
                  <p className="text-sm text-white/65 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

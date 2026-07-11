'use client'

import { Star, ArrowUpRight, Sparkles, TrendingUp } from "lucide-react";

type Product = {
  name: string;
  brand: string;
  description: string;
  price: string;
  image: string;
  badge?: { label: string; variant: "new" | "best" | "limited" };
  accent: string;
};

const PRODUCTS: Product[] = [
  {
    name: "Lindt Dubai Pistachio",
    brand: "Lindt · Edición Limitada",
    description:
      "El chocolate viral de Instagram. Relleno cremoso de pistacho y un toque crujiente de kunafa.",
    price: "$15.00",
    image: "/dolce/dubai-choc.jpg",
    badge: { label: "Edición Limitada", variant: "limited" },
    accent: "from-emerald-400 to-teal-500",
  },
  {
    name: "Feastables Milk Chocolate",
    brand: "Feastables · MrBeast",
    description:
      "El chocolate de MrBeast. Sabor ultra cremoso con solo 5 ingredientes de alta calidad.",
    price: "$6.00",
    image: "/dolce/feastables.png",
    badge: { label: "Nuevo", variant: "new" },
    accent: "from-amber-400 to-orange-500",
  },
  {
    name: "Nerds Gummy Clusters",
    brand: "Nerds · Bestseller",
    description:
      "Gominolas masticables recubiertas de Nerds crujientes. Explosión de sabor en cada bocado.",
    price: "$5.50",
    image: "/dolce/nerds-clusters.jpg",
    badge: { label: "Bestseller", variant: "best" },
    accent: "from-fuchsia-400 to-pink-500",
  },
  {
    name: "Snickers Xtreme",
    brand: "Snickers · Candy Lab",
    description:
      "El Snickers más intenso: doble caramelo, doble maní y triple chocolate. Una bomba de sabor.",
    price: "$4.50",
    image: "/dolce/snickers.png",
    badge: { label: "Candy Lab", variant: "new" },
    accent: "from-amber-600 to-yellow-700",
  },
  {
    name: "Amos Piñas 4D",
    brand: "Amos · Candy Lab",
    description:
      "Gominolas 4D con sabor a piña tropical. Textura suave y forma divertida en cada bocado.",
    price: "$4.00",
    image: "/dolce/amos.png",
    badge: { label: "Candy Lab", variant: "new" },
    accent: "from-yellow-400 to-amber-500",
  },
  {
    name: "Cheetos Pepino Picante",
    brand: "Cheetos · Candy Lab",
    description:
      "El snack viral mexicano: pepino con chile y limón. Crujiente, ácido y picante a la vez.",
    price: "$4.50",
    image: "/dolce/cheetos.png",
    badge: { label: "Viral", variant: "best" },
    accent: "from-lime-400 to-green-500",
  },
];

const WHATSAPP_URL = "https://wa.me/584122861719?text=Hola%20Dolce%20Candy%20%F0%9F%8D%AD%20quiero%20hacer%20un%20pedido";

const BADGE_STYLES = {
  new: "bg-candy-mint/20 text-emerald-700 border-emerald-300",
  best: "bg-candy-gold/20 text-amber-800 border-amber-300",
  limited: "bg-candy-pink/20 text-candy-berry border-candy-pink/40",
};

export function Catalog() {
  return (
    <section
      id="catalogo"
      className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-candy-cream to-white"
    >
      <div className="absolute top-20 left-0 w-80 h-80 rounded-full bg-candy-gold/15 blur-3xl -z-10" />
      <div className="absolute bottom-20 right-0 w-96 h-96 rounded-full bg-candy-pink/15 blur-3xl -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-candy-pink/10 mb-4">
            <TrendingUp className="w-4 h-4 text-candy-pink" />
            <span className="text-sm font-semibold text-candy-berry">
              Lo más buscado
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-candy-espresso heading-underline">
            Golosinas destacadas
          </h2>
          <p className="mt-6 text-lg text-candy-espresso/70 leading-relaxed">
            Una selección de los dulces más virales y exclusivos que puedes
            encontrar en nuestras tiendas. Marcas internacionales, ediciones
            limitadas y los favoritos de nuestros clientes.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {PRODUCTS.map((p) => (
            <article
              key={p.name}
              className="group relative bg-white rounded-3xl p-5 sm:p-6 border border-candy-pink/10 shadow-lg shadow-candy-pink/5 lift-on-hover overflow-hidden"
            >
              {/* Decorative gradient */}
              <div
                className={`absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${p.accent} opacity-10 group-hover:opacity-25 group-hover:scale-125 transition-all duration-700`}
              />

              {/* Badge */}
              {p.badge && (
                <span
                  className={`absolute top-4 right-4 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${BADGE_STYLES[p.badge.variant]}`}
                >
                  <Sparkles className="w-3 h-3" />
                  {p.badge.label}
                </span>
              )}

              {/* Image */}
              <div className="relative aspect-square mb-5 rounded-2xl bg-gradient-to-br from-candy-cream to-white overflow-hidden flex items-center justify-center">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-contain p-3 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-wider text-candy-gold mb-1">
                  {p.brand}
                </p>
                <h3 className="font-display font-bold text-xl text-candy-espresso mb-2">
                  {p.name}
                </h3>
                <p className="text-sm text-candy-espresso/65 leading-relaxed mb-4 min-h-[3.5rem]">
                  {p.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-candy-pink/10">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-2xl text-candy-berry">
                      {p.price}
                    </span>
                    <span className="text-xs text-candy-espresso/50">ref.</span>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pedir ${p.name} por WhatsApp`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-candy-pink/10 text-candy-berry hover:bg-gradient-to-br hover:from-candy-pink hover:to-candy-rose hover:text-white transition-all group-hover:scale-110"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-candy-espresso/70 font-medium">
            ¿Quieres ver el catálogo completo?
          </p>
          <a
            href="https://www.instagram.com/dolce.candy.boutique"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-candy-pink to-candy-rose text-white font-bold px-6 py-3 rounded-full shadow-lg shadow-candy-pink/30 hover:-translate-y-0.5 transition-all"
          >
            <Star className="w-4 h-4 fill-white" />
            Ver todas las golosinas en Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

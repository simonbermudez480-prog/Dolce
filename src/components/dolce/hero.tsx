'use client'

import { ArrowRight, Coffee, Candy, Star, Sparkles, MapPin } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/584122861719?text=Hola%20Dolce%20Candy%20%F0%9F%8D%AD%20quiero%20hacer%20un%20pedido";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-candy-cream via-white to-rose-50" />

      {/* Gradient blobs */}
      <div className="absolute top-20 -left-20 w-[420px] h-[420px] rounded-full bg-candy-pink/30 blur-3xl animate-blob -z-10" />
      <div className="absolute top-40 -right-32 w-[460px] h-[460px] rounded-full bg-candy-gold/25 blur-3xl animate-blob delay-700 -z-10" />
      <div className="absolute -bottom-32 left-1/3 w-[380px] h-[380px] rounded-full bg-candy-violet/20 blur-3xl animate-blob delay-500 -z-10" />

      {/* Dotted texture */}
      <div className="absolute inset-0 bg-dots-pink opacity-60 -z-10" />

      {/* Floating candy images */}
      <img
        src="/dolce/chupeta1.png"
        alt=""
        aria-hidden
        className="absolute top-[14%] left-[6%] w-20 sm:w-28 lg:w-36 animate-float drop-shadow-2xl -rotate-12 hidden sm:block"
      />
      <img
        src="/dolce/caramelodolce.png"
        alt=""
        aria-hidden
        className="absolute top-[22%] right-[8%] w-24 sm:w-32 lg:w-40 animate-float-slow drop-shadow-2xl rotate-12 hidden sm:block"
      />
      <img
        src="/dolce/chupeta3.png"
        alt=""
        aria-hidden
        className="absolute bottom-[12%] left-[12%] w-20 sm:w-28 lg:w-32 animate-float-slow drop-shadow-2xl rotate-6 hidden md:block"
      />
      <img
        src="/dolce/chocolate.svg"
        alt=""
        aria-hidden
        className="absolute bottom-[18%] right-[6%] w-24 sm:w-32 lg:w-40 animate-float drop-shadow-2xl -rotate-6 hidden md:block"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: text */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pink mb-6 animate-fade-up">
              <Sparkles className="w-4 h-4 text-candy-gold" />
              <span className="text-sm font-semibold text-candy-berry">
                El primer Coffee Candy Bar de Venezuela
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-candy-espresso animate-fade-up delay-100">
              Como un niño
              <br />
              en una{" "}
              <span className="text-gradient-candy">dulcería</span>
              <span className="inline-block ml-2 animate-wiggle">🍭</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-candy-espresso/75 max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-fade-up delay-200">
              La combinación perfecta entre el mejor café y las golosinas más
              exclusivas del mundo. Descubre los dulces más raros y deliciosos,
              directo en pleno corazón de Caracas.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start animate-fade-up delay-300">
              <a
                href="#catalogo"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-candy-pink to-candy-rose text-white font-bold px-7 py-4 rounded-full shadow-xl shadow-candy-pink/30 hover:shadow-2xl hover:shadow-candy-pink/40 hover:-translate-y-0.5 transition-all"
              >
                Ver catálogo de golosinas
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-candy-berry font-bold px-7 py-4 rounded-full border-2 border-candy-pink/30 hover:border-candy-pink hover:bg-candy-pink/5 transition-all"
              >
                Hacer pedido ahora
              </a>
            </div>

            {/* Quick badges */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 justify-center lg:justify-start animate-fade-up delay-500">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-candy-gold fill-candy-gold"
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-candy-espresso/70">
                  +500 clientes felices
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-candy-espresso/70">
                <Coffee className="w-5 h-5 text-candy-cocoa" />
                Café de especialidad
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-candy-espresso/70">
                <Candy className="w-5 h-5 text-candy-pink" />
                +50 golosinas importadas
              </div>
            </div>
          </div>

          {/* Right: visual */}
          <div className="lg:col-span-5 relative animate-fade-up delay-300">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Spiral logo disc */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-[85%] h-[85%] rounded-full bg-white shadow-2xl shadow-candy-pink/20 flex items-center justify-center animate-pulse-glow">
                  <img
                    src="/dolce/logo-espiral.png"
                    alt="Dolce Candy Boutique"
                    className="w-[80%] h-[80%] object-contain animate-spin-slow"
                  />
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -top-2 -right-2 sm:top-4 sm:right-0 glass rounded-2xl p-3 sm:p-4 shadow-xl rotate-6 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-candy-gold/20 flex items-center justify-center">
                    <Coffee className="w-5 h-5 text-candy-gold" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-display font-bold text-candy-espresso text-sm">
                      Coffee Bar
                    </p>
                    <p className="text-xs text-candy-espresso/60">
                      Café + Dulces
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-2 -left-2 sm:bottom-6 sm:left-0 glass rounded-2xl p-3 sm:p-4 shadow-xl -rotate-6 animate-float-slow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-candy-pink/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-candy-pink" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-display font-bold text-candy-espresso text-sm">
                      2 sedes en Caracas
                    </p>
                    <p className="text-xs text-candy-espresso/60">
                      Campo Claro · El Bosque
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 inset-x-0 py-3 bg-gradient-to-r from-candy-pink via-candy-rose to-candy-berry text-white overflow-hidden">
        <div className="marquee-track animate-marquee">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 px-4">
              {[
                "🍭 +50 golosinas importadas",
                "☕ Café de especialidad",
                "🚚 Delivery en Caracas",
                "📦 Envíos nacionales por MRW",
                "⭐ +500 clientes felices",
                "🍫 Chocolates exclusivos",
                "🍬 Chupetas artesanales",
                "📸 Reviews en vivo",
              ].map((item) => (
                <span
                  key={item}
                  className="font-display font-semibold text-sm sm:text-base whitespace-nowrap"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

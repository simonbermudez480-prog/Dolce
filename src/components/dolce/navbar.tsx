'use client'

import { useEffect, useState } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Concepto", href: "#concepto" },
  { label: "Catálogo", href: "#catalogo" },
  { label: "Categorías", href: "#categorias" },
  { label: "Reviews", href: "#reviews" },
  { label: "Sedes", href: "#sedes" },
  { label: "Contacto", href: "#contacto" },
];

const WHATSAPP_URL = "https://wa.me/584122861719?text=Hola%20Dolce%20Candy%20%F0%9F%8D%AD%20quiero%20hacer%20un%20pedido";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-3 sm:top-5 inset-x-0 z-[60] flex justify-center pointer-events-none px-3 sm:px-6">
      <nav
        className={`pointer-events-auto w-full max-w-6xl rounded-full transition-all duration-500 ${
          scrolled
            ? "glass nav-scrolled py-2 px-3 sm:px-5"
            : "bg-white/80 backdrop-blur-xl border border-white/60 py-3 px-4 sm:px-6"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2 shrink-0 group">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12">
              <img
                src="/dolce/logo-espiral.png"
                alt="Dolce Candy Boutique"
                className="absolute inset-0 w-full h-full object-contain group-hover:rotate-12 transition-transform duration-500"
              />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-bold text-[1.05rem] text-candy-berry tracking-tight">
                Dolce Candy
              </span>
              <span className="font-script text-candy-gold text-sm -mt-0.5">
                Boutique
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-full text-sm font-medium text-candy-espresso/80 hover:text-candy-berry hover:bg-candy-pink/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right CTAs */}
          <div className="flex items-center gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-candy-pink to-candy-rose text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-candy-pink/30 hover:shadow-xl hover:shadow-candy-pink/40 hover:-translate-y-0.5 transition-all"
            >
              <Phone className="w-4 h-4" />
              Pide por WhatsApp
            </a>

            {/* Mobile menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-candy-pink/10 text-candy-berry hover:bg-candy-pink/20 transition"
                  aria-label="Abrir menú"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[88vw] sm:w-[380px] bg-candy-cream border-l-2 border-candy-pink/30 p-0"
              >
                <SheetHeader className="p-6 pb-2">
                  <div className="flex items-center justify-between">
                    <SheetTitle className="flex items-center gap-3">
                      <img
                        src="/dolce/logo-espiral.png"
                        alt="Dolce Candy"
                        className="w-12 h-12 object-contain"
                      />
                      <div className="flex flex-col leading-none">
                        <span className="font-display font-bold text-candy-berry text-lg">
                          Dolce Candy
                        </span>
                        <span className="font-script text-candy-gold">
                          Boutique
                        </span>
                      </div>
                    </SheetTitle>
                    <SheetClose className="rounded-full p-1.5 hover:bg-candy-pink/10" />
                  </div>
                </SheetHeader>

                <div className="px-6 py-4 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <a
                        href={link.href}
                        className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium text-candy-espresso hover:bg-candy-pink/10 hover:text-candy-berry transition-colors group"
                      >
                        <span>{link.label}</span>
                        <span className="w-2 h-2 rounded-full bg-candy-gold/40 group-hover:bg-candy-pink transition-colors" />
                      </a>
                    </SheetClose>
                  ))}
                </div>

                <div className="px-6 mt-2 space-y-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-candy-pink to-candy-rose text-white font-semibold py-3.5 rounded-2xl shadow-lg shadow-candy-pink/30"
                  >
                    <Phone className="w-4 h-4" />
                    Pide por WhatsApp
                  </a>
                  <a
                    href="https://www.instagram.com/dolce.candy.boutique"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full border-2 border-candy-pink/30 text-candy-berry font-semibold py-3.5 rounded-2xl hover:bg-candy-pink/5"
                  >
                    @dolce.candy.boutique
                  </a>
                </div>

                <div className="px-6 mt-6 pt-6 border-t border-candy-pink/15 text-sm text-candy-espresso/70">
                  <p className="font-semibold text-candy-berry mb-1">
                    +58 412 2861719
                  </p>
                  <p className="leading-relaxed">
                    Delivery en Caracas y envíos nacionales por MRW
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </div>
  );
}

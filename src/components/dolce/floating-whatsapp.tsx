'use client'

import { useEffect, useState } from "react";
import { MessageCircle, ArrowUp } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/584122861719?text=Hola%20Dolce%20Candy%20%F0%9F%8D%AD%20quiero%20hacer%20un%20pedido";

export function FloatingWhatsApp() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Volver arriba"
          className="w-11 h-11 rounded-full bg-white shadow-lg border border-candy-pink/20 text-candy-berry flex items-center justify-center hover:bg-candy-pink hover:text-white transition-colors"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir por WhatsApp"
        className="group relative flex items-center gap-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-3 rounded-full shadow-2xl shadow-green-500/40 hover:scale-105 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-30" />
        <MessageCircle className="relative w-6 h-6" />
        <span className="relative hidden sm:inline font-bold pr-1">
          ¡Pide aquí!
        </span>
      </a>
    </div>
  );
}

import { Navbar } from "@/components/dolce/navbar";
import { Hero } from "@/components/dolce/hero";
import { Concept } from "@/components/dolce/concept";
import { Catalog } from "@/components/dolce/catalog";
import { Categories } from "@/components/dolce/categories";
import { Reviews } from "@/components/dolce/reviews";
import { Locations } from "@/components/dolce/locations";
import { Contact, Footer } from "@/components/dolce/contact";
import { FloatingWhatsApp } from "@/components/dolce/floating-whatsapp";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-candy-cream">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Concept />
        <Catalog />
        <Categories />
        <Reviews />
        <Locations />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

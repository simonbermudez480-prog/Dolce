import type { Metadata } from "next";
import { Fredoka, Quicksand, Pacifico } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const quicksand = Quicksand({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const pacifico = Pacifico({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Dolce Candy Boutique · El primer Coffee Candy Bar de Venezuela",
  description:
    "La combinación perfecta entre el mejor café y las golosinas más exclusivas del mundo. Descubre los dulces más raros y deliciosos. Como un niño en una dulcería. Sede Campo Claro y El Bosque, Caracas.",
  keywords: [
    "Dolce Candy Boutique",
    "Coffee Candy Bar",
    "dulces Caracas",
    "golosinas importadas",
    "café Caracas",
    "Campo Claro",
    "El Bosque",
    "candy shop Venezuela",
  ],
  authors: [{ name: "Dolce Candy Boutique" }],
  icons: {
    icon: "/dolce/favicon.png",
  },
  openGraph: {
    title: "Dolce Candy Boutique · Coffee Candy Bar",
    description:
      "El primer Coffee Candy Bar de Venezuela. Café de especialidad + golosinas exclusivas en Caracas.",
    siteName: "Dolce Candy Boutique",
    type: "website",
    locale: "es_VE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dolce Candy Boutique",
    description: "El primer Coffee Candy Bar de Venezuela",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${fredoka.variable} ${quicksand.variable} ${pacifico.variable} font-body antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

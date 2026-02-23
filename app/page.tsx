import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import StatsBar from "@/components/sections/StatsBar";
import ProductsSection from "@/components/sections/ProductsSection";
import AboutSection from "@/components/sections/AboutSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/layout/Footer";
import { supabaseAdmin } from "@/lib/supabase";
import type { Product } from "@/types";

// Página renderizada no servidor — busca produtos do Supabase
export default async function HomePage() {
  let products: Product[] = [];

  try {
    const db = supabaseAdmin();
    const { data } = await db
      .from("products")
      .select("*")
      .eq("active", true)
      .order("price", { ascending: true });

    products = (data as Product[]) ?? [];
  } catch {
    // Fallback: se o Supabase não estiver configurado ainda, usa dados de exemplo
    products = [
      {
        id: "1",
        name: "Guia Completo de Hipertrofia",
        description: "Periodização, exercícios, frequência e volume para ganho de massa muscular.",
        price: 4700,
        type: "ebook",
        active: true,
        created_at: "",
      },
      {
        id: "2",
        name: "Protocolo 12 Semanas",
        description: "Planilha com 12 semanas de periodização progressiva para iniciantes e intermediários.",
        price: 9700,
        type: "plan",
        active: true,
        created_at: "",
      },
      {
        id: "3",
        name: "Treino + Dieta Elite",
        description: "Plano de treino + guia de nutrição + calculadora de macros.",
        price: 14700,
        type: "combo",
        active: true,
        created_at: "",
      },
    ];
  }

  return (
    <main>
      <Navbar />
      <HeroSection />
      <StatsBar />
      <ProductsSection products={products} />
      <AboutSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CtaSection />
      <Footer />
    </main>
  );
}

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { GeoFencing } from "@/components/GeoFencing";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { Portal } from "@/components/Portal";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <Navbar />
      <Hero />
      <Features />
      <GeoFencing />
      <Pricing />
      <FAQ />
      <Portal />
      <Footer />
    </main>
  );
}
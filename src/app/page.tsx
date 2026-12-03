import { Hero } from "@/components/hero/Hero";
import { OurProducts } from "@/components/products/OurProducts";
import { Feature } from "@/components/feature/Feature";
import { Wellness } from "@/components/wellness/Wellness";
import { Footer } from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <OurProducts />
        <Feature />
        <Wellness />
      </main>
      <Footer />
    </>
  );
}

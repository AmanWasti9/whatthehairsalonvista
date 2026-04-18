import Nav from "@/components/salon/Nav";
import Hero from "@/components/salon/Hero";
import Services from "@/components/salon/Services";
import About from "@/components/salon/About";
import PriceList from "@/components/salon/PriceList";
import Highlights from "@/components/salon/Highlights";
import HoursGift from "@/components/salon/HoursGift";
import Reviews from "@/components/salon/Reviews";
import Footer from "@/components/salon/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "What The Hair? — Boutique Hair, Skin & Barber Salon · Vista, CA";
    const metaDesc = document.querySelector('meta[name="description"]');
    const content =
      "Boutique salon in Vista, California — hair, custom color, skin care, manicure, pedicure and barbering by licensed specialists.";
    if (metaDesc) metaDesc.setAttribute("content", content);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <Services />
      <About />
      <PriceList />
      <Highlights />
      <HoursGift />
      <Reviews />
      <Footer />
    </main>
  );
};

export default Index;

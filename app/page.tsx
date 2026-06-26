import Navbar                from "@/components/Navbar";
import Hero                  from "@/components/Hero";
import Karsilama             from "@/components/Karsilama";
import BurgerSecici          from "@/components/sections/BurgerSecici";
import DogalTazeLezzetli     from "@/components/sections/DogalTazeLezzetli";
import FlexAnimasyon         from "@/components/sections/FlexAnimasyon";
import SosyalMedya           from "@/components/SosyalMedya";
import MusteriYorumlari      from "@/components/MusteriYorumlari";
import Footer                from "@/components/Footer";

export default function AnaSayfa() {
  return (
    <>
      <Navbar />
      <Hero />
      <Karsilama />
      <BurgerSecici />
      <DogalTazeLezzetli />
      <FlexAnimasyon />
      <SosyalMedya />
      <MusteriYorumlari />
      <Footer />
    </>
  );
}

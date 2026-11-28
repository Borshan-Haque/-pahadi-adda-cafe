import { Preloader } from "@/components/Preloader";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { CinematicFood } from "@/components/sections/CinematicFood";
import { SignatureMenu } from "@/components/sections/SignatureMenu";
import { MomoExperience } from "@/components/sections/MomoExperience";
import { TeaRitual } from "@/components/sections/TeaRitual";
import { CafeExperience } from "@/components/sections/CafeExperience";
import { Gallery } from "@/components/sections/Gallery";
import { Reservation } from "@/components/sections/Reservation";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Navigation />
      <main>
        <Hero />
        <Story />
        <CinematicFood />
        <SignatureMenu />
        <MomoExperience />
        <TeaRitual />
        <CafeExperience />
        <Gallery />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}

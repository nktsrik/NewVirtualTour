import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BreadcrumbSection from "@/components/BreadcrumbSection";
import LocationSection from "@/components/LocationSection";
import GaleriPreview from "@/components/GaleriPreview";
import YoutubeSection from "@/components/YoutubeSection";
import HubungiKamiSection from "@/components/HubungiKamiSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <BreadcrumbSection />
      <LocationSection />
      <GaleriPreview />
      <YoutubeSection /> 
      <HubungiKamiSection />
    </main>
  );
}

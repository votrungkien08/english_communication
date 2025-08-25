import Image from "next/image";
import HeroSection from "./components/sections/HeroSection";
import FeaturesSection from "./components/sections/FutureSection";
import WhySection from "./components/sections/WhySection";
import ReviewSection from "./components/sections/ReviewSection";
import MediaSection from "./components/sections/MediaSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <WhySection />
      <ReviewSection />
      <MediaSection />
    </>
  );
}

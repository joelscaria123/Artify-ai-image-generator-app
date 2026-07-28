import { Footer } from "@/components/Footer";
import { GalleryShowcaseSection } from "@/components/GalleryShowCaseSection";
import { HomeHeroSection } from "@/components/HomeHeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { PricingSection } from "@/components/PricingSection";
import Testimonials from "@/components/Testimonials";
import { PricingTable } from "@clerk/nextjs";
   


export default function Home() {
  
  return (
   
   <main className="min-h-screen bg-background p-3 sm:p-4 lg:p-5">

    <HomeHeroSection/>  

    <GalleryShowcaseSection/>

    <HowItWorksSection/>

    <PricingSection/>

    <Testimonials/>

    <Footer/>

   </main>
  );
}

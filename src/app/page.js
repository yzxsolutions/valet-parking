'use client';


import ProcessSection from "@/components/sections/ProcessSection";
import HeroSection from "@/components/sections/HeroSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import ChooseUs from "@/components/sections/ChooseUsSection";
import TeamSection from "@/components/sections/TeamSection";


export default function Home() {

  return (
    <>
    <HeroSection />
    <ProcessSection />
    {/* <WhyChooseUsSection /> */}
    <ChooseUs />
    <TeamSection />
    </>
  );
}
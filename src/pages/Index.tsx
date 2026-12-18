import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import ImageSlideshow from "@/components/sections/ImageSlideshow";
import About from "@/components/sections/About";
import WhatIDo from "@/components/sections/WhatIDo";
import ExperienceCompact from "@/components/sections/ExperienceCompact";
import WallOfLove from "@/components/sections/WallOfLove";
import Footer from "@/components/sections/Footer";
import Community from "@/components/sections/Community";
import FeaturedContent from "@/components/sections/FeaturedContent";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const el = document.querySelector(location.hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <ImageSlideshow />
      <About />
      <WhatIDo />
      <ExperienceCompact />
      <Community />
      <FeaturedContent />
      <WallOfLove />
      <Footer />
    </div>
  );
};

export default Index;

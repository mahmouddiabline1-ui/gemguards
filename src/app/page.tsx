"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import Loader from "@/components/Loader/Loader";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";
import GrainOverlay from "@/components/ui/GrainOverlay";
import CustomCursor from "@/components/ui/CustomCursor";
import AmbientCanvas from "@/components/ui/AmbientCanvas";
import ScrollFX from "@/components/ui/ScrollFX";
import TransitionFlash from "@/components/ui/TransitionFlash";
import DirectionWrapper from "@/components/ui/DirectionWrapper";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Hero from "@/components/Hero/Hero";
import Services from "@/components/Services/Services";
import About from "@/components/About/About";
import Stats from "@/components/Stats/Stats";
import Clients from "@/components/Clients/Clients";
import Contact from "@/components/Contact/Contact";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const ControlRoom = dynamic(() => import("@/components/ControlRoom/ControlRoom"), {
  ssr: false,
});

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <LanguageProvider>
      {/* Cursor outside DirectionWrapper — fixed elements must not inherit dir="rtl" */}
      <CustomCursor />

      <DirectionWrapper>
        {/* Global cinematic layers */}
        <GrainOverlay />
        <AmbientCanvas />
        <ScrollFX />
        <TransitionFlash />

        {!loaded && <Loader onComplete={() => setLoaded(true)} />}

        <div
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.7s ease",
            pointerEvents: loaded ? "auto" : "none",
          }}
        >
          <SmoothScroll>
            <Navbar />
            <main>
              <Hero />
              <Services />
              <About />
              <ControlRoom />
              <Stats />
              <Clients />
              <Contact />
            </main>
            <Footer />
          </SmoothScroll>
        </div>
      </DirectionWrapper>
    </LanguageProvider>
  );
}

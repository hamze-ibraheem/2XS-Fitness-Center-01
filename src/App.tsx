import React, { useState } from "react";
import { Language, translationDict } from "./types";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import Pricing from "./components/Pricing";
import TrainerSpotlight from "./components/TrainerSpotlight";
import LayoverEstimator from "./components/LayoverEstimator";
import Testimonials from "./components/Testimonials";
import GymDetails from "./components/GymDetails";
import Footer from "./components/Footer";

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>("en");
  const [selectedPlan, setSelectedPlan] = useState<string>("");

  const activeTranslations = translationDict[currentLang];

  const handleSelectPlan = (planTitle: string) => {
    setSelectedPlan(planTitle);
    
    // Smooth scroll straight to the contact/pass reservation block
    const element = document.getElementById("visit");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] font-sans text-white select-none selection:bg-gym-red selection:text-white overflow-x-hidden antialiased">
      {/* Heavy iron atmospheric background light */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-gym-red/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[60vw] h-[60vw] bg-gym-red/[0.03] blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col justify-between min-h-screen">
        {/* Sticky Header with Language Switcher */}
        <Header
          currentLang={currentLang}
          setLang={setCurrentLang}
          langData={activeTranslations.nav}
        />

        {/* Core Content */}
        <main>
          {/* Hero Section */}
          <Hero langData={activeTranslations.hero} />

          {/* Pillars & Attributes Grid */}
          <WhyChooseUs langData={activeTranslations.why} />

          {/* Pricing Planes Subscriptions */}
          <Pricing
            langData={activeTranslations.plans}
            onSelectPlan={handleSelectPlan}
          />

          {/* Trainer Spot: Luis */}
          <TrainerSpotlight
            langData={activeTranslations.trainer}
            onSelectPlan={handleSelectPlan}
          />

          {/* Airport Layover & Visitor Focus Component */}
          <LayoverEstimator langData={activeTranslations.layover} />

          {/* Member Testimonials */}
          <Testimonials
            langData={activeTranslations.reviewsSection}
            currentLang={currentLang}
          />

          {/* Map, FAQ, Gym Floor Rules & Contact Booking form */}
          <GymDetails
            langData={activeTranslations.visit}
            faqData={activeTranslations.faq}
            policiesData={activeTranslations.policies}
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
          />
        </main>

        {/* Global Footer */}
        <Footer langData={activeTranslations.footer} />

        {/* Floating action button */}
        <a
          href="https://auroraadv.co/?tab=wizard"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-[120px] h-[120px] rounded-full bg-gym-red hover:bg-[#c00014] text-white font-condensed font-black text-center leading-tight shadow-[0_8px_30px_rgba(229,0,26,0.5)] hover:scale-105 transition-all p-3 border-2 border-white/20 uppercase tracking-widest text-sm"
        >
          Get this website for only $999
        </a>
      </div>
    </div>
  );
}

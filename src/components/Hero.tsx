import React from "react";
import { Flame, Star, Users, Award } from "lucide-react";
import { TranslationSchema } from "../types";

interface HeroProps {
  langData: TranslationSchema["hero"];
}

export default function Hero({ langData }: HeroProps) {
  return (
    <section id="home" className="relative gritty-grain overflow-hidden min-h-[90vh] flex items-center bg-[#0d0d0d]">
      {/* Gritty high-contrast raw iron background image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(13, 13, 13, 0.95) 20%, rgba(13, 13, 13, 0.6) 60%, rgba(229, 0, 26, 0.1) 100%), url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1920')`,
        }}
        aria-hidden="true"
      />

      {/* Decorative metal texture plate grid lines */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }}
      />

      {/* Extreme hot spot lighting gradient overlay */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gym-red/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-gym-red/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Column */}
          <div className="lg:col-span-8 space-y-7 text-left">
            
            {/* Language Banner Hook */}
            <div className="inline-flex items-center space-x-2 bg-gym-red/10 border border-gym-red/30 px-3.5 py-1.5 rounded-full text-gym-red font-mono text-xs font-bold tracking-widest uppercase">
              <Flame className="h-4 w-4 animate-pulse stroke-[2.5]" />
              <span>{langData.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-condensed font-black text-5xl sm:text-6xl md:text-7xl lg:text-[100px] leading-[0.85] italic uppercase tracking-tighter text-white">
              {langData.headline.split(".").map((part, idx, arr) => {
                const colors = ["text-white", "text-neutral-400", "text-gym-red"];
                const activeColor = colors[idx] || "text-white";
                const spacing = idx < arr.length - 1 ? "." : "";
                if (!part.trim()) return null;
                return (
                  <span key={idx} className="block last:text-gym-red">
                    <span className={activeColor}>{part.trim()}</span>
                    <span className="text-gym-red/80">{spacing}</span>
                  </span>
                );
              })}
            </h1>

            {/* Subtext */}
            <p className="font-sans text-lg md:text-xl text-neutral-400 max-w-xl font-normal leading-relaxed uppercase tracking-wider text-xs font-semibold">
              ENTRENA DURO / TRAIN HARD. {langData.subheadline}
            </p>

            {/* Heavy Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href="#pricing"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-gym-red hover:bg-[#c00014] text-white font-condensed font-black tracking-widest text-lg uppercase rounded-lg transition-all shadow-[0_4px_15px_rgba(229,0,26,0.3)] hover:shadow-[0_6px_20px_rgba(229,0,26,0.5)] transform hover:-translate-y-0.5"
              >
                <span>{langData.ctaPass}</span>
                <span className="ml-2 font-mono group-hover:translate-x-1.5 transition-transform">→</span>
              </a>
              <a
                href="#visit"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white hover:border-gym-red hover:bg-gym-red hover:text-white text-white font-condensed font-black tracking-widest text-lg uppercase rounded-lg transition-all"
              >
                {langData.ctaJoin}
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="grid grid-cols-3 gap-4 pt-10 border-t border-gym-gray/50 max-w-lg">
              <div className="flex flex-col">
                <span className="font-condensed text-3xl font-black text-white leading-none">200+</span>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider mt-1.5 flex items-center">
                  <Users className="h-3 w-3 text-gym-red mr-1 shrink-0" />
                  {langData.statsActive}
                </span>
              </div>
              <div className="flex flex-col border-l border-gym-gray/60 pl-4">
                <span className="font-condensed text-3xl font-black text-gym-red leading-none">4.5 ★</span>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider mt-1.5 flex items-center">
                  <Star className="h-3 w-3 text-amber-500 fill-amber-500 mr-1 shrink-0" />
                  {langData.statsReviews}
                </span>
              </div>
              <div className="flex flex-col border-l border-gym-gray/60 pl-4">
                <span className="font-condensed text-3xl font-black text-white leading-none">15+ Yrs</span>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider mt-1.5 flex items-center">
                  <Award className="h-3 w-3 text-gym-red mr-1 shrink-0" />
                  {langData.statsLoyalty}
                </span>
              </div>
            </div>
          </div>

          {/* Decorative Lifting Plate Silhouette block (Isometric / Bold visual) */}
          <div className="hidden lg:col-span-4 lg:flex justify-end relative">
            <div className="relative w-80 h-96 border-2 border-gym-gray/40 rounded-3xl p-6 flex flex-col justify-between bg-gym-gray/10 backdrop-blur-sm shadow-2xl overflow-hidden group">
              {/* Internal diagonal slash */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gym-red/20 rounded-bl-full pointer-events-none transition-all group-hover:bg-gym-red/30" />
              
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-gym-red flex items-center justify-center text-white font-extrabold text-lg select-none">
                  2X
                </div>
                <h3 className="text-3xl font-extrabold tracking-tight text-white leading-tight">
                  No Wasted Space, All Iron
                </h3>
                <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                  We maximize every continuous foot of floor area with dumbbells up to 130lbs, specialized alignment cages, and premier power cages designed for serious workouts.
                </p>
              </div>

              <div className="border-t border-gym-gray/60 pt-4 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[9px] text-[#B3B3B3] uppercase block">Miami Location</span>
                  <span className="font-condensed text-md font-bold text-white uppercase mt-0.5">Westchester</span>
                </div>
                <div className="p-2 rounded-full bg-gym-gray/40 text-neutral-400">
                  <span className="font-mono text-xs text-gym-red font-bold">EST. 2010</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

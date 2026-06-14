import React from "react";
import { Check, Flame, Star } from "lucide-react";
import { TranslationSchema } from "../types";

interface PricingProps {
  langData: TranslationSchema["plans"];
  onSelectPlan: (planTitle: string) => void;
}

export default function Pricing({ langData, onSelectPlan }: PricingProps) {
  const getIcon = (index: number) => {
    if (index === 2) return <Star className="h-5 w-5 text-white animate-pulse" />;
    return <Flame className="h-5 w-5 text-gym-red" />;
  };

  return (
    <section id="pricing" className="py-24 bg-[#080808] border-t border-gym-gray/30 relative">
      {/* Dynamic background subtle radial flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gym-red/[0.02] blur-[150px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold text-gym-red tracking-widest uppercase">
            // Simple Pricing / Sin Rodeos
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
            {langData.heading}
          </h2>
          <p className="font-sans text-lg text-neutral-400">
            {langData.subheading}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {langData.items.map((item, index) => {
            const isBestValue = index === 2; // 6-Month
            const isStandard = index === 1; // Monthly
            
            return (
              <div
                key={index}
                className={`relative flex flex-col justify-between p-8 rounded-2xl transition-all duration-300 ${
                  isBestValue
                    ? "bg-gym-gray/35 border-l-4 border-gym-red border-y-2 border-r-2 border-gym-red shadow-[0_10px_40px_rgba(229,0,26,0.2)] scale-105 md:scale-[1.03] lg:scale-105 z-10"
                    : "bg-[#18181b]/40 border-l-4 border-l-gym-red border-y border-r border-[#27272a] hover:border-gym-gray-light hover:bg-[#18181b]/70"
                }`}
              >
                {/* Best Value Badge / Ribbon */}
                {isBestValue && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gym-red text-white py-1 px-4.5 rounded-full font-condensed font-black text-xs tracking-wider uppercase flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-white" />
                    <span>{langData.bestValue}</span>
                  </div>
                )}

                {/* Popular Badge */}
                {isStandard && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gym-gray border border-gym-gray-light text-white py-1.5 px-3.5 rounded-full font-condensed font-extrabold text-[10px] tracking-wider uppercase">
                    {langData.popular}
                  </div>
                )}

                {/* Card Title & Cost */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-black text-white tracking-wider uppercase">
                      {item.title}
                    </h3>
                    <div className="p-2 rounded-lg bg-gym-gray/50 border border-gym-gray/60">
                      {getIcon(index)}
                    </div>
                  </div>

                  <p className="font-sans text-neutral-400 text-xs leading-relaxed min-h-[36px] mb-6">
                    {item.details}
                  </p>

                  <div className="flex items-baseline mb-2">
                    <span className="font-condensed text-5xl sm:text-6xl font-black text-white tracking-tighter">
                      {item.price}
                    </span>
                    <span className="font-mono text-xs text-neutral-400 ml-2">
                      / {item.period}
                    </span>
                  </div>

                  {item.save && (
                    <span className="inline-block py-1 px-2.5 rounded bg-gym-red/20 border border-gym-red/35 text-gym-red font-mono text-[10px] font-black uppercase mb-6 tracking-wide animate-pulse">
                      {item.save}
                    </span>
                  )}

                  <hr className="border-gym-gray/40 my-6" />

                  {/* Bullet Points */}
                  <ul className="space-y-4 mb-8">
                    {item.bulletPoints.map((bp, bpIdx) => (
                      <li key={bpIdx} className="flex items-start text-sm">
                        <div className="p-1 rounded bg-gym-red/10 border border-gym-red/20 text-gym-red mt-0.5 mr-3 shrink-0">
                          <Check className="h-3 w-3 stroke-[3px]" />
                        </div>
                        <span className="font-sans text-neutral-300 font-medium">{bp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTAs with interactive hooks */}
                <button
                  onClick={() => onSelectPlan(item.title)}
                  className={`w-full py-4 rounded-xl font-condensed font-black tracking-widest uppercase transition-all duration-300 text-center ${
                    isBestValue
                      ? "bg-gym-red hover:bg-[#c00014] text-white shadow-[0_4px_15px_rgba(229,0,26,0.3)] hover:scale-[1.02]"
                      : "bg-gym-gray/60 border border-gym-gray hover:bg-gym-gray hover:border-gym-red text-white"
                  }`}
                >
                  {item.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Pricing footer guarantee */}
        <div className="text-center mt-12 bg-gym-gray/10 py-4 px-6 border border-gym-gray/30 rounded-xl max-w-lg mx-auto">
          <p className="font-mono text-xs text-neutral-400">
            🔒 <span className="text-gym-red font-bold">No bank drafting traps.</span> {langData.noFees}. Cash, metal, or card accepted at Westchester desk.
          </p>
        </div>

      </div>
    </section>
  );
}

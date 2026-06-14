import React from "react";
import { Wrench, HeartHandshake, Award, ShieldCheck, HeartPulse } from "lucide-react";
import { TranslationSchema } from "../types";

interface WhyChooseUsProps {
  langData: TranslationSchema["why"];
}

const icons = [
  <Wrench className="h-6 w-6 text-gym-red" />,
  <HeartHandshake className="h-6 w-6 text-gym-red" />,
  <Award className="h-6 w-6 text-gym-red" />,
  <ShieldCheck className="h-6 w-6 text-gym-red" />,
  <HeartPulse className="h-6 w-6 text-gym-red" />
];

export default function WhyChooseUs({ langData }: WhyChooseUsProps) {
  return (
    <section id="why" className="py-24 bg-[#0d0d0d] border-t border-gym-gray/30 relative">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gym-red/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold text-gym-red tracking-widest uppercase">
            // Miami Legacy / El Legado de Miami
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
            {langData.heading}
          </h2>
          <p className="font-sans text-lg text-neutral-400 font-normal">
            {langData.subheading}
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {langData.items.map((item, index) => {
            const isWide = index === 3 || index === 4;
            return (
              <div
                key={index}
                className={`group p-8 rounded-xl bg-gym-gray/20 border border-gym-gray/45 hover:border-gym-red/50 transition-all duration-300 flex flex-col justify-between hover:bg-gym-gray/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)] ${
                  isWide ? "lg:col-span-1" : ""
                }`}
                style={{
                  backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.01) 0%, rgba(255,255,255,0) 100%)"
                }}
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-gym-gray/40 border border-gym-gray/70 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gym-red/10 group-hover:border-gym-red/30 transition-all">
                    {icons[index] || icons[0]}
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-neutral-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-gym-gray/30 flex items-center justify-between text-xs font-mono text-neutral-500 uppercase">
                  <span>Pillar {index + 1}</span>
                  <span className="text-gym-red group-hover:translate-x-1 transition-transform">✓</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bilingual Latin Pride Quote Banner */}
        <div className="mt-16 p-8 rounded-xl bg-gradient-to-r from-gym-gray/30 to-gym-red/5 border border-gym-gray/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-gym-red uppercase tracking-wider block">Westchester Pride //</span>
            <p className="font-condensed text-2xl font-black text-white uppercase italic tracking-wide">
              "No corporate chains. Just raw motivation and respect."
            </p>
            <p className="font-sans text-xs text-neutral-500">
              Capturing the raw weightlifting environment since 2010. Welcoming to older adults, blue-collar workers, and absolute beginners.
            </p>
          </div>
          <div className="shrink-0">
            <div className="text-right">
              <span className="block font-condensed text-3xl font-black text-white leading-none">2XS</span>
              <span className="block font-mono text-[9px] text-neutral-400 tracking-widest uppercase">Miami Lifters</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

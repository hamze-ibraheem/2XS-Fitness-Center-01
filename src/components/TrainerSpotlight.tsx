import React from "react";
import { Award, BookOpen, Clock, Heart, Pocket } from "lucide-react";
import { TranslationSchema } from "../types";

interface TrainerSpotlightProps {
  langData: TranslationSchema["trainer"];
  onSelectPlan: (planTitle: string) => void;
}

export default function TrainerSpotlight({ langData, onSelectPlan }: TrainerSpotlightProps) {
  return (
    <section id="trainer" className="py-24 bg-[#0d0d0d] border-t border-gym-gray/30 relative overflow-hidden">
      {/* Decorative vertical lettering background */}
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 text-[180px] font-condensed font-black text-gym-gray/[0.03] uppercase tracking-tighter select-none rotate-90 z-0 leading-none">
        Coach Luis
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold text-gym-red tracking-widest uppercase">
            // Meet the Lead Coach / El Entrenador Principal
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
            {langData.heading}
          </h2>
          <p className="font-sans text-lg text-neutral-400">
            {langData.subheading}
          </p>
        </div>

        {/* Coach Content Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Trainer Image block */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-gym-red to-gym-gray/40 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-300" />
            <div className="relative rounded-2xl overflow-hidden border border-gym-gray/80 bg-gym-dark shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800"
                alt="Trainer Luis Rodriguez"
                className="w-full h-[450px] object-cover object-top grayscale hover:grayscale-0 transition-all duration-500 transform group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-900/60 to-transparent flex flex-col justify-end p-8">
                <span className="font-mono text-xs text-gym-red font-black tracking-widest uppercase mb-1">
                  ESTO ES MIAMI LIFTING //
                </span>
                <h3 className="font-condensed font-black text-4xl text-white tracking-tight uppercase">
                  {langData.trainerName}
                </h3>
                <p className="font-sans text-neutral-300 text-sm font-semibold">
                  {langData.role}
                </p>
              </div>
            </div>
          </div>

          {/* Coach Bio details card */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs text-gym-red font-bold uppercase tracking-wider block">
                The Coach's Mandate // El Mandato del Entrenador
              </span>
              <p className="font-sans text-neutral-200 text-base leading-relaxed">
                {langData.bio}
              </p>
            </div>

            {/* Credential Points bullet grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {langData.points.map((pt, idx) => (
                <div key={idx} className="flex items-start space-x-3 p-3 bg-gym-gray/10 rounded-lg border border-gym-gray/40">
                  <div className="p-1 rounded bg-gym-red/10 text-gym-red mt-0.5">
                    {idx === 0 && <Clock className="h-4 w-4" />}
                    {idx === 1 && <Award className="h-4 w-4" />}
                    {idx === 2 && <Heart className="h-4 w-4" />}
                    {idx === 3 && <BookOpen className="h-4 w-4" />}
                  </div>
                  <span className="font-sans text-neutral-300 text-xs font-semibold leading-relaxed">
                    {pt}
                  </span>
                </div>
              ))}
            </div>

            {/* Specialties blocks */}
            <div className="space-y-4 pt-4 border-t border-gym-gray/40">
              <h4 className="text-xl font-bold text-white tracking-widest uppercase">
                {langData.specialtiesTitle}
              </h4>
              <div className="flex flex-wrap gap-2">
                {langData.specialties.map((spec, idx) => (
                  <span
                    key={idx}
                    className="py-1.5 px-3.5 bg-gym-gray/40 hover:bg-gym-red/10 border border-gym-gray-light rounded-md text-xs font-mono font-bold text-gray-300 hover:text-white hover:border-gym-red/40 transition-colors"
                  >
                    ⚡ {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Action scheduling button */}
            <button
              onClick={() => onSelectPlan("Personal Training (with Luis)")}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-transparent border-2 border-gym-red hover:bg-gym-red text-white font-condensed font-black tracking-widest text-lg uppercase rounded-lg transition-all"
            >
              <span>{langData.cta}</span>
              <span className="font-mono">→</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

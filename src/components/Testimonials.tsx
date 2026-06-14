import React from "react";
import { Star, MessageSquare } from "lucide-react";
import { TranslationSchema, reviewsData } from "../types";

interface TestimonialsProps {
  langData: TranslationSchema["reviewsSection"];
  currentLang: string;
}

export default function Testimonials({ langData, currentLang }: TestimonialsProps) {
  return (
    <section id="reviews" className="py-24 bg-[#0d0d0d] border-t border-gym-gray/30 relative">
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at bottom right, #e5001a 0%, transparent 60%)`
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold text-gym-red tracking-widest uppercase flex items-center justify-center">
            <MessageSquare className="h-4 w-4 mr-2" />
            // Real Athletes. Real Feedback.
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
            {langData.heading}
          </h2>
          <p className="font-sans text-lg text-neutral-400">
            {langData.subheading}
          </p>
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {reviewsData.map((review, idx) => {
            const subtitle = currentLang === "en" ? review.duration : review.relation;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-gym-gray/10 hover:bg-gym-gray/25 border border-gym-gray/50 hover:border-gym-red/40 transitioning duration-300 flex flex-col justify-between shadow-lg"
              >
                <div>
                  {/* Rating Stars row */}
                  <div className="flex items-center space-x-1 mb-5">
                    {[...Array(5)].map((_, starIdx) => (
                      <Star key={starIdx} className="h-4 w-4 fill-gym-red text-gym-red" />
                    ))}
                  </div>

                  {/* Quote Body */}
                  <blockquote className="font-sans text-md font-semibold text-neutral-200 italic leading-relaxed mb-6">
                    "{review.text}"
                  </blockquote>
                </div>

                {/* Author Information footer inside card */}
                <div className="border-t border-gym-gray/30 pt-4 flex items-center justify-between">
                  <div>
                    <span className="block font-condensed text-xl font-bold text-white tracking-wide uppercase">
                      {review.name}
                    </span>
                    <span className="block font-mono text-[10px] text-neutral-500 uppercase tracking-wider mt-0.5">
                      {subtitle}
                    </span>
                  </div>
                  <div className="text-gym-red font-mono font-black text-xs bg-gym-red/5 px-2 py-1 rounded border border-gym-red/10">
                    VERIFIED //
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Meta Stats Row */}
        <div className="mt-16 text-center max-w-xl mx-auto space-y-2 py-6 border-t border-b border-gym-gray/30 bg-gym-gray/5 rounded-xl">
          <p className="font-mono text-sm text-white font-bold">
            🏆 {langData.reputation}
          </p>
          <p className="font-sans text-xs text-neutral-400">
            {langData.count} <span className="text-gym-red font-semibold">{langData.verified}</span>
          </p>
        </div>

      </div>
    </section>
  );
}

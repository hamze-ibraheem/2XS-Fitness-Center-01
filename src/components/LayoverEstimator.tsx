import React, { useState } from "react";
import { Plane, Compass, ShowerHead, Timer, ShieldAlert, CheckCircle } from "lucide-react";
import { TranslationSchema } from "../types";

interface LayoverEstimatorProps {
  langData: TranslationSchema["layover"];
}

export default function LayoverEstimator({ langData }: LayoverEstimatorProps) {
  const [layoverHours, setLayoverHours] = useState<number>(6);
  const [transitTime, setTransitTime] = useState<number>(12);
  const [result, setResult] = useState<{
    freeMinutes: number;
    planType: "quick" | "full" | "close";
    overhead: number;
  } | null>(null);

  const calculateBlueprint = () => {
    // Total hours to minutes
    const totalMinutes = layoverHours * 60;
    
    // Non-training overhead:
    // 2x transit times, plus TSA re-entry & security buffer (120 minutes)
    const overhead = (transitTime * 2) + 120;
    
    const freeMinutes = totalMinutes - overhead;

    let planType: "quick" | "full" | "close" = "close";
    if (freeMinutes >= 60) {
      planType = "full";
    } else if (freeMinutes >= 30) {
      planType = "quick";
    } else {
      planType = "close";
    }

    setResult({
      freeMinutes,
      planType,
      overhead
    });
  };

  const getTipIcon = (index: number) => {
    if (index === 0) return <Compass className="h-5 w-5 text-gym-red" />;
    if (index === 1) return <ShieldAlert className="h-5 w-5 text-gym-red" />;
    return <ShowerHead className="h-5 w-5 text-gym-red" />;
  };

  return (
    <section id="layover" className="py-24 bg-[#080808] border-t border-gym-gray/30 relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.015] pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(ellipse at top left, #e5001a 0%, transparent 80%)`
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold text-gym-red tracking-widest uppercase flex items-center justify-center">
            <Plane className="h-4 w-4 mr-2 animate-bounce text-gym-red stroke-[2.5]" />
            {langData.badge}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
            {langData.heading}
          </h2>
          <p className="font-sans text-lg text-neutral-400">
            {langData.subheading}
          </p>
        </div>

        {/* Informative Layover Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-20">
          
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <p className="font-sans text-neutral-300 text-md leading-relaxed">
              {langData.desc}
            </p>

            {/* High-Contrast Bold Typography Theme Visitor Alert Banner */}
            <div className="bg-white text-black p-5 border-l-4 border-gym-red uppercase tracking-wide font-black">
              <div className="flex justify-between items-center text-sm">
                <span className="font-condensed text-xl font-black">LAYOVER AT MIA?</span>
                <span className="bg-gym-red text-white py-0.5 px-2.5 rounded font-mono text-xs">10-12 MINS AWAY</span>
              </div>
              <p className="text-[11px] font-sans font-medium text-neutral-800 lowercase first-letter:uppercase mt-1.5 normal-case">
                The absolute perfect spot for tourist layovers or crew turnarounds. Grab an affordable Day Pass, use our secure baggage storage, and sweat before your long takeoff. No registration traps.
              </p>
            </div>

            <div className="space-y-4">
              {langData.layoverTips.map((tip, idx) => (
                <div key={idx} className="flex items-start p-4 bg-gym-gray/15 rounded-xl border border-gym-gray/40 shadow-sm">
                  <div className="p-2 bg-gym-gray/50 border border-gym-gray/70 text-gym-red rounded-lg mr-4 shrink-0 mt-0.5">
                    {getTipIcon(idx)}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white tracking-wide uppercase">{tip.title}</h4>
                    <p className="font-sans text-neutral-400 text-xs leading-relaxed mt-1">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Calculator Box */}
          <div className="lg:col-span-6 p-8 rounded-2xl bg-gym-gray/25 border border-gym-gray shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Timer className="h-5 w-5 text-gym-red" />
                <h3 className="text-2xl font-black text-white tracking-wider uppercase">
                  {langData.estimatorHeading}
                </h3>
              </div>

              <div className="space-y-6">
                {/* Flight Layover Hours Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <label className="font-sans font-bold text-neutral-300">{langData.estimatorLabelFlight}</label>
                    <span className="font-mono text-gym-red font-black text-lg bg-gym-red/10 border border-gym-red/20 px-2.5 py-0.5 rounded">
                      {layoverHours} Hrs
                    </span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="16"
                    step="0.5"
                    value={layoverHours}
                    onChange={(e) => {
                      setLayoverHours(parseFloat(e.target.value));
                      setResult(null); // Reset until calculate pressed
                    }}
                    className="w-full h-2 bg-gym-gray rounded-lg appearance-none cursor-pointer accent-gym-red"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                    <span>3 Hours (Tight!)</span>
                    <span>16 Hours (Plenty)</span>
                  </div>
                </div>

                {/* Road Transit Hours Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <label className="font-sans font-bold text-neutral-300">{langData.estimatorLabelTransit}</label>
                    <span className="font-mono text-white font-black text-sm bg-gym-gray/60 px-2.5 py-1 rounded">
                      {transitTime} Mins
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="30"
                    step="1"
                    value={transitTime}
                    onChange={(e) => {
                      setTransitTime(parseInt(e.target.value));
                      setResult(null);
                    }}
                    className="w-full h-2 bg-gym-gray rounded-lg appearance-none cursor-pointer accent-gym-red"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                    <span>10 mins (Optimal)</span>
                    <span>30 mins (Heavy Traffic)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Calculate Button */}
            <div className="mt-8 pt-6 border-t border-gym-gray/60">
              {result ? (
                <div className="p-5 rounded-xl border border-gym-red/35 bg-gym-red/5 space-y-4 animate-fade-in text-left">
                  <h4 className="font-mono text-xs font-bold text-gym-red tracking-wider uppercase">
                    // {langData.estimatorResultHeading}
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-neutral-400 font-sans font-semibold">
                      <span>Total Layover Duration:</span>
                      <span className="text-white font-mono">{layoverHours}h ({layoverHours * 60}m)</span>
                    </div>
                    <div className="flex justify-between text-xs text-neutral-400 font-sans font-semibold">
                      <span>Travel & TSA Overhead:</span>
                      <span className="text-white font-mono">-{result.overhead}m</span>
                    </div>
                    <div className="flex justify-between text-xs font-sans font-bold border-t border-gym-gray/40 pt-2 text-white">
                      <span>Estimated Available Lift Time:</span>
                      <span className="text-gym-red font-mono">{result.freeMinutes > 0 ? `${result.freeMinutes} Mins` : "0 Mins"}</span>
                    </div>
                  </div>

                  {/* Recommendation Box */}
                  <div className="p-4 bg-[#0d0d0d] rounded-lg border border-gym-gray/50 mt-4 space-y-1">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block tracking-wider">
                      {langData.estimatorWorkoutLabel}
                    </span>
                    {result.planType === "full" && (
                      <>
                        <h5 className="font-bold text-white text-md tracking-wider text-gym-red">
                          {langData.workoutFull}
                        </h5>
                        <p className="font-sans text-neutral-400 text-xs leading-relaxed">
                          {langData.workoutFullDesc}
                        </p>
                      </>
                    )}
                    {result.planType === "quick" && (
                      <>
                        <h5 className="font-bold text-white text-md tracking-wider text-amber-500">
                          {langData.workoutQuick}
                        </h5>
                        <p className="font-sans text-neutral-400 text-xs leading-relaxed">
                          {langData.workoutQuickDesc}
                        </p>
                      </>
                    )}
                    {result.planType === "close" && (
                      <>
                        <h5 className="font-bold text-white text-md tracking-wider text-neutral-400">
                          {langData.workoutClose}
                        </h5>
                        <p className="font-sans text-neutral-500 text-xs leading-relaxed">
                          {langData.workoutCloseDesc}
                        </p>
                      </>
                    )}
                  </div>

                  <button
                    onClick={() => setResult(null)}
                    className="w-full text-center text-xs font-mono text-neutral-500 hover:text-white pt-2 uppercase cursor-pointer"
                  >
                    Reset Parameters
                  </button>
                </div>
              ) : (
                <button
                  onClick={calculateBlueprint}
                  className="w-full py-4.5 bg-gym-red hover:bg-[#c00014] text-white font-condensed font-black tracking-widest text-base uppercase rounded-xl transition-all shadow-[0_4px_12px_rgba(229,0,26,0.2)] hover:scale-[1.01]"
                >
                  {langData.estimatorBtn}
                </button>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

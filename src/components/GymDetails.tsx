import React, { useState, useEffect } from "react";
import { MapPin, Phone, Clock, MessageSquare, ShieldAlert, Check, HelpCircle } from "lucide-react";
import { TranslationSchema } from "../types";

interface GymDetailsProps {
  langData: TranslationSchema["visit"];
  faqData: TranslationSchema["faq"];
  policiesData: TranslationSchema["policies"];
  selectedPlan: string;
  setSelectedPlan: (plan: string) => void;
}

export default function GymDetails({
  langData,
  faqData,
  policiesData,
  selectedPlan,
  setSelectedPlan,
}: GymDetailsProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Auto-fill messages if a plan is chosen from parent cards
  useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({
        ...prev,
        message: `I'm locking in my request for: ${selectedPlan}. Ready to train.`,
      }));
    }
  }, [selectedPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    
    setSubmitted(true);
    setTimeout(() => {
      // Auto reset success message after 6 seconds
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
      setSelectedPlan("");
    }, 6000);
  };

  return (
    <section id="visit" className="py-24 bg-[#080808] border-t border-gym-gray/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Policies grid - addressing concerns with pride */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-mono text-xs font-bold text-gym-red tracking-widest uppercase">
              // Floor Rules & Demeanor
            </span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
              {policiesData.heading}
            </h2>
            <p className="font-sans text-lg text-neutral-400">
              {policiesData.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Rule 1: Cozy Dense Layout */}
            <div className="p-6 rounded-xl bg-gym-gray/10 border-l-4 border-l-gym-red border-y border-r border-[#27272a] space-y-3">
              <span className="font-mono text-gym-red font-bold text-xs select-none">// RULE 01</span>
              <h3 className="text-xl font-bold text-white tracking-wider">{policiesData.compactTitle}</h3>
              <p className="font-sans text-neutral-400 text-xs leading-relaxed">{policiesData.compactDesc}</p>
            </div>
            
            {/* Rule 2: Bilingual Staff */}
            <div className="p-6 rounded-xl bg-gym-gray/10 border-l-4 border-l-gym-red border-y border-r border-[#27272a] space-y-3">
              <span className="font-mono text-gym-red font-bold text-xs select-none">// RULE 02</span>
              <h3 className="text-xl font-bold text-white tracking-wider">{policiesData.bilingualTitle}</h3>
              <p className="font-sans text-neutral-400 text-xs leading-relaxed">{policiesData.bilingualDesc}</p>
            </div>
            
            {/* Rule 3: No Bags Safe Floor */}
            <div className="p-6 rounded-xl bg-gym-gray/10 border-l-4 border-l-gym-red border-y border-r border-[#27272a] space-y-3">
              <span className="font-mono text-gym-red font-bold text-xs select-none">// RULE 03</span>
              <h3 className="text-xl font-bold text-white tracking-wider flex items-center">
                <ShieldAlert className="h-4 w-4 text-gym-red mr-1.5 shrink-0" />
                {policiesData.bagsTitle}
              </h3>
              <p className="font-sans text-neutral-400 text-xs leading-relaxed">{policiesData.bagsDesc}</p>
            </div>
          </div>
        </div>

        {/* Contact and Map Split Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Physical Address, Hours, & Map Box */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs text-gym-red font-bold uppercase tracking-wider block">
                // Where to Train
              </span>
              <h2 className="text-4xl font-black text-white tracking-tight uppercase">
                {langData.heading}
              </h2>
            </div>

            {/* Visit card specs */}
            <div className="p-6 rounded-xl bg-gym-gray/15 border border-gym-gray/50 space-y-6">
              
              {/* Loc info */}
              <div className="flex items-start">
                <div className="p-2.5 bg-gym-gray/60 border border-gym-gray/70 text-gym-red rounded-lg mr-4 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-mono text-xs text-neutral-400 uppercase tracking-widest leading-none mb-1.5">
                    {langData.addressTitle}
                  </h4>
                  <p className="font-sans text-base text-white font-semibold">
                    7140 SW 40th St, Miami, FL 33155
                  </p>
                  <span className="text-xs text-neutral-500 font-mono">Westchester District (Near MIA Air Cargo)</span>
                </div>
              </div>

              {/* Hours info */}
              <div className="flex items-start">
                <div className="p-2.5 bg-gym-gray/60 border border-gym-gray/70 text-gym-red rounded-lg mr-4 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-mono text-xs text-neutral-400 uppercase tracking-widest leading-none mb-2">
                    {langData.hoursTitle}
                  </h4>
                  <ul className="space-y-1 font-sans text-xs font-semibold text-neutral-300">
                    <li className="flex justify-between w-64"><span>{langData.hoursWeekdays}</span></li>
                    <li className="flex justify-between w-64"><span>{langData.hoursSaturday}</span></li>
                    <li className="flex justify-between w-64"><span>{langData.hoursSunday}</span></li>
                  </ul>
                </div>
              </div>

              {/* Phone info */}
              <div className="flex items-start">
                <div className="p-2.5 bg-gym-gray/60 border border-gym-gray/70 text-gym-red rounded-lg mr-4 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-mono text-xs text-neutral-400 uppercase tracking-widest leading-none mb-1.5">
                    {langData.phoneTitle}
                  </h4>
                  <p className="font-sans text-base text-white font-semibold">
                    +1 (305) 555-0297
                  </p>
                  <span className="text-[10px] text-neutral-500 font-mono">Ask for Luis or reception operator</span>
                </div>
              </div>

            </div>

            {/* Google Map Mock Embed utilizing high-contrast styling */}
            <div className="rounded-xl overflow-hidden border border-gym-gray/60 h-64 relative bg-[#0F0F0F] group shadow-inner">
              <iframe
                title="2XS Fitness Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14374.004414603912!2d-80.31502444535384!3d25.753896599999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9be70de047b7b%3A0xe7261973ff669a7c!2sSW%2040th%20St%2C%20Florida!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                className="w-full h-full border-0 grayscale invert opacity-80 group-hover:opacity-100 transition-opacity"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-3 left-3 bg-gym-dark/90 border border-gym-gray py-1 px-3 rounded text-[10px] font-mono font-bold text-gray-300">
                Miami Westchester Sector
              </div>
            </div>
          </div>

          {/* Action booking Request Form */}
          <div className="lg:col-span-6 p-8 bg-gym-gray/25 border border-gym-gray rounded-2xl shadow-2xl relative">
            <div className="flex items-center space-x-2.5 mb-6">
              <MessageSquare className="h-5 w-5 text-gym-red" />
              <h3 className="text-2xl font-black text-white tracking-wider uppercase">
                {langData.formHeading}
              </h3>
            </div>

            {submitted ? (
              <div className="p-8 rounded-xl border border-gym-red/30 bg-gym-red/5 text-center space-y-4 animate-fade-in py-16">
                <div className="w-16 h-16 bg-gym-red rounded-full flex items-center justify-center text-white mx-auto shadow-lg">
                  <Check className="h-8 w-8 stroke-[3.5px]" />
                </div>
                <h4 className="font-condensed text-2xl font-black text-white uppercase tracking-wider">
                  Access Code Reserved
                </h4>
                <p className="font-sans text-neutral-300 text-sm max-w-xs mx-auto leading-relaxed">
                  {langData.formSuccess}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Plan Selection Highlight inside form dropdown */}
                <div>
                  <label className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                    {langData.formPassType}
                  </label>
                  <select
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                    className="w-full p-3.5 bg-[#0d0d0d] border border-gym-gray/80 rounded-xl text-xs font-semibold text-white focus:outline-none focus:border-gym-red transition-all cursor-pointer"
                  >
                    <option value="">-- Choose Plan / Selecciona --</option>
                    <option value="Layover & Day Pass ($15)">Layover & Day Pass ($15)</option>
                    <option value="Monthly Membership ($45)">Monthly Membership ($45)</option>
                    <option value="6-Month Premium ($210)">6-Month Premium ($210) [Best Value]</option>
                    <option value="Personal Training (with Luis)">Personal Training Block (With Luis)</option>
                  </select>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                    {langData.formName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Rolando Hernandez"
                    className="w-full p-3.5 bg-[#0d0d0d] border border-gym-gray/80 rounded-xl text-xs font-semibold text-white placeholder-zinc-700 focus:outline-none focus:border-gym-red transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                    {langData.formEmail} *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="rolando@gmail.com"
                    className="w-full p-3.5 bg-[#0d0d0d] border border-gym-gray/80 rounded-xl text-xs font-semibold text-white placeholder-zinc-700 focus:outline-none focus:border-gym-red transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                    {langData.formMessage}
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Escribele a Luis o pregunta..."
                    className="w-full p-3.5 bg-[#0d0d0d] border border-gym-gray/80 rounded-xl text-xs font-semibold text-white placeholder-zinc-700 focus:outline-none focus:border-gym-red transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gym-red hover:bg-[#c00014] text-white font-condensed font-black tracking-widest text-sm uppercase rounded-xl transition-all shadow-[0_4px_12px_rgba(229,0,26,0.3)] hover:scale-[1.01]"
                >
                  {langData.formBtn}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Dynamic FAQ element block as part of the Visit/Find setup */}
        <div className="mt-28 border-t border-gym-gray/30 pt-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-black text-white tracking-wide uppercase flex items-center justify-center">
              <HelpCircle className="h-6 w-6 text-gym-red mr-2" />
              {faqData.heading}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Q1 */}
            <div className="space-y-2 p-5 bg-gym-gray/10 rounded-xl border border-gym-gray/40">
              <h4 className="text-lg font-bold text-white tracking-normal lowercase first-letter:uppercase">
                ❓ {faqData.q1}
              </h4>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                {faqData.a1}
              </p>
            </div>
            {/* Q2 */}
            <div className="space-y-2 p-5 bg-gym-gray/10 rounded-xl border border-gym-gray/40">
              <h4 className="text-lg font-bold text-white tracking-normal lowercase first-letter:uppercase">
                ❓ {faqData.q2}
              </h4>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                {faqData.a2}
              </p>
            </div>
            {/* Q3 */}
            <div className="space-y-2 p-5 bg-gym-gray/10 rounded-xl border border-gym-gray/40">
              <h4 className="text-lg font-bold text-white tracking-normal lowercase first-letter:uppercase">
                ❓ {faqData.q3}
              </h4>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                {faqData.a3}
              </p>
            </div>
            {/* Q4 */}
            <div className="space-y-2 p-5 bg-gym-gray/10 rounded-xl border border-gym-gray/40">
              <h4 className="text-lg font-bold text-white tracking-normal lowercase first-letter:uppercase">
                ❓ {faqData.q4}
              </h4>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                {faqData.a4}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

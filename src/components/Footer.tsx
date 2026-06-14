import React from "react";
import { Dumbbell } from "lucide-react";
import { TranslationSchema } from "../types";

interface FooterProps {
  langData: TranslationSchema["footer"];
}

export default function Footer({ langData }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gym-dark border-t border-gym-gray/60 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo brand */}
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-gym-red rounded text-white flex items-center justify-center">
              <Dumbbell className="h-5 w-5 stroke-[2.5px]" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-condensed font-black text-xl tracking-tight text-white leading-none">
                2XS <span className="text-gym-red">FITNESS</span>
              </span>
              <span className="font-mono text-[8px] tracking-widest text-neutral-500 uppercase leading-none mt-0.5">
                Real Iron Since 2010
              </span>
            </div>
          </div>

          {/* Slogan */}
          <div className="text-center md:text-left space-y-1">
            <p className="font-condensed text-md font-bold text-gray-200 tracking-wide uppercase leading-tight">
              {langData.tagline}
            </p>
            <p className="font-sans text-[11px] text-neutral-500 font-semibold leading-none">
              {langData.bilingualNod}
            </p>
          </div>

          {/* Copyright specs */}
          <div className="text-center md:text-right">
            <p className="font-mono text-[10px] text-neutral-500 leading-none">
              © {year} {langData.rights}
            </p>
            <p className="font-sans text-[9px] text-[#424242] font-normal leading-none mt-1.5">
              Designed with Pride for Westchester Miami Lifters
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}

import React, { useState } from "react";
import { Dumbbell, Languages, Menu, X } from "lucide-react";
import { Language, NavData } from "../types";

interface HeaderProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
  langData: NavData;
}

export default function Header({ currentLang, setLang, langData }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLang(currentLang === "en" ? "es" : "en");
  };

  const navItems = [
    { label: langData.why, href: "#why" },
    { label: langData.pricing, href: "#pricing" },
    { label: langData.trainer, href: "#trainer" },
    { label: langData.layover, href: "#layover" },
    { label: langData.reviews, href: "#reviews" },
    { label: langData.location, href: "#visit" },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0d0d0eb2] backdrop-blur-md border-b border-gym-gray/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <div className="p-2.5 bg-gym-red rounded-lg text-white font-black flex items-center justify-center transform group-hover:scale-105 transition-transform">
              <Dumbbell className="h-6 w-6 stroke-[3px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-condensed font-black text-2xl tracking-tighter text-white leading-none">
                2XS <span className="text-gym-red">FITNESS</span>
              </span>
              <span className="font-mono text-[9px] tracking-widest text-[#B3B3B3] uppercase leading-none">
                Westchester • Miami
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-condensed text-md font-bold text-gray-300 hover:text-gym-red tracking-wider uppercase transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Lang Toggle + Call Action */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="group flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-gym-gray bg-transparent text-xs font-mono font-semibold text-gray-300 hover:border-gym-red hover:text-white transition-all cursor-pointer"
              title="Change Language"
            >
              <Languages className="h-3.5 w-3.5 text-gym-red group-hover:rotate-12 transition-transform" />
              <span>{currentLang === "en" ? "ESP" : "ENG"}</span>
            </button>
            <a
              href="#pricing"
              className="px-4.5 py-2 rounded-lg bg-gym-red hover:bg-[#c00014] text-white font-condensed font-extrabold tracking-wider text-sm uppercase transition-colors"
            >
              Day Pass
            </a>
          </div>

          {/* Mobile Right Controls: Lang Toggle + Burger */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border border-gym-gray text-xs font-mono font-semibold text-gray-300 hover:text-white active:border-gym-red"
            >
              <Languages className="h-3.5 w-3.5 text-gym-red" />
              <span>{currentLang === "en" ? "ESP" : "ENG"}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-gym-gray text-gray-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gym-dark/95 border-b border-gym-gray animate-fade-in">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="block px-3 py-3 rounded-lg text-lg font-condensed font-extrabold text-gray-200 hover:bg-gym-gray hover:text-gym-red tracking-wider uppercase transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 border-t border-gym-gray flex flex-col space-y-3 px-3">
              <a
                href="#pricing"
                onClick={handleNavClick}
                className="w-full text-center py-3.5 bg-gym-red hover:bg-[#c00014] text-white font-condensed font-extrabold tracking-wider text-md uppercase rounded-lg transition-colors"
              >
                Day Pass
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

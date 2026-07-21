import React, { useState } from 'react';
import { ViewType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGES } from '../translations';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  userEmail?: string;
}

export default function Header({ activeView, onViewChange }: HeaderProps) {
  const { isSignedIn, userProfile, signIn, signOut } = useAuth();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { label: t('nav_why_work'), view: 'why-work' as ViewType },
    { label: t('nav_search_jobs'), view: 'jobs' as ViewType },
    { label: t('nav_submit_interest'), view: 'submit-interest' as ViewType },
    { label: t('nav_recruiting'), view: 'recruiting' as ViewType },
    { label: t('nav_eeo'), view: 'eeo' as ViewType },
  ];

  return (
    <header className="bg-visa-blue sticky top-0 z-50 transition-all duration-300 shadow-md flex flex-col" id="app-header">
      {/* Heuristics & Original Source Reference Banner */}
      <div className="bg-[#0a1740] border-b-2 border-visa-gold border-l-4 border-l-visa-gold text-[11px] md:text-xs py-2.5 px-6 md:px-10 text-white/95 shadow-inner" id="heuristics-banner">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-1.5">
          {/* Row 1: Original Website */}
          <div className="flex items-center gap-1.5 flex-row">
            <span className="font-bold text-visa-gold">Original Website:</span>
            <a 
              href="https://visa.wd5.myworkdayjobs.com/Visa" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white hover:text-visa-gold font-extrabold underline inline-flex items-center gap-0.5 transition-colors whitespace-nowrap"
            >
              Visa Careers
              <span className="material-symbols-outlined text-[9px] leading-none select-none">open_in_new</span>
            </a>
          </div>
          {/* Row 2: Nielsen’s Heuristics Improved */}
          <div className="leading-relaxed text-white/80 flex flex-wrap items-center gap-1">
            <span className="font-bold text-visa-gold">Nielsen’s Heuristics Improved:</span>
            <span>Recognition rather than recall, Flexibility and Efficiency of use, and Aesthetics and Minimalist Design</span>
          </div>
        </div>
      </div>

      {/* Top Bar: Brand & User Profile */}
      <div className="w-full px-6 md:px-10 h-16 max-w-[1280px] mx-auto flex justify-between items-center">
        {/* Brand Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onViewChange('jobs')}
        >
          <span className="font-sans text-2xl text-white font-extrabold tracking-tighter select-none flex items-center gap-1">
            VISA <span className="text-visa-gold font-light tracking-wide text-base ml-1">Careers</span>
          </span>
        </div>

        {/* User Actions / Sign In */}
        <div className="flex items-center gap-4">
          {/* Language Selection Custom Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="bg-white/10 text-white border border-white/20 px-2.5 py-1.5 rounded text-xs font-semibold cursor-pointer flex items-center gap-1.5 hover:bg-white/20 transition-all select-none"
              id="lang-selector-btn"
              type="button"
            >
              <span className="text-sm">{LANGUAGES.find(l => l.code === language)?.flag}</span>
              <span className="hidden md:inline text-[11px] font-bold tracking-wide">
                {LANGUAGES.find(l => l.code === language)?.name}
              </span>
              <span className="material-symbols-outlined text-[14px]">expand_more</span>
            </button>
            {isLangOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsLangOpen(false)}></div>
                <div className="absolute right-0 mt-1.5 w-40 bg-white border border-border-subtle rounded shadow-lg z-50 p-1 flex flex-col gap-0.5 animate-fade-in">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`flex items-center gap-2 px-3 py-2 text-xs text-left rounded cursor-pointer transition-colors ${
                        language === lang.code
                          ? 'bg-visa-blue/10 text-visa-blue font-extrabold'
                          : 'text-text-secondary hover:bg-surface-neutral hover:text-visa-blue'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {isSignedIn ? (
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full border border-white/20">
              <button 
                onClick={() => onViewChange('profile')}
                className="flex items-center gap-1.5 hover:text-visa-gold text-white transition-colors"
                title="Go to profile"
              >
                <span className="material-symbols-outlined text-visa-gold text-base">account_circle</span>
                <span className="text-[11px] font-medium max-w-[110px] truncate hidden sm:inline">
                  {userProfile.name || userProfile.email}
                </span>
              </button>
              <span className="text-white/30 hidden sm:inline">|</span>
              <button 
                onClick={signOut}
                className="text-[10px] text-white/70 hover:text-visa-gold font-semibold underline transition-colors"
                id="sign-out-btn"
              >
                {t('sign_out')}
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                signIn('tester1@test.com', 'test1');
                onViewChange('profile');
              }}
              className="bg-visa-gold text-visa-blue px-3 py-1.5 rounded font-bold text-[11px] hover:bg-yellow-400 transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
              id="sign-in-btn"
            >
              <span className="material-symbols-outlined text-xs">login</span>
              {t('sign_in')}
            </button>
          )}
        </div>
      </div>

      {/* Persistent Tabs Row */}
      <div className="w-full border-t border-white/10 bg-visa-blue-dark/50 backdrop-blur-xs">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10 overflow-x-auto scrollbar-none">
          <nav className="flex gap-1 md:gap-4 h-12 items-center whitespace-nowrap justify-start lg:justify-center">
            {navItems.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => onViewChange(item.view)}
                  className={`font-sans text-xs md:text-sm font-semibold h-full px-3 md:px-4 border-b-4 transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    isActive
                      ? 'text-white border-visa-gold font-extrabold bg-white/5'
                      : 'text-white/75 border-transparent hover:text-white hover:border-white/30'
                  }`}
                  id={`nav-item-${item.view}`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

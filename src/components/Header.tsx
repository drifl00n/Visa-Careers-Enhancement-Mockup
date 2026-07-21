import React, { useState } from 'react';
import { ViewType } from '../types';

interface HeaderProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  userEmail?: string;
}

export default function Header({ activeView, onViewChange, userEmail }: HeaderProps) {
  const [isSignedIn, setIsSignedIn] = useState(true); // Default to true using the user email from metadata, or let them toggle

  const navItems = [
    { label: 'Why Work at Visa', view: 'why-work' as ViewType },
    { label: 'Search for Jobs', view: 'jobs' as ViewType },
    { label: 'Submit Interest', view: 'submit-interest' as ViewType },
    { label: 'Recruiting Process', view: 'recruiting' as ViewType },
    { label: 'EEO', view: 'eeo' as ViewType },
  ];

  return (
    <header className="bg-visa-blue sticky top-0 z-50 transition-all duration-300 shadow-md flex flex-col" id="app-header">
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
          {isSignedIn && userEmail ? (
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full border border-white/20">
              <span className="material-symbols-outlined text-visa-gold text-base">account_circle</span>
              <span className="text-[11px] text-white font-medium max-w-[110px] truncate hidden sm:inline">
                {userEmail}
              </span>
              <button 
                onClick={() => setIsSignedIn(false)}
                className="text-[10px] text-white/70 hover:text-visa-gold font-semibold underline transition-colors"
                id="sign-out-btn"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsSignedIn(true)}
              className="bg-visa-gold text-visa-blue px-3 py-1 rounded font-bold text-[11px] hover:bg-yellow-400 transition-all active:scale-95 flex items-center gap-1"
              id="sign-in-btn"
            >
              <span className="material-symbols-outlined text-xs">login</span>
              Sign In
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

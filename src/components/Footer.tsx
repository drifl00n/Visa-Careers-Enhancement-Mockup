import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-neutral border-t border-border-subtle py-10" id="app-footer">
      <div className="w-full px-6 md:px-10 max-w-[1280px] mx-auto flex flex-col items-center gap-6">
        {/* Visa Brand */}
        <span className="font-sans text-2xl text-visa-blue font-black tracking-tight flex items-center gap-1">
          VISA <span className="text-text-secondary font-light text-base">Careers</span>
        </span>

        {/* Footer Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-center">
          <a href="#" className="text-xs text-text-secondary hover:text-visa-blue underline transition-colors">
            Visa Candidate Privacy Notice
          </a>
          <a href="#" className="text-xs text-text-secondary hover:text-visa-blue underline transition-colors">
            Terms of Service
          </a>
          <a href="#" className="text-xs text-text-secondary hover:text-visa-blue underline transition-colors">
            Cookie Policy
          </a>
          <a href="#" className="text-xs text-text-secondary hover:text-visa-blue underline transition-colors">
            Accessibility
          </a>
        </div>

        {/* Icons Row */}
        <div className="flex gap-4 my-2">
          <a 
            href="#" 
            className="w-10 h-10 rounded-full border border-border-subtle flex items-center justify-center text-text-secondary hover:bg-visa-blue hover:text-white hover:border-visa-blue transition-all"
            aria-label="Share"
          >
            <span className="material-symbols-outlined text-[20px]">share</span>
          </a>
          <a 
            href="#" 
            className="w-10 h-10 rounded-full border border-border-subtle flex items-center justify-center text-text-secondary hover:bg-visa-blue hover:text-white hover:border-visa-blue transition-all"
            aria-label="Groups"
          >
            <span className="material-symbols-outlined text-[20px]">groups</span>
          </a>
          <a 
            href="#" 
            className="w-10 h-10 rounded-full border border-border-subtle flex items-center justify-center text-text-secondary hover:bg-visa-blue hover:text-white hover:border-visa-blue transition-all"
            aria-label="Global Presence"
          >
            <span className="material-symbols-outlined text-[20px]">public</span>
          </a>
        </div>

        {/* Copyright notice */}
        <p className="text-xs text-text-secondary text-center">
          © {currentYear} Visa. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import React from 'react';
import { ViewType } from '../types';

interface WhyWorkViewProps {
  onViewChange: (view: ViewType) => void;
}

export default function WhyWorkView({ onViewChange }: WhyWorkViewProps) {
  return (
    <div className="animate-fade-in" id="why-work-view-root">
      {/* Hero Section */}
      <section className="relative w-full h-[450px] overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-[0.7]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEJxAO0zP22fLP9AOb57WrHktmh_zQN3S4vlpCNX9-rdntPqhBhUCSBjun-CTs-FdvXV2XQUJ61LX4SI7tQBD6YTBITlKBl45_vxPsMbXKxZTmfoTd6vC9lPvws_RxdAIc-52h9hVVl9JWV2H80WgAPsVISO-4akTtEF4-eEHT2MI5gdhJI22FDTzY2kZovdK582gK1eq3bgWi-W8vIbOdaS4ImVjKhE7eRuiYBVKkZjBSHjQ4OaC6rQ"
            alt="A diverse group of professional employees collaborating in a bright, glass-walled office"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 w-full">
          <div className="max-w-lg bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-lg border border-white/20 shadow-lg">
            <h1 className="font-sans text-3xl md:text-4xl text-white font-extrabold mb-4 leading-tight">
              Everywhere You Want to Be.
            </h1>
            <p className="text-sm md:text-base text-white/95 mb-6 leading-relaxed font-medium">
              Join the world's leader in digital payments and help us build a more inclusive economy for everyone, everywhere.
            </p>
            <button
              onClick={() => onViewChange('jobs')}
              className="bg-visa-gold text-visa-blue font-bold text-xs px-6 py-3 rounded hover:bg-yellow-400 transition-all flex items-center gap-2 group w-fit cursor-pointer shadow-md"
              id="hero-explore-btn"
            >
              Explore Opportunities
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 bg-surface-neutral border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-2xl md:text-3xl text-visa-blue font-bold mb-4">
                Empowering Global Commerce
              </h2>
              <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                At Visa, our mission is to connect the world through the most innovative, convenient, reliable and secure payments network—enabling individuals, businesses and economies to thrive. We create a dynamic workspace built on financial inclusion, reliability, and security guidelines.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-border-subtle rounded">
                  <h3 className="font-headline text-xl md:text-2xl text-visa-blue font-extrabold">200+</h3>
                  <p className="text-xs text-text-secondary font-semibold">Countries & Territories Served</p>
                </div>
                <div className="p-4 bg-white border border-border-subtle rounded">
                  <h3 className="font-headline text-xl md:text-2xl text-visa-blue font-extrabold">160+</h3>
                  <p className="text-xs text-text-secondary font-semibold">Currencies Handled</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-lg overflow-hidden shadow-md border border-border-subtle max-w-md mx-auto">
                <img
                  className="w-full aspect-video object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNXGgIHUu_TO05mYqh0FcpNO0PpFQc4atxUqzmLmSXgeZyBqbqnFJ6PZtmZFXQ45BYN28Yrp-GUUWh8keT-4mNPvU_1eWIqaguE9tRLz_S1fr42_NlpPmsWcVpEvji_heSPa5S1FFQ0wJ9OEvgTB29JK9olHtfJ3yOf08X5txTw9HgM36ZZsNKdMMbmmOz-3H27Ig2SIG9r1Y-PnjNNF6cFXGR8ewp3Uj2IZ43q9fk7FzjhmCjEYP1vw"
                  alt="Global network visualization map"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Wellbeing */}
      <section className="py-16 bg-white border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="text-center mb-10">
            <h2 className="font-headline text-2xl md:text-3xl text-visa-blue font-bold mb-2">
              Benefits That Move You
            </h2>
            <p className="text-sm text-text-secondary max-w-xl mx-auto">
              Healthy, happy, and supported teams. We design competitive global packages that safeguard wellness and inspire.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-[#dfe0ff] p-6 rounded bento-item">
              <span className="material-symbols-outlined text-visa-blue mb-3 text-3xl font-light">
                health_and_safety
              </span>
              <h3 className="font-sans text-sm font-bold text-visa-blue mb-1">Wellbeing</h3>
              <p className="text-xs text-[#374087] leading-relaxed font-medium">
                Comprehensive health, mental assistance, and physical coaching structures available globally.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-surface-neutral p-6 rounded bento-item border border-border-subtle">
              <span className="material-symbols-outlined text-visa-blue mb-3 text-3xl font-light">
                account_balance_wallet
              </span>
              <h3 className="font-sans text-sm font-bold text-visa-blue mb-1">Financial</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Competitive salary scales, employee stock purchasing programs, and personalized wealth tracking guides.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-visa-gold/10 p-6 rounded bento-item border border-visa-gold/20">
              <span className="material-symbols-outlined text-visa-blue mb-3 text-3xl font-light">
                beach_access
              </span>
              <h3 className="font-sans text-sm font-bold text-visa-blue mb-1">Recharge</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Generous paid time off, global holiday cycles, sabbaticals, and hybrid flexibility protocols.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-visa-blue text-white p-6 rounded bento-item">
              <span className="material-symbols-outlined text-visa-gold mb-3 text-3xl font-light">
                diversity_3
              </span>
              <h3 className="font-sans text-sm font-bold mb-1">Culture</h3>
              <p className="text-xs text-white/80 leading-relaxed">
                Empowering Employee Resource Groups (ERGs) advocating for cross-border cooperation and true diversity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Growth */}
      <section className="py-16 bg-[#fbf8ff]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col gap-10">
            {/* Narrative text (top) */}
            <div className="max-w-4xl mx-auto text-center md:text-left">
              <h2 className="font-headline text-2xl md:text-3xl text-visa-blue font-bold mb-4">
                Fueling Your Career Journey
              </h2>
              <p className="text-sm text-text-secondary mb-8 leading-relaxed max-w-2xl">
                Career development at Visa is designed to help you reach your full potential. We provide access to high-fidelity global learning academies, mentorship circles, and inter-departmental mobility paths.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-3xl">
                <div className="flex gap-3 items-start bg-white p-4 rounded-lg border border-border-subtle shadow-2xs">
                  <span className="material-symbols-outlined text-visa-gold text-xl shrink-0">check_circle</span>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-visa-blue">Tuition Reimbursement</h4>
                    <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">Financing support for technical courses and global business degrees.</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start bg-white p-4 rounded-lg border border-border-subtle shadow-2xs">
                  <span className="material-symbols-outlined text-visa-gold text-xl shrink-0">check_circle</span>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-visa-blue">Global Mobility</h4>
                    <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">Access international office transfer corridors to work in 200+ territories.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Career Journey Buttons in a Single Horizontal Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto w-full">
              <div className="bg-white border border-border-subtle hover:border-visa-blue hover:shadow-xs px-4 py-3 rounded-lg flex items-center justify-center gap-3 transition-all cursor-pointer group" id="career-btn-university">
                <span className="material-symbols-outlined text-visa-blue text-lg transition-transform group-hover:scale-110">school</span>
                <span className="font-sans text-xs font-bold text-visa-blue">Visa University</span>
              </div>
              <div className="bg-white border border-border-subtle hover:border-visa-blue hover:shadow-xs px-4 py-3 rounded-lg flex items-center justify-center gap-3 transition-all cursor-pointer group" id="career-btn-mentorship">
                <span className="material-symbols-outlined text-visa-blue text-lg transition-transform group-hover:scale-110">groups</span>
                <span className="font-sans text-xs font-bold text-visa-blue">Mentorship</span>
              </div>
              <div className="bg-white border border-border-subtle hover:border-visa-blue hover:shadow-xs px-4 py-3 rounded-lg flex items-center justify-center gap-3 transition-all cursor-pointer group" id="career-btn-rotationals">
                <span className="material-symbols-outlined text-visa-blue text-lg transition-transform group-hover:scale-110">rocket_launch</span>
                <span className="font-sans text-xs font-bold text-visa-blue">Rotationals</span>
              </div>
              <div className="bg-white border border-border-subtle hover:border-visa-blue hover:shadow-xs px-4 py-3 rounded-lg flex items-center justify-center gap-3 transition-all cursor-pointer group" id="career-btn-certifications">
                <span className="material-symbols-outlined text-visa-blue text-lg transition-transform group-hover:scale-110">workspace_premium</span>
                <span className="font-sans text-xs font-bold text-visa-blue">Certifications</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-16 bg-white border-t border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="bg-visa-blue rounded-xl p-8 md:p-12 flex flex-col items-center text-center relative overflow-hidden shadow-md">
            <div className="relative z-10 max-w-2xl">
              <h2 className="font-headline text-2xl md:text-3xl text-white font-bold mb-4">
                Ready to Change the Way the World Pays?
              </h2>
              <p className="text-sm text-white/80 mb-6">
                Explore open positions across engineering, product, marketing, finance, and design.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => onViewChange('jobs')}
                  className="bg-visa-gold text-visa-blue font-bold text-xs px-6 py-3 rounded hover:bg-yellow-400 transition-all cursor-pointer"
                  id="cta-search-btn"
                >
                  Search All Jobs
                </button>
                <button
                  onClick={() => onViewChange('submit-interest')}
                  className="border border-white text-white font-bold text-xs px-6 py-3 rounded hover:bg-white/10 transition-all cursor-pointer"
                  id="cta-join-community-btn"
                >
                  Join Talent Community
                </button>
              </div>
            </div>
            <div className="absolute -left-12 -bottom-12 opacity-5">
              <span className="material-symbols-outlined text-[150px]">payments</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

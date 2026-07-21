import React, { useState } from 'react';

interface RoadmapStep {
  id: number;
  icon: string;
  title: string;
  tagline: string;
  duration: string;
  details: string[];
}

export default function RecruitingView() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps: RoadmapStep[] = [
    {
      id: 1,
      icon: 'contact_page',
      title: '1. Application Submission',
      tagline: 'Submit your resume and share your professional journey with us.',
      duration: 'Timeline: 1 - 3 Days',
      details: [
        'Apply for specific vacancies via our Jobs Portal, or join the Talent Community.',
        'Our algorithms and recruitment experts review credentials against requirements.',
        'You will receive an automated validation message confirming receipt.'
      ]
    },
    {
      id: 2,
      icon: 'chat_bubble',
      title: '2. Initial Screen',
      tagline: 'A brief conversation with our recruiters to align goals and parameters.',
      duration: 'Timeline: 30 Minutes',
      details: [
        'Explore your technical background, alignment with core values, and expectations.',
        'Recruiter shares insights about team structure and technical scope.',
        'Discuss administrative variables such as location and work authorization.'
      ]
    },
    {
      id: 3,
      icon: 'architecture',
      title: '3. Technical Evaluation',
      tagline: 'Demonstrate your skills through tailored design, coding, or strategy sessions.',
      duration: 'Timeline: 1 - 2 Hours',
      details: [
        'Engineers complete secure codility exercises or live pair-programming sessions.',
        'Product & design candidates present case studies or review design tokens.',
        'Business roles address localized financial or operations scenarios.'
      ]
    },
    {
      id: 4,
      icon: 'groups',
      title: '4. Panel Interviews',
      tagline: 'Meet your future peers, leaders, and cross-functional collaborators.',
      duration: 'Timeline: 2 - 3 Hours',
      details: [
        'Deeper dive into architecture, problem-solving, and cross-border cooperation.',
        'Behavioral scenarios evaluating collaboration, resilience, and curiosity.',
        'Opportunity for candidates to ask deep questions and interview Visa.'
      ]
    },
    {
      id: 5,
      icon: 'handshake',
      title: '5. Offer & Onboarding',
      tagline: 'We welcome you to Visa with supportive preparation and resources.',
      duration: 'Timeline: 1 - 2 Weeks',
      details: [
        'Formal contract delivery with detailed compensation and wellbeing benefits.',
        'Background validation processes conducted with confidentiality.',
        'Onboarding kick-off, including enrollment in Visa University and regional mentors.'
      ]
    }
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-10 animate-fade-in" id="recruiting-view-root">
      {/* Page Header */}
      <div className="border-b border-border-subtle pb-6 mb-8 text-center md:text-left">
        <h1 className="font-headline text-3xl text-visa-blue font-extrabold mb-2">Our Hiring Journey</h1>
        <p className="text-sm text-text-secondary max-w-xl">
          We want you to succeed. Here is a transparent, interactive guide to our recruitment roadmap and interview steps.
        </p>
      </div>

      <div className="space-y-10">
        {/* Step-by-Step Interactive Roadmap: Horizontal Layout */}
        <div className="space-y-6">
          <h2 className="font-headline text-lg text-visa-blue font-bold mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-visa-blue">route</span>
            Roadmap Stages
          </h2>

          {/* Horizontal Steps Bar */}
          <div className="relative flex flex-col md:flex-row items-stretch justify-between gap-4 md:gap-3 bg-surface-neutral p-4 rounded-xl border border-border-subtle">
            {/* Horizontal Line behind icons (visible on md screens) */}
            <div className="absolute top-[40%] left-[8%] right-[8%] h-0.5 bg-border-subtle/70 -translate-y-1/2 hidden md:block z-0"></div>

            {steps.map((step) => {
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`relative z-10 flex flex-1 flex-col items-center text-center p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-white border-visa-blue shadow-md scale-105'
                      : 'bg-white/40 border-transparent hover:bg-white hover:border-border-subtle'
                  }`}
                  id={`roadmap-step-trigger-${step.id}`}
                >
                  {/* Step Icon */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all duration-300 ${
                    isActive
                      ? 'bg-visa-blue text-white ring-4 ring-visa-blue/15'
                      : 'bg-white text-text-secondary border border-border-subtle shadow-2xs'
                  }`}>
                    <span className="material-symbols-outlined text-xl">{step.icon}</span>
                  </div>

                  {/* Stage Index */}
                  <div className="text-[10px] text-text-secondary font-bold uppercase tracking-wider mb-1">
                    Stage {step.id}
                  </div>

                  {/* Title */}
                  <div className={`font-title text-xs md:text-sm font-bold leading-tight ${isActive ? 'text-visa-blue font-extrabold' : 'text-text-secondary'}`}>
                    {step.title.replace(/^\d+\.\s*/, '')}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Details Popup */}
          {(() => {
            const currentStep = steps.find(s => s.id === activeStep) || steps[0];
            return (
              <div className="bg-white border-2 border-visa-blue rounded-xl p-6 shadow-sm animate-fade-in" id="roadmap-details-popup">
                {/* Header info in popup */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-subtle mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-visa-blue text-white rounded-lg shadow-sm">
                      <span className="material-symbols-outlined text-xl">{currentStep.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-headline text-lg font-bold text-visa-blue">
                        {currentStep.title}
                      </h3>
                      <p className="text-xs text-text-secondary">
                        Active Stage {currentStep.id} of {steps.length}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs bg-visa-gold/20 text-visa-blue px-3.5 py-1.5 rounded-full font-extrabold shadow-3xs self-start sm:self-auto">
                    {currentStep.duration}
                  </span>
                </div>

                {/* Grid for description and key activities */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column: Overview and Tagline */}
                  <div className="lg:col-span-1 space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-visa-blue uppercase tracking-wider mb-2">Stage Overview</h4>
                      <p className="text-xs text-text-secondary leading-relaxed bg-surface-neutral p-4 rounded-lg border border-border-subtle">
                        {currentStep.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Key Activities List */}
                  <div className="lg:col-span-2">
                    <h4 className="text-xs font-bold text-visa-blue uppercase tracking-wider mb-3">Key Activities & Deliverables</h4>
                    <ul className="space-y-3">
                      {currentStep.details.map((detail, idx) => (
                        <li key={idx} className="flex gap-3 items-start text-xs text-text-secondary leading-relaxed">
                          <span className="material-symbols-outlined text-visa-gold text-lg mt-0.5">check_circle</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Supporting info boxes below */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border-subtle">
          {/* Recruiting Tips */}
          <div className="bg-visa-blue p-6 rounded-lg text-white shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-headline text-base font-bold mb-3 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-visa-gold">lightbulb</span>
                Recruiting Tips
              </h3>
              <p className="text-xs text-white/80 leading-relaxed mb-4">
                Get ready to shine in your evaluations with these recommended strategic mindsets.
              </p>
              <ul className="space-y-3.5">
                <li className="flex gap-2 items-start text-xs leading-relaxed">
                  <span className="material-symbols-outlined text-visa-gold text-sm mt-0.5">tips_and_updates</span>
                  <div>
                    <strong className="block text-white font-bold">Explain Your Thinking</strong>
                    <span className="text-white/85">We care about your methodology, architectural trade-offs, and design thinking.</span>
                  </div>
                </li>
                <li className="flex gap-2 items-start text-xs leading-relaxed">
                  <span className="material-symbols-outlined text-visa-gold text-sm mt-0.5">tips_and_updates</span>
                  <div>
                    <strong className="block text-white font-bold">Value Inclusion & Security</strong>
                    <span className="text-white/85">Highlight experience designing accessible, safe, and highly robust payment systems.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Technical Prep Academies */}
          <div className="bg-surface-neutral border border-border-subtle p-6 rounded-lg flex flex-col justify-between">
            <div>
              <h3 className="font-sans text-xs font-bold text-visa-blue mb-2 uppercase tracking-wide flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">school</span>
                Technical Prep Academies
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                Upon screening validation, your candidate advisor will send a comprehensive package containing mock system design questionnaires, guidelines, and access codes to self-paced learning structures.
              </p>
              <p className="text-xs text-text-secondary leading-relaxed">
                Our recruiting team also hosts bi-weekly live Q&A webinars covering algorithmic challenges, software architecture best practices, and project walkthroughs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

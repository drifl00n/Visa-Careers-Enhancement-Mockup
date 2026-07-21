import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { COUNTRIES, DEPARTMENTS } from '../data';
import CustomDropdown from './CustomDropdown';

export default function ProfileView() {
  const { t } = useLanguage();
  const { isSignedIn, userProfile, updateProfile, signIn } = useAuth();

  // Local state for the editable fields
  const [form, setForm] = useState({
    name: userProfile.name,
    email: userProfile.email,
    currentCountry: userProfile.currentCountry,
    countriesOfInterest: userProfile.countriesOfInterest,
    rolesOfInterest: userProfile.rolesOfInterest,
    resume: userProfile.resume,
    academicLevel: userProfile.academicLevel,
    bio: userProfile.bio,
  });

  const [localSignInEmail, setLocalSignInEmail] = useState('');
  const [localSignInName, setLocalSignInName] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Handle Save
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.currentCountry) {
      setValidationError('Please fill in Name, Email, and Country of Residence.');
      return;
    }
    setValidationError('');
    updateProfile(form);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  // Handle local Sign In
  const handleLocalSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!localSignInEmail.trim()) return;
    signIn(localSignInEmail, localSignInName || 'test1');
    // Reload local form state with updated values
    setForm({
      name: localSignInName || 'test1',
      email: localSignInEmail,
      currentCountry: 'Singapore',
      countriesOfInterest: ['Singapore'],
      rolesOfInterest: ['Software Engineering & Technology'],
      resume: '',
      academicLevel: "Bachelor's Degree",
      bio: '',
    });
  };

  const academicLevels = [
    "High School Diploma",
    "Associate's Degree",
    "Bachelor's Degree",
    "Master's Degree",
    "PhD / Doctorate",
    "Self-taught / Professional Experience"
  ];

  if (!isSignedIn) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-12 animate-fade-in" id="profile-unauth-root">
        <div className="max-w-md mx-auto bg-white border border-border-subtle rounded-xl p-8 shadow-xs text-center">
          <div className="w-16 h-16 bg-visa-gold/15 rounded-full flex items-center justify-center mx-auto mb-5">
            <span className="material-symbols-outlined text-visa-blue text-3xl">account_circle</span>
          </div>
          <h2 className="font-headline text-2xl text-visa-blue font-extrabold mb-3">Sign In to Your Profile</h2>
          <p className="text-xs text-text-secondary leading-relaxed mb-6">
            Log in to manage your professional details, upload your credentials, and automatically pre-fill job applications and talent community submissions.
          </p>

          <form onSubmit={handleLocalSignIn} className="space-y-4 text-left">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-visa-blue font-bold" htmlFor="login_name">
                Full Name
              </label>
              <input
                type="text"
                value={localSignInName}
                onChange={(e) => setLocalSignInName(e.target.value)}
                placeholder="test1"
                className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue"
                id="login_name"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-visa-blue font-bold" htmlFor="login_email">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={localSignInEmail}
                onChange={(e) => setLocalSignInEmail(e.target.value)}
                placeholder="tester1@test.com"
                className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue"
                id="login_email"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-visa-blue text-white font-bold py-3 px-4 text-xs rounded hover:bg-opacity-95 transition-all shadow-xs cursor-pointer mt-2"
              id="profile-login-submit"
            >
              Sign In and Continue
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-10 animate-fade-in" id="profile-view-root">
      {/* Header */}
      <div className="border-b border-border-subtle pb-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl text-visa-blue font-extrabold mb-2">My Candidate Profile</h1>
          <p className="text-sm text-text-secondary max-w-xl">
            Configure your professional bio, academic details, and preferences to automatically pre-fill job application forms.
          </p>
        </div>
        {isSaved && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 animate-bounce shadow-xs" id="profile-saved-banner">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span className="font-bold">Changes saved successfully!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Configuration Form */}
        <div className="lg:col-span-2 bg-white border border-border-subtle p-6 md:p-8 rounded-lg shadow-xs">
          {validationError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-base">error</span>
              <span className="font-semibold">{validationError}</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-visa-blue font-bold flex items-center gap-0.5" htmlFor="prof_name">
                  Full Name
                  <span className="text-red-500 font-extrabold">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue"
                  placeholder="John Doe"
                  id="prof_name"
                />
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-visa-blue font-bold flex items-center gap-0.5" htmlFor="prof_email">
                  Email Address
                  <span className="text-red-500 font-extrabold">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue"
                  placeholder="john.doe@example.com"
                  id="prof_email"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Country of Residence */}
              <CustomDropdown
                label="Country of Residence"
                id="prof_country"
                options={COUNTRIES}
                selected={form.currentCountry}
                onChange={(val) => setForm({ ...form, currentCountry: val })}
                required={true}
                multiple={false}
                placeholder="-- Select Country --"
                searchPlaceholder="Search countries..."
              />

              {/* Countries of Interest */}
              <CustomDropdown
                label="Countries of Interest"
                id="prof_countries_interest"
                options={COUNTRIES}
                selected={form.countriesOfInterest}
                onChange={(val) => setForm({ ...form, countriesOfInterest: val })}
                required={false}
                multiple={true}
                placeholder="-- Select Countries --"
                searchPlaceholder="Search countries..."
              />

              {/* Roles of Interest */}
              <CustomDropdown
                label="Roles of Interest"
                id="prof_roles_interest"
                options={DEPARTMENTS}
                selected={form.rolesOfInterest}
                onChange={(val) => setForm({ ...form, rolesOfInterest: val })}
                required={false}
                multiple={true}
                placeholder="-- Select Roles --"
                searchPlaceholder="Search departments..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Academic Level */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-visa-blue font-bold" htmlFor="prof_academic">
                  Academic Level
                </label>
                <select
                  value={form.academicLevel}
                  onChange={(e) => setForm({ ...form, academicLevel: e.target.value })}
                  className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue cursor-pointer"
                  id="prof_academic"
                >
                  {academicLevels.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>

              {/* Professional Bio / Headline */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-visa-blue font-bold" htmlFor="prof_bio">
                  Professional Bio / Headline
                </label>
                <input
                  type="text"
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue"
                  placeholder="E.g. Senior Software Architect specializing in secure payments"
                  id="prof_bio"
                />
              </div>
            </div>

            {/* Resume Text / Paste CV */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-visa-blue font-bold" htmlFor="prof_resume">
                Resume Content / Professional Experience Summary
              </label>
              <textarea
                value={form.resume}
                onChange={(e) => setForm({ ...form, resume: e.target.value })}
                className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue min-h-[140px] leading-relaxed font-sans"
                placeholder="Paste key details of your CV, portfolio link, or work experience summary..."
                id="prof_resume"
              ></textarea>
            </div>

            {/* Submit */}
            <div className="pt-4 border-t border-border-subtle flex justify-end">
              <button
                type="submit"
                className="bg-visa-blue text-white font-bold text-xs px-6 py-3 rounded-lg hover:bg-opacity-95 transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                id="profile-save-btn"
              >
                <span className="material-symbols-outlined text-sm">save</span>
                Save Profile Configuration
              </button>
            </div>
          </form>
        </div>

        {/* Visual Sidebar - High Fidelity Digital Visa Candidate Card */}
        <div className="space-y-6">
          <div className="bg-white border border-border-subtle p-6 rounded-lg shadow-xs">
            <h3 className="font-headline text-base text-visa-blue font-bold mb-4 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-visa-gold">workspace_premium</span>
              Visa Digital Profile Card
            </h3>

            {/* Digital Premium Visa Card Replica */}
            <div className="relative w-full aspect-[1.58/1] bg-gradient-to-br from-[#0a1f66] via-[#102a83] to-[#1a3ba3] text-white p-5 rounded-2xl shadow-md overflow-hidden flex flex-col justify-between select-none">
              {/* Accent elements inside the card */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-visa-gold/10 rounded-full -ml-8 -mb-8 blur-lg"></div>

              {/* Top Row: VISA wordmark and Candidate label */}
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="font-sans text-xl font-extrabold tracking-tighter leading-none">
                    VISA <span className="text-visa-gold text-xs font-semibold ml-0.5 tracking-wide uppercase">Profile</span>
                  </span>
                  <span className="text-[8px] text-white/50 tracking-widest uppercase mt-0.5">Global Talent Corridor</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <span className="material-symbols-outlined text-visa-gold text-sm">smart_toy</span>
                </div>
              </div>

              {/* Center Row: Professional Headline / Bio */}
              <div className="my-2">
                <div className="text-[10px] text-white/60 tracking-wider font-mono font-bold uppercase">Candidate Status</div>
                <div className="text-xs font-semibold text-white truncate pr-4 mt-0.5">
                  {form.bio || 'Verified Candidate Profile'}
                </div>
              </div>

              {/* Bottom Row: Name, Country, and Gold chip */}
              <div className="flex justify-between items-end border-t border-white/10 pt-2">
                <div className="flex flex-col truncate max-w-[70%]">
                  <span className="text-[11px] font-bold text-white tracking-wide truncate">
                    {form.name || 'Anonymous User'}
                  </span>
                  <span className="text-[8px] text-white/60 truncate font-mono mt-0.5">
                    {form.email || 'no-email@visa.com'}
                  </span>
                  <span className="text-[9px] text-visa-gold font-bold mt-1 flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[10px]">location_on</span>
                    {form.currentCountry || 'Singapore'}
                  </span>
                </div>
                {/* Visa Holographic Chip Icon */}
                <div className="w-9 h-7 bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 rounded-md border border-yellow-200/50 flex flex-col justify-around p-1 shadow-xs">
                  <div className="grid grid-cols-3 gap-0.5 h-1/2 w-full">
                    <div className="border-r border-b border-yellow-700/30"></div>
                    <div className="border-r border-b border-yellow-700/30"></div>
                    <div className="border-b border-yellow-700/30"></div>
                  </div>
                  <div className="grid grid-cols-3 gap-0.5 h-1/2 w-full">
                    <div className="border-r border-yellow-700/30"></div>
                    <div className="border-r border-yellow-700/30"></div>
                    <div></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action information */}
            <div className="mt-5 space-y-3 border-t border-border-subtle pt-4 text-xs text-text-secondary leading-relaxed">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-visa-blue text-sm shrink-0">check_box</span>
                <span>When you submit your interest, your academic level and current country are pre-filled instantly.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-visa-blue text-sm shrink-0">check_box</span>
                <span>Applying for job listings pulls your full name, email, and CV summary directly into the form.</span>
              </div>
            </div>
          </div>

          {/* Account Settings metadata info */}
          <div className="bg-surface-neutral border border-border-subtle p-5 rounded-lg text-xs text-text-secondary">
            <h4 className="font-bold text-visa-blue mb-1">Confidentiality Guard</h4>
            <p className="leading-relaxed">
              Your profile changes are only stored locally on this browser's secure context. They are never transmitted or processed by outside analytics pools.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

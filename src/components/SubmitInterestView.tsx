import React, { useState } from 'react';
import { DEPARTMENTS, COUNTRIES } from '../data';

export default function SubmitInterestView() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    country: '',
    department: '',
    coverText: '',
    receiveUpdates: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCompleted(true);
    }, 2000);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      country: '',
      department: '',
      coverText: '',
      receiveUpdates: true,
    });
    setIsCompleted(false);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-10 animate-fade-in" id="submit-interest-root">
      {/* Page Header */}
      <div className="border-b border-border-subtle pb-6 mb-8 text-center md:text-left">
        <h1 className="font-headline text-3xl text-visa-blue font-extrabold mb-2">Submit Interest for Future Roles</h1>
        <p className="text-sm text-text-secondary max-w-xl">
          Introduce yourself to our global hiring team. When roles align with your profile and interests, we will reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form Panel */}
        <div className="lg:col-span-2 bg-white border border-border-subtle p-6 md:p-8 rounded-lg shadow-xs">
          {isCompleted ? (
            <div className="text-center py-10 animate-fade-in" id="interest-completed-panel">
              <span className="material-symbols-outlined text-green-600 text-6xl mb-4">recommend</span>
              <h2 className="font-headline text-2xl text-visa-blue font-bold mb-3">Welcome to our Talent Community!</h2>
              <p className="text-sm text-text-secondary max-w-md mx-auto mb-6 leading-relaxed">
                Thank you, <strong>{form.name}</strong>. We've successfully registered your profile for future opportunities in <strong>{form.department || 'your fields of choice'}</strong> in <strong>{form.country || 'your preferred location'}</strong>.
              </p>
              <div className="inline-flex gap-4">
                <button
                  onClick={handleReset}
                  className="bg-visa-blue text-white font-bold text-xs px-5 py-2.5 rounded hover:bg-opacity-90 transition-all cursor-pointer"
                  id="reset-interest-form-btn"
                >
                  Submit for Another Profile
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-visa-blue font-bold" htmlFor="interest_name">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue"
                    placeholder="Jane Doe"
                    id="interest_name"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-visa-blue font-bold" htmlFor="interest_email">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue"
                    placeholder="jane.doe@company.com"
                    id="interest_email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Country of Interest */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-visa-blue font-bold" htmlFor="interest_country">
                    Country of Interest
                  </label>
                  <select
                    required
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue cursor-pointer"
                    id="interest_country"
                  >
                    <option value="">-- Choose Country --</option>
                    {COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Primary Field / Department */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-visa-blue font-bold" htmlFor="interest_department">
                    Primary Area of Interest
                  </label>
                  <select
                    required
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue cursor-pointer"
                    id="interest_department"
                  >
                    <option value="">-- Choose Field --</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Cover Letter / Introduction text */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-visa-blue font-bold" htmlFor="interest_cover">
                  Short Bio / Why Visa?
                </label>
                <textarea
                  required
                  value={form.coverText}
                  onChange={(e) => setForm({ ...form, coverText: e.target.value })}
                  className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue min-h-[120px]"
                  placeholder="Tell us about your background, career goals, or what drives you to join our digital payments ecosystem..."
                  id="interest_cover"
                ></textarea>
              </div>

              {/* Subscriptions */}
              <div className="flex items-start gap-2 select-none cursor-pointer">
                <input
                  type="checkbox"
                  id="receive_updates"
                  checked={form.receiveUpdates}
                  onChange={(e) => setForm({ ...form, receiveUpdates: e.target.checked })}
                  className="rounded border-border-subtle text-visa-blue focus:ring-visa-blue mt-1"
                />
                <label htmlFor="receive_updates" className="text-xs text-text-secondary cursor-pointer leading-tight">
                  Yes, email me about future openings, hiring resources, and career news.
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-border-subtle flex justify-end gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-visa-blue text-white font-bold text-xs px-6 py-3 rounded hover:bg-opacity-90 transition-all flex items-center gap-2"
                  id="interest-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin material-symbols-outlined text-base">progress_activity</span>
                      Registering profile...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm">assignment_ind</span>
                      Register My Profile
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sidebar Info Panel */}
        <div className="space-y-6">
          <div className="bg-surface-neutral border border-border-subtle p-5 rounded-lg">
            <h3 className="font-headline text-base text-visa-blue font-bold mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-visa-gold">workspace_premium</span>
              Talent Community Perks
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-2 items-start text-xs text-text-secondary leading-relaxed">
                <span className="material-symbols-outlined text-visa-blue text-sm">notifications_active</span>
                <span>Receive early alerts on premium, global opportunities matching your target filters.</span>
              </li>
              <li className="flex gap-2 items-start text-xs text-text-secondary leading-relaxed">
                <span className="material-symbols-outlined text-visa-blue text-sm">event_note</span>
                <span>Get invites to exclusive virtual recruitment events, career webinars, and roundtable discussions.</span>
              </li>
              <li className="flex gap-2 items-start text-xs text-text-secondary leading-relaxed">
                <span className="material-symbols-outlined text-visa-blue text-sm">library_books</span>
                <span>Receive customized preparation checklists, coding interview guidelines, and CV review sessions.</span>
              </li>
            </ul>
          </div>

          <div className="bg-visa-gold/10 border border-visa-gold/20 p-5 rounded-lg text-visa-blue">
            <h3 className="font-sans text-xs font-bold mb-2 uppercase tracking-wide flex items-center gap-1">
              <span className="material-symbols-outlined text-base">privacy_tip</span>
              Candidate Protection
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              We protect your private credentials according to our candidate privacy guidelines and localized security mandates. We never share your resume without your explicit consent.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

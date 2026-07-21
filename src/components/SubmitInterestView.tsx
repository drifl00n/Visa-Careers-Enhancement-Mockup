import React, { useState, useRef, useEffect } from 'react';
import { DEPARTMENTS, COUNTRIES } from '../data';
import { useLanguage } from '../context/LanguageContext';
import CustomDropdown from './CustomDropdown';
import { useAuth } from '../context/AuthContext';

export default function SubmitInterestView() {
  const { t } = useLanguage();
  const { isSignedIn, userProfile, signIn } = useAuth();
  
  const [form, setForm] = useState({
    name: '',
    email: '',
    currentCountry: '',
    countriesOfInterest: [] as string[],
    rolesOfInterest: [] as string[],
    coverText: '',
    receiveUpdates: true,
  });

  // Pre-populate interest form fields when signed in
  useEffect(() => {
    if (isSignedIn) {
      setForm((prev) => ({
        ...prev,
        name: userProfile.name || prev.name,
        email: userProfile.email || prev.email,
        currentCountry: userProfile.currentCountry || prev.currentCountry,
        countriesOfInterest: userProfile.countriesOfInterest.length > 0 ? userProfile.countriesOfInterest : prev.countriesOfInterest,
        rolesOfInterest: userProfile.rolesOfInterest.length > 0 ? userProfile.rolesOfInterest : prev.rolesOfInterest,
      }));
    }
  }, [isSignedIn, userProfile]);

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Drag and Drop Handlers for Resume
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        setResumeFile(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        setResumeFile(file);
      }
    }
  };

  const validateFile = (file: File): boolean => {
    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ];
    const isTypeValid = validTypes.includes(file.type) || file.name.endsWith('.pdf') || file.name.endsWith('.docx') || file.name.endsWith('.doc');
    const isSizeValid = file.size <= 5 * 1024 * 1024; // 5MB

    if (!isTypeValid) {
      setValidationError('Invalid file type. Please upload a PDF or DOCX file.');
      return false;
    }
    if (!isSizeValid) {
      setValidationError('File size exceeds the 5MB limit.');
      return false;
    }
    setValidationError('');
    return true;
  };

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Explicit Validation
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.currentCountry ||
      form.countriesOfInterest.length === 0 ||
      form.rolesOfInterest.length === 0 ||
      !form.coverText.trim()
    ) {
      setValidationError(t('validation_error_all_fields'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setValidationError('');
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
      currentCountry: '',
      countriesOfInterest: [],
      rolesOfInterest: [],
      coverText: '',
      receiveUpdates: true,
    });
    setResumeFile(null);
    setValidationError('');
    setIsCompleted(false);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-10 animate-fade-in" id="submit-interest-root">
      {/* Page Header */}
      <div className="border-b border-border-subtle pb-6 mb-8 text-center md:text-left">
        <h1 className="font-headline text-3xl text-visa-blue font-extrabold mb-2">{t('interest_title')}</h1>
        <p className="text-sm text-text-secondary max-w-xl">
          {t('interest_subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form Panel */}
        <div className="lg:col-span-2 bg-white border border-border-subtle p-6 md:p-8 rounded-lg shadow-xs">
          {validationError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2 animate-fade-in" id="interest-validation-alert">
              <span className="material-symbols-outlined text-base">error</span>
              <span className="font-semibold">{validationError}</span>
            </div>
          )}

          {isCompleted ? (
            <div className="text-center py-10 animate-fade-in" id="interest-completed-panel">
              <span className="material-symbols-outlined text-green-600 text-6xl mb-4">recommend</span>
              <h2 className="font-headline text-2xl text-visa-blue font-bold mb-3">{t('profile_submitted_title')}</h2>
              <p className="text-sm text-text-secondary max-w-md mx-auto mb-6 leading-relaxed">
                Thank you, <strong>{form.name}</strong>. We've successfully registered your profile for future opportunities in <strong>{form.rolesOfInterest.join(', ') || 'your fields of choice'}</strong> in <strong>{form.countriesOfInterest.join(', ') || 'your preferred location'}</strong>.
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
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Pre-populate status info */}
              {isSignedIn ? (
                <div className="bg-green-50 border border-green-200 text-green-700 rounded-md p-3.5 flex items-center gap-2 animate-fade-in text-xs shadow-2xs">
                  <span className="material-symbols-outlined text-base">check_circle</span>
                  <span>Pre-filled from your signed-in <strong>Candidate Profile</strong> (Singapore residence, software roles, etc.).</span>
                </div>
              ) : (
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-md p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 animate-fade-in text-xs shadow-2xs">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-base text-yellow-600">lightbulb</span>
                    <span>Sign in to automatically pre-fill name, email, country, and role preferences.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => signIn('tester1@test.com', 'test1')}
                    className="text-[10px] bg-visa-blue text-white px-3 py-1.5 rounded font-bold hover:bg-opacity-95 self-start sm:self-center cursor-pointer transition-all active:scale-95 whitespace-nowrap"
                  >
                    Auto Sign In
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-visa-blue font-bold flex items-center gap-0.5" htmlFor="interest_name">
                    {t('full_name')}
                    <span className="text-red-500 font-extrabold" aria-hidden="true">*</span>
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
                  <label className="text-xs text-visa-blue font-bold flex items-center gap-0.5" htmlFor="interest_email">
                    {t('email_address')}
                    <span className="text-red-500 font-extrabold" aria-hidden="true">*</span>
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Current Country of Residence (Single searchable) */}
                <CustomDropdown
                  label={t('current_country_residence')}
                  id="currentCountry"
                  options={COUNTRIES}
                  selected={form.currentCountry}
                  onChange={(val) => setForm({ ...form, currentCountry: val })}
                  required={true}
                  multiple={false}
                  placeholder="-- Select Residence --"
                  searchPlaceholder="Search countries..."
                />

                {/* Country of Interest (Multi searchable) */}
                <CustomDropdown
                  label={t('countries_of_interest')}
                  id="countriesOfInterest"
                  options={COUNTRIES}
                  selected={form.countriesOfInterest}
                  onChange={(val) => setForm({ ...form, countriesOfInterest: val })}
                  required={true}
                  multiple={true}
                  placeholder="-- Select Country/Countries --"
                  searchPlaceholder="Search countries..."
                />

                {/* What roles are you looking for? (Multi searchable, renamed from Primary Area of Interest) */}
                <CustomDropdown
                  label={t('roles_looking_for')}
                  id="rolesOfInterest"
                  options={DEPARTMENTS}
                  selected={form.rolesOfInterest}
                  onChange={(val) => setForm({ ...form, rolesOfInterest: val })}
                  required={true}
                  multiple={true}
                  placeholder="-- Select Roles --"
                  searchPlaceholder="Search roles/departments..."
                />
              </div>

              {/* Resume Upload Area inside the input fields */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-visa-blue font-bold flex items-center gap-0.5">
                  {t('resume_upload')}
                </label>
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                    isDragActive
                      ? 'border-visa-blue bg-visa-blue/5'
                      : 'border-border-subtle bg-surface-neutral hover:bg-white hover:border-visa-blue'
                  }`}
                  id="resume-dropzone"
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    id="resume-file-input"
                  />
                  
                  {resumeFile ? (
                    <div className="flex flex-col items-center gap-2 w-full animate-fade-in">
                      <span className="material-symbols-outlined text-green-600 text-4xl">picture_as_pdf</span>
                      <div className="text-xs font-semibold text-visa-blue truncate max-w-xs">{resumeFile.name}</div>
                      <div className="text-[10px] text-text-secondary">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB</div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">check_circle</span>
                          Ready
                        </span>
                        <button
                          type="button"
                          onClick={handleRemoveFile}
                          className="text-[10px] bg-red-100 text-red-800 hover:bg-red-200 font-bold px-2 py-0.5 rounded-full flex items-center gap-1 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-xs">delete</span>
                          {t('remove_file')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <span className="material-symbols-outlined text-text-secondary text-4xl">cloud_upload</span>
                      <div className="text-xs font-bold text-visa-blue">{t('resume_upload')}</div>
                      <p className="text-[11px] text-text-secondary max-w-xs leading-relaxed">
                        {t('resume_tip')}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Cover Letter / Introduction text */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-visa-blue font-bold flex items-center gap-0.5" htmlFor="interest_cover">
                  {t('short_bio_why_visa')}
                  <span className="text-red-500 font-extrabold" aria-hidden="true">*</span>
                </label>
                <textarea
                  required
                  value={form.coverText}
                  onChange={(e) => setForm({ ...form, coverText: e.target.value })}
                  className="bg-surface-neutral border border-border-subtle p-3 text-xs rounded focus:outline-hidden focus:border-visa-blue min-h-[120px]"
                  placeholder={t('cover_letter_placeholder')}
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
                  {t('receive_updates')}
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
                      {t('submitting')}
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm">assignment_ind</span>
                      {t('submit_interest_button')}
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

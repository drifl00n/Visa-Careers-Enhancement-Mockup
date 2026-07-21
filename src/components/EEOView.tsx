import React from 'react';

export default function EEOView() {
  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-10 animate-fade-in" id="eeo-view-root">
      {/* Header Banner */}
      <div className="border-b border-border-subtle pb-6 mb-8">
        <h1 className="font-headline text-3xl text-visa-blue font-extrabold mb-2">Equal Employment Opportunity Policy</h1>
        <p className="text-sm text-text-secondary max-w-xl">
          We believe in a diverse, inclusive, and equitable workforce where everyone is empowered to succeed without bias.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Policy Body */}
        <div className="lg:col-span-2 space-y-6 text-[#333333]">
          <section className="bg-white border border-border-subtle p-6 rounded-lg">
            <h2 className="font-headline text-lg text-visa-blue font-bold mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-visa-blue">gavel</span>
              Our Commitment
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              Visa is an Equal Opportunity Employer. All qualified candidates will receive equal evaluation for openings without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, physical or mental disability, protected veteran status, or any other characteristic protected under regional law.
            </p>
            <p className="text-xs text-text-secondary leading-relaxed">
              We base all hire and promotional assessments solely on personal merit, skills, integrity, and operational requirements. We strive to maintain workplaces free of harassment and discrimination.
            </p>
          </section>

          <section className="bg-white border border-border-subtle p-6 rounded-lg">
            <h2 className="font-headline text-lg text-visa-blue font-bold mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-visa-blue">accessible_forward</span>
              Accessibility Accommodations
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              Visa is committed to working with and providing reasonable accommodation to candidates with physical, sensory, or neurological challenges. If you require assistance during any step of our hiring process, we will support you.
            </p>
            <div className="bg-surface-neutral p-4 rounded border border-border-subtle">
              <h3 className="font-sans text-xs font-bold text-visa-blue mb-1">How to request an accommodation:</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Please contact our Accommodations Help Corridor at{' '}
                <a href="mailto:accommodations@visa.com" className="text-visa-blue font-bold hover:underline">
                  accommodations@visa.com
                </a>
                . Specify your name, contact information, and the nature of your request. All requests are handled with absolute confidentiality.
              </p>
            </div>
          </section>

          <section className="bg-white border border-border-subtle p-6 rounded-lg">
            <h2 className="font-headline text-lg text-visa-blue font-bold mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-visa-blue">shield</span>
              Pay Transparency Statement
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed">
              Visa will not discharge or in any other manner discriminate against employees or applicants because they have inquired about, discussed, or disclosed their own pay or the pay of another employee or applicant. However, employees who have access to the compensation information of other employees or applicants as a part of their essential job functions cannot disclose this information unless requested or required under regulatory guidelines.
            </p>
          </section>
        </div>

        {/* Informative Sidebar */}
        <div className="space-y-6">
          <div className="bg-[#dfe0ff] p-6 rounded-lg text-visa-blue">
            <h3 className="font-headline text-base font-bold mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined">psychology</span>
              Inclusive Mindset
            </h3>
            <p className="text-xs text-[#374087] leading-relaxed mb-3 font-medium">
              We design our digital checkout pipelines and global network nodes with universal accessibility in mind. Our recruiting strategies are engineered to actively eliminate unconscious bias from resume screenings.
            </p>
            <ul className="space-y-2 text-xs text-[#374087] font-semibold">
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">done</span>
                Blind Resume Reviews
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">done</span>
                Diverse Interview Panels
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">done</span>
                Bias Awareness Training
              </li>
            </ul>
          </div>

          <div className="bg-white border border-border-subtle p-5 rounded-lg">
            <h3 className="font-sans text-xs font-bold text-visa-blue mb-2 uppercase tracking-wide">
              Compliance Mandates
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              We adhere strictly to equal employment laws across every jurisdiction we operate, including EEOC in the United States, Equality Act in the United Kingdom, and corresponding human rights frameworks globally.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

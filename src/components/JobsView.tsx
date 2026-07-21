import React, { useState, useMemo, useEffect } from 'react';
import { Job, ViewType } from '../types';
import { INITIAL_JOBS, COUNTRIES, TIME_TYPES, WORKPLACE_TYPES, REGIONS, COUNTRY_TO_REGION } from '../data';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

interface JobsViewProps {
  onViewChange: (view: ViewType) => void;
}

export default function JobsView({ onViewChange }: JobsViewProps) {
  const { t } = useLanguage();
  const [keyword, setKeyword] = useState('');
  const [searchTerm, setSearchTerm] = useState(''); // Only updates on Search click
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [locationTab, setLocationTab] = useState<'country' | 'region'>('country');
  const [locationSearch, setLocationSearch] = useState('');
  const [selectedTimeTypes, setSelectedTimeTypes] = useState<string[]>([]);
  const [selectedWorkplaceTypes, setSelectedWorkplaceTypes] = useState<string[]>([]);

  // Filtered countries based on selected regions/continents
  const filteredCountriesByRegion = useMemo(() => {
    let list = COUNTRIES;
    if (selectedRegions.length > 0) {
      list = list.filter(c => selectedRegions.includes(COUNTRY_TO_REGION[c]));
    }
    return list;
  }, [selectedRegions]);
  
  // Modals / Dropdowns visibility
  const [activeModal, setActiveModal] = useState<'location' | 'timeType' | 'workplaceType' | null>(null);

  // Active Selected Job for detailed view
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);
  const [applyForm, setApplyForm] = useState({ name: '', email: '', resume: '' });

  const { isSignedIn, userProfile, signIn } = useAuth();

  // Pre-populate application form when signed in
  useEffect(() => {
    if (selectedJob) {
      if (isSignedIn) {
        setApplyForm({
          name: userProfile.name,
          email: userProfile.email,
          resume: userProfile.resume,
        });
      } else {
        setApplyForm({ name: '', email: '', resume: '' });
      }
    }
  }, [selectedJob, isSignedIn, userProfile]);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(9);

  // Filter jobs based on selected filters
  const filteredJobs = useMemo(() => {
    return INITIAL_JOBS.filter((job) => {
      // Keyword filter
      const matchesKeyword =
        !searchTerm ||
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.refCode.toLowerCase().includes(searchTerm.toLowerCase());

      // Country / Region filter
      const matchesLocation =
        (selectedLocations.length === 0 && selectedRegions.length === 0) ||
        selectedLocations.includes(job.country) ||
        (COUNTRY_TO_REGION[job.country] && selectedRegions.includes(COUNTRY_TO_REGION[job.country]));

      // Time Type filter
      const matchesTimeType =
        selectedTimeTypes.length === 0 || selectedTimeTypes.includes(job.timeType);

      // Workplace Type filter
      const matchesWorkplaceType =
        selectedWorkplaceTypes.length === 0 || selectedWorkplaceTypes.includes(job.workplaceType);

      return matchesKeyword && matchesLocation && matchesTimeType && matchesWorkplaceType;
    });
  }, [searchTerm, selectedLocations, selectedRegions, selectedTimeTypes, selectedWorkplaceTypes]);

  // Paginated list
  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredJobs.slice(start, start + pageSize);
  }, [filteredJobs, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredJobs.length / pageSize) || 1;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTerm(keyword);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedLocations([]);
    setSelectedRegions([]);
    setSelectedTimeTypes([]);
    setSelectedWorkplaceTypes([]);
    setKeyword('');
    setSearchTerm('');
    setCurrentPage(1);
  };

  const toggleLocation = (country: string) => {
    setSelectedLocations((prev) =>
      prev.includes(country) ? prev.filter((c) => c !== country) : [...prev, country]
    );
    setCurrentPage(1);
  };

  const toggleRegion = (region: string) => {
    setSelectedRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region]
    );
    setCurrentPage(1);
  };

  const toggleTimeType = (type: string) => {
    setSelectedTimeTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
    setCurrentPage(1);
  };

  const toggleWorkplaceType = (type: string) => {
    setSelectedWorkplaceTypes((prev) =>
      prev.includes(type) ? prev.filter((w) => w !== type) : [...prev, type]
    );
    setCurrentPage(1);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setApplySuccess(true);
      setTimeout(() => {
        setApplySuccess(false);
        setSelectedJob(null);
        setApplyForm({ name: '', email: '', resume: '' });
      }, 2500);
    }, 1500);
  };

  return (
    <div className="animate-fade-in" id="jobs-view-root">
      {/* Sub-header Branding / Info Bar */}
      <section className="bg-surface-neutral border-b border-border-subtle py-4">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-3 text-text-secondary">
            <span className="material-symbols-outlined text-visa-blue">info</span>
            <p className="text-sm font-medium">
              {t('eeo_subtitle')}{' '}
              <button 
                onClick={() => onViewChange('eeo')} 
                className="text-visa-blue font-bold hover:underline"
                id="header-eeo-link"
              >
                {t('learn_more')}
              </button>
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-8">
        {/* Search & Grid-based Filters */}
        <div className="mb-8 bg-white p-6 rounded-lg border border-border-subtle shadow-xs">
          <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-4 mb-5">
            <div className="flex-grow relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[#767682]">
                search
              </span>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-surface-neutral border border-border-subtle rounded focus:outline-hidden focus:border-visa-blue text-sm text-[#1b1b20]"
                placeholder={t('search_keyword_placeholder')}
                id="job-keyword-input"
              />
            </div>
            <button
              type="submit"
              className="bg-visa-blue text-white px-8 py-3.5 text-sm font-bold rounded hover:bg-opacity-90 transition-all flex items-center justify-center gap-2"
              id="job-search-submit-btn"
            >
              <span className="material-symbols-outlined text-base">search</span>
              {t('search_button')}
            </button>
          </form>

          {/* Professional Grid Filter Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Location Filter Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  if (activeModal === 'location') {
                    setActiveModal(null);
                  } else {
                    setActiveModal('location');
                    setLocationSearch('');
                  }
                }}
                className={`w-full bg-white border px-4 py-2.5 flex justify-between items-center rounded text-xs font-semibold cursor-pointer transition-all ${
                  (selectedLocations.length + selectedRegions.length) > 0
                    ? 'border-visa-blue text-visa-blue bg-visa-blue/5'
                    : 'border-border-subtle text-text-secondary hover:border-visa-blue'
                }`}
                id="filter-location-btn"
              >
                <span>
                  {t('filter_location')} {(selectedLocations.length + selectedRegions.length) > 0 ? `(${selectedLocations.length + selectedRegions.length})` : ''}
                </span>
                <span className="material-symbols-outlined text-outline">expand_more</span>
              </button>
              {activeModal === 'location' && (
                <div className="absolute left-0 mt-2 w-72 bg-white border border-border-subtle rounded-lg shadow-lg z-30 p-4 animate-fade-in">
                  <div className="flex justify-between items-center pb-2 mb-3 border-b border-border-subtle">
                    <span className="font-bold text-xs text-visa-blue">{t('filter_by_location_title')}</span>
                    <button 
                      onClick={() => {
                        setSelectedLocations([]);
                        setSelectedRegions([]);
                        setLocationSearch('');
                      }} 
                      className="text-[10px] text-text-secondary hover:underline cursor-pointer"
                    >
                      {t('clear_all')}
                    </button>
                  </div>
                  
                  {/* Two tabs */}
                  <div className="flex border-b border-border-subtle mb-3">
                    <button
                      type="button"
                      onClick={() => {
                        setLocationTab('country');
                        setLocationSearch('');
                      }}
                      className={`flex-1 text-center pb-1.5 text-[11px] font-bold border-b-2 cursor-pointer transition-all ${
                        locationTab === 'country'
                          ? 'border-visa-blue text-visa-blue font-extrabold'
                          : 'border-transparent text-text-secondary hover:text-visa-blue'
                      }`}
                    >
                      {t('by_country_tab')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLocationTab('region');
                        setLocationSearch('');
                      }}
                      className={`flex-1 text-center pb-1.5 text-[11px] font-bold border-b-2 cursor-pointer transition-all ${
                        locationTab === 'region'
                          ? 'border-visa-blue text-visa-blue font-extrabold'
                          : 'border-transparent text-text-secondary hover:text-visa-blue'
                      }`}
                    >
                      {t('by_region_tab')}
                    </button>
                  </div>

                  {/* Search field inside the location dropdown */}
                  <div className="relative mb-3">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 pointer-events-none">
                      <span className="material-symbols-outlined text-text-secondary text-base">search</span>
                    </span>
                    <input
                      type="text"
                      placeholder={locationTab === 'country' ? t('search_countries_placeholder') : t('search_regions_placeholder')}
                      value={locationSearch}
                      onChange={(e) => setLocationSearch(e.target.value)}
                      className="w-full pl-8 pr-7 py-1.5 bg-surface-neutral border border-border-subtle rounded text-xs focus:outline-hidden focus:ring-1 focus:ring-visa-blue focus:border-visa-blue"
                    />
                    {locationSearch && (
                      <button
                        type="button"
                        onClick={() => setLocationSearch('')}
                        className="absolute inset-y-0 right-0 flex items-center pr-2 text-text-secondary hover:text-visa-blue cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                    )}
                  </div>

                  {locationTab === 'country' ? (
                    <div className="max-h-48 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                      {filteredCountriesByRegion.filter(c => c.toLowerCase().includes(locationSearch.toLowerCase())).length > 0 ? (
                        filteredCountriesByRegion.filter(c => c.toLowerCase().includes(locationSearch.toLowerCase())).map((country) => {
                          const count = INITIAL_JOBS.filter(j => j.country === country).length;
                          return (
                            <label key={country} className="flex items-center justify-between text-xs text-on-surface cursor-pointer select-none hover:bg-surface-neutral/50 p-1 rounded">
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={selectedLocations.includes(country)}
                                  onChange={() => toggleLocation(country)}
                                  className="rounded border-border-subtle text-visa-blue focus:ring-visa-blue cursor-pointer"
                                />
                                <span>{country}</span>
                              </div>
                              <span className="text-[10px] text-text-secondary bg-surface-neutral px-1.5 py-0.5 rounded-full">{count}</span>
                            </label>
                          );
                        })
                      ) : (
                        <div className="text-center py-4 text-xs text-text-secondary">
                          {t('no_matching_countries')}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="max-h-48 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                      {REGIONS.filter(r => r.toLowerCase().includes(locationSearch.toLowerCase())).length > 0 ? (
                        REGIONS.filter(r => r.toLowerCase().includes(locationSearch.toLowerCase())).map((region) => {
                          const count = INITIAL_JOBS.filter(j => COUNTRY_TO_REGION[j.country] === region).length;
                          return (
                            <label key={region} className="flex items-center justify-between text-xs text-on-surface cursor-pointer select-none hover:bg-surface-neutral/50 p-1 rounded">
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={selectedRegions.includes(region)}
                                  onChange={() => toggleRegion(region)}
                                  className="rounded border-border-subtle text-visa-blue focus:ring-visa-blue cursor-pointer"
                                />
                                <span>{region}</span>
                              </div>
                              <span className="text-[10px] text-text-secondary bg-surface-neutral px-1.5 py-0.5 rounded-full">{count}</span>
                            </label>
                          );
                        })
                      ) : (
                        <div className="text-center py-4 text-xs text-text-secondary">
                          {t('no_matching_regions')}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Time Type Filter Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveModal(activeModal === 'timeType' ? null : 'timeType')}
                className={`w-full bg-white border px-4 py-2.5 flex justify-between items-center rounded text-xs font-semibold cursor-pointer transition-all ${
                  selectedTimeTypes.length > 0
                    ? 'border-visa-blue text-visa-blue bg-visa-blue/5'
                    : 'border-border-subtle text-text-secondary hover:border-visa-blue'
                }`}
                id="filter-time-btn"
              >
                <span>
                  {t('filter_time_type')} {selectedTimeTypes.length > 0 ? `(${selectedTimeTypes.length})` : ''}
                </span>
                <span className="material-symbols-outlined text-outline">expand_more</span>
              </button>
              {activeModal === 'timeType' && (
                <div className="absolute left-0 mt-2 w-56 bg-white border border-border-subtle rounded-md shadow-lg z-30 p-4 animate-fade-in">
                  <div className="flex justify-between items-center pb-2 mb-2 border-b border-border-subtle">
                    <span className="font-bold text-xs text-visa-blue">{t('filter_time_type')}</span>
                    <button onClick={() => setSelectedTimeTypes([])} className="text-[10px] text-text-secondary hover:underline">
                      {t('clear_all')}
                    </button>
                  </div>
                  <div className="space-y-2">
                    {TIME_TYPES.map((type) => (
                      <label key={type} className="flex items-center gap-2 text-xs text-on-surface cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={selectedTimeTypes.includes(type)}
                          onChange={() => toggleTimeType(type)}
                          className="rounded border-border-subtle text-visa-blue focus:ring-visa-blue"
                        />
                        {type}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Workplace Type Filter Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveModal(activeModal === 'workplaceType' ? null : 'workplaceType')}
                className={`w-full bg-white border px-4 py-2.5 flex justify-between items-center rounded text-xs font-semibold cursor-pointer transition-all ${
                  selectedWorkplaceTypes.length > 0
                    ? 'border-visa-blue text-visa-blue bg-visa-blue/5'
                    : 'border-border-subtle text-text-secondary hover:border-visa-blue'
                }`}
                id="filter-workplace-btn"
              >
                <span>
                  {t('filter_workplace_type')} {selectedWorkplaceTypes.length > 0 ? `(${selectedWorkplaceTypes.length})` : ''}
                </span>
                <span className="material-symbols-outlined text-outline">expand_more</span>
              </button>
              {activeModal === 'workplaceType' && (
                <div className="absolute left-0 mt-2 w-56 bg-white border border-border-subtle rounded-md shadow-lg z-30 p-4 animate-fade-in">
                  <div className="flex justify-between items-center pb-2 mb-2 border-b border-border-subtle">
                    <span className="font-bold text-xs text-visa-blue">{t('filter_workplace_type')}</span>
                    <button onClick={() => setSelectedWorkplaceTypes([])} className="text-[10px] text-text-secondary hover:underline">
                      {t('clear_all')}
                    </button>
                  </div>
                  <div className="space-y-2">
                    {WORKPLACE_TYPES.map((type) => (
                      <label key={type} className="flex items-center gap-2 text-xs text-on-surface cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={selectedWorkplaceTypes.includes(type)}
                          onChange={() => toggleWorkplaceType(type)}
                          className="rounded border-border-subtle text-visa-blue focus:ring-visa-blue"
                        />
                        {type}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Clear All Actions */}
            <button
              onClick={clearAllFilters}
              className="bg-surface-neutral border border-border-subtle px-4 py-2.5 flex justify-center items-center gap-2 rounded text-xs font-semibold text-text-secondary hover:border-visa-blue hover:text-visa-blue transition-all cursor-pointer"
              id="filter-clear-all-btn"
            >
              <span className="material-symbols-outlined text-sm">filter_alt_off</span>
              {t('clear_all')}
            </button>
          </div>
        </div>

        {/* Content Layout */}
        <div className="space-y-6">
          {/* Main Job Listings Well */}
          <div className="space-y-6">
            {/* Header statistics */}
            <div className="flex justify-between items-center pb-4 border-b border-border-subtle">
              <h2 className="font-headline text-lg md:text-xl text-visa-blue font-bold">
                {t('showing_jobs', { count: filteredJobs.length })}
              </h2>
              <div className="flex items-center gap-3">
                <span className="text-xs text-text-secondary">Show:</span>
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="bg-surface-neutral border-0 rounded px-3 py-1.5 text-xs text-visa-blue font-semibold focus:ring-1 focus:ring-visa-blue cursor-pointer"
                  id="page-size-selector"
                >
                  <option value={6}>6</option>
                  <option value={9}>9</option>
                  <option value={15}>15</option>
                  <option value={30}>30</option>
                </select>
              </div>
            </div>

            {/* Job Grid */}
            {paginatedJobs.length > 0 ? (
              <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
                {paginatedJobs.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className="bg-white border border-border-subtle p-5 rounded-lg hover:border-visa-blue hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
                    id={`job-card-${job.id}`}
                  >
                    <div className="mb-4">
                      <h3 className="font-title text-base text-visa-blue font-bold mb-1 group-hover:underline">
                        {job.title}
                      </h3>
                      <p className="text-xs text-text-secondary flex items-center gap-1 mb-2">
                        <span className="material-symbols-outlined text-sm text-[#767682]">location_on</span>
                        {job.location}
                      </p>
                      <div className="flex gap-2">
                        <span className="inline-block bg-surface-neutral text-visa-blue text-[10px] font-bold px-2.5 py-1 rounded">
                          {job.timeType}
                        </span>
                        <span className="inline-block bg-visa-gold/10 text-visa-blue text-[10px] font-bold px-2.5 py-1 rounded">
                          {job.workplaceType}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 text-text-secondary border-t border-border-subtle/50 pt-3 mt-3">
                      <div className="flex items-center gap-1.5 text-[11px]">
                        <span className="material-symbols-outlined text-xs">calendar_today</span>
                        <span>{job.posted}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px]">
                        <span className="material-symbols-outlined text-xs">tag</span>
                        <span>{job.refCode}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-border-subtle p-12 text-center rounded-lg shadow-2xs">
                <span className="material-symbols-outlined text-4xl text-text-secondary/50 mb-3">search_off</span>
                <h4 className="font-bold text-visa-blue text-base">{t('no_jobs_found')}</h4>
                <button
                  onClick={clearAllFilters}
                  className="mt-4 bg-visa-blue text-white px-5 py-2 rounded text-xs font-bold hover:bg-opacity-90 transition-all"
                >
                  {t('reset_all_filters')}
                </button>
              </div>
            )}

            {/* Pagination controls */}
            {totalPages > 1 && (
              <div className="pt-6 flex flex-col items-center gap-3">
                <div className="flex gap-1.5">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="w-9 h-9 flex items-center justify-center rounded border border-border-subtle hover:border-visa-blue text-text-secondary hover:text-visa-blue transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Previous Page"
                  >
                    <span className="material-symbols-outlined text-base">chevron_left</span>
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => {
                    const pageNo = i + 1;
                    return (
                      <button
                        key={pageNo}
                        onClick={() => setCurrentPage(pageNo)}
                        className={`w-9 h-9 flex items-center justify-center rounded font-semibold text-xs transition-all ${
                          currentPage === pageNo
                            ? 'bg-visa-blue text-white font-bold'
                            : 'border border-border-subtle hover:border-visa-blue text-text-secondary hover:text-visa-blue'
                        }`}
                      >
                        {pageNo}
                      </button>
                    );
                  })}
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="w-9 h-9 flex items-center justify-center rounded border border-border-subtle hover:border-visa-blue text-text-secondary hover:text-visa-blue transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Next Page"
                  >
                    <span className="material-symbols-outlined text-base">chevron_right</span>
                  </button>
                </div>
                <p className="text-xs text-text-secondary">
                  Showing {(currentPage - 1) * pageSize + 1} -{' '}
                  {Math.min(currentPage * pageSize, filteredJobs.length)} of {filteredJobs.length} jobs
                </p>
              </div>
            )}
          </div>

          {/* Promo Section: Side-by-Side Horizontal Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 mt-4">
            {/* Why Work at Visa */}
            <div className="bg-white border border-border-subtle rounded-lg p-4 flex flex-col sm:flex-row gap-4 items-center">
              <div className="w-full sm:w-1/3 aspect-video sm:aspect-square rounded overflow-hidden bg-surface-neutral shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJwPYne5l7FnbQkxzBgNP3JRf0ByID7oMZ1ZtOnBsOEsM7AqFmH0McitIIDtSdBsk9Swt4rwTkVB1NHuzTTYRrqH2gvaBrETrwGYEbIvTkl4EipenoMhMttMrlMmYpspCtyVK_Wg_1yrmNiVapXsWJ0HoloQ1Re00wbwe8M7k49frHk6MUvB9Hl8E_Y6mNnKHNNzWdEBPeHez4rsyr2aTO3hfESDPsdH6gJmrzh46XqRWasFW4v4YXaw"
                  alt="A diverse team collaborating in a bright modern office environment"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-grow flex flex-col justify-between h-full">
                <div>
                  <h4 className="font-title text-sm text-visa-blue font-bold mb-1">{t('nav_why_work')}</h4>
                  <p className="text-[11px] text-text-secondary leading-relaxed mb-2">
                    If you thrive on rapid growth and enjoy working alongside positive, driven teammates, you'll feel right at home here.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => onViewChange('why-work')}
                    className="text-visa-blue text-[11px] font-bold flex items-center gap-0.5 hover:underline"
                    id="sidebar-why-work-read-more"
                  >
                    {t('learn_more')}
                    <span className="material-symbols-outlined text-sm">expand_more</span>
                  </button>
                  <button
                    onClick={() => onViewChange('submit-interest')}
                    className="text-visa-blue bg-visa-gold/20 text-[11px] font-extrabold px-2.5 py-1 rounded hover:bg-visa-gold/30 transition-all cursor-pointer"
                    id="why-work-box-submit-interest-btn"
                  >
                    {t('nav_submit_interest')}
                  </button>
                </div>
              </div>
            </div>

            {/* Recruiting Process Promo */}
            <div className="bg-white border border-border-subtle rounded-lg p-4 flex flex-col sm:flex-row gap-4 items-center">
              <div className="w-full sm:w-1/3 aspect-video sm:aspect-square rounded overflow-hidden bg-surface-neutral shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA91zuJ5yPkqGON7dUwArEb-6DVmq4yZJS2yFDobsnI_tXq_BOUDsWajlnquXR39ZKVboGYubzrZtTQTtUzU39xe_lx3aOVlrhJp6BZCTxkj8grSGfQ_WvZQS90uCVR3uEzaEjr7J2K7lVJwP0fzUPK1CgIM-eNVZujBoUWcHXABc_A6heuUYkkQHqAuaFXZMVNx5rRuQdj9W-vBlLWjnIlPRKn676OtQ0_s688uIqqsi8lBbCl-9-mEA"
                  alt="Interview setting showing institutional trust and clarity"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-grow flex flex-col justify-between h-full">
                <div>
                  <h4 className="font-title text-sm text-visa-blue font-bold mb-1">{t('nav_recruiting')}</h4>
                  <p className="text-[11px] text-text-secondary leading-relaxed mb-2">
                    Learn more about life at Visa, explore our hiring process, and get first-hand preparation checklists.
                  </p>
                </div>
                <button
                  onClick={() => onViewChange('recruiting')}
                  className="text-visa-blue text-[11px] font-bold flex items-center gap-0.5 hover:underline w-fit"
                  id="sidebar-recruiting-explore-btn"
                >
                  Explore Guides
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="bg-surface-neutral py-10 border-t border-border-subtle mt-6">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-headline text-lg md:text-xl text-visa-blue font-bold mb-4">About Us</h2>
            <p className="text-sm text-text-secondary mb-5 leading-relaxed">
              At Visa, we are driven by a common purpose — to uplift everyone, everywhere by being the best way to pay and be paid. Our evolving technology keeps us at the heart of the digital economy, connecting people to 80+ million merchant locations and thousands of financial institutions in 200+ countries and territories.
            </p>
            <button
              onClick={() => onViewChange('why-work')}
              className="text-visa-blue text-xs font-bold flex items-center gap-1.5 group hover:underline"
              id="about-global-impact-btn"
            >
              Our Global Impact
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* High-Fidelity Job Application overlay Drawer */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex justify-end" id="job-detail-drawer">
          {/* Backdrop */}
          <div
            onClick={() => {
              if (!isApplying && !applySuccess) setSelectedJob(null);
            }}
            className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          ></div>

          {/* Drawer content */}
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 animate-fade-in">
            {/* Header */}
            <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-surface-neutral">
              <div>
                <span className="text-[10px] bg-visa-blue/10 text-visa-blue font-bold px-2.5 py-1 rounded">
                  {selectedJob.department}
                </span>
                <h3 className="font-headline text-lg text-visa-blue font-bold mt-2">{selectedJob.title}</h3>
                <p className="text-xs text-text-secondary mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {selectedJob.location} • {selectedJob.timeType} • {selectedJob.workplaceType}
                </p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-text-secondary hover:text-visa-blue p-1 rounded-full hover:bg-black/5"
                aria-label="Close"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Description & Form Body */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {applySuccess ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-10 animate-fade-in" id="apply-success-alert">
                  <span className="material-symbols-outlined text-green-600 text-5xl mb-4">check_circle</span>
                  <h4 className="font-bold text-visa-blue text-lg">{t('profile_submitted_title')}</h4>
                  <p className="text-sm text-text-secondary max-w-sm mt-2 leading-relaxed">
                    {t('apply_success_message')}
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <h4 className="font-bold text-sm text-visa-blue mb-2">{t('job_description')}</h4>
                    <p className="text-xs text-text-secondary leading-relaxed bg-surface-neutral p-4 rounded border border-border-subtle">
                      {selectedJob.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-visa-blue mb-2">Requirements & Expectations</h4>
                    <ul className="list-disc pl-4 text-xs text-text-secondary space-y-1.5 leading-relaxed">
                      <li>Bachelors or Masters degree in relevant discipline or equivalent corporate workspace experience.</li>
                      <li>Ability to operate effectively in a fast-paced global financial technology environment.</li>
                      <li>Strong commitment to digital security, high-performance computing, and accessible user flows.</li>
                      <li>Cross-functional communication and eagerness to learn from mentors and guides.</li>
                    </ul>
                  </div>

                  <form onSubmit={handleApplySubmit} className="border-t border-border-subtle pt-6 space-y-4">
                    <h4 className="font-bold text-sm text-visa-blue mb-1 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-base">person</span>
                      Quick Apply Form
                    </h4>

                    {/* Pre-populate status info */}
                    {isSignedIn ? (
                      <div className="bg-green-50 border border-green-200 text-green-700 rounded-md p-2.5 flex items-center gap-2 mb-3 animate-fade-in text-[11px]">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        <span>Pre-filled from your signed-in <strong>Candidate Profile</strong>.</span>
                      </div>
                    ) : (
                      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-md p-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3 animate-fade-in text-[11px]">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm text-yellow-600">lightbulb</span>
                          <span>Sign in to auto-fill these fields from your candidate profile.</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => signIn('tester1@test.com', 'test1')}
                          className="text-[10px] bg-visa-blue text-white px-2 py-1 rounded font-bold hover:bg-opacity-95 self-start sm:self-center cursor-pointer transition-all active:scale-95 whitespace-nowrap"
                        >
                          Auto Sign In
                        </button>
                      </div>
                    )}

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-visa-blue font-semibold" htmlFor="apply_name">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={applyForm.name}
                        onChange={(e) => setApplyForm({ ...applyForm, name: e.target.value })}
                        className="bg-surface-neutral border border-border-subtle p-2.5 text-xs rounded focus:outline-hidden focus:border-visa-blue"
                        placeholder="John Doe"
                        id="apply_name"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-visa-blue font-semibold" htmlFor="apply_email">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={applyForm.email}
                        onChange={(e) => setApplyForm({ ...applyForm, email: e.target.value })}
                        className="bg-surface-neutral border border-border-subtle p-2.5 text-xs rounded focus:outline-hidden focus:border-visa-blue"
                        placeholder="john.doe@example.com"
                        id="apply_email"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-visa-blue font-semibold" htmlFor="apply_resume">
                        Resume Paste or URL
                      </label>
                      <textarea
                        required
                        value={applyForm.resume}
                        onChange={(e) => setApplyForm({ ...applyForm, resume: e.target.value })}
                        className="bg-surface-neutral border border-border-subtle p-2.5 text-xs rounded focus:outline-hidden focus:border-visa-blue min-h-[80px]"
                        placeholder="Paste resume content, Cover letter text, or portfolio link..."
                        id="apply_resume"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={isApplying}
                      className="w-full bg-visa-gold text-visa-blue font-bold py-3 text-xs rounded-lg hover:bg-yellow-400 active:scale-95 transition-all flex items-center justify-center gap-2"
                      id="apply-form-submit"
                    >
                      {isApplying ? (
                        <>
                          <span className="animate-spin material-symbols-outlined text-base">progress_activity</span>
                          Submitting Application...
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-sm">send</span>
                          Submit My Application
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

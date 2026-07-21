import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import JobsView from './components/JobsView';
import WhyWorkView from './components/WhyWorkView';
import SubmitInterestView from './components/SubmitInterestView';
import EEOView from './components/EEOView';
import RecruitingView from './components/RecruitingView';
import ProfileView from './components/ProfileView';
import DisqusSection from './components/DisqusSection';
import { ViewType } from './types';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('jobs');
  const { t } = useLanguage();

  // When view changes, scroll smoothly to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  // Handle view rendering
  const renderActiveView = () => {
    switch (activeView) {
      case 'jobs':
        return <JobsView onViewChange={setActiveView} />;
      case 'why-work':
        return <WhyWorkView onViewChange={setActiveView} />;
      case 'submit-interest':
        return <SubmitInterestView />;
      case 'eeo':
        return <EEOView />;
      case 'recruiting':
        return <RecruitingView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <JobsView onViewChange={setActiveView} />;
    }
  };

  // Get active view title for Disqus metadata
  const getViewTitle = () => {
    switch (activeView) {
      case 'jobs':
        return t('nav_search_jobs');
      case 'why-work':
        return t('nav_why_work');
      case 'submit-interest':
        return t('nav_submit_interest');
      case 'eeo':
        return t('nav_eeo');
      case 'recruiting':
        return t('nav_recruiting');
      case 'profile':
        return t('nav_profile') || 'My Profile';
      default:
        return 'Visa Careers';
    }
  };

  // Common Discussion config for synchronized discussion threads across all views
  const commonDisqusConfig = {
    id: 'visa-careers-portal-common-discussion',
    title: t('comments_title'),
    url: 'https://visa-careers-replica.com/discussion-embed-thread',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf8ff]" id="app-root">
      {/* Persistent Navigation Header */}
      <Header 
        activeView={activeView} 
        onViewChange={setActiveView} 
      />

      {/* Main View Container */}
      <main className="flex-grow">
        {renderActiveView()}
      </main>

      {/* Synchronized Disqus Comment Section at the bottom of each page/view */}
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10 pb-12">
        <DisqusSection
          id={commonDisqusConfig.id}
          title={commonDisqusConfig.title}
          url={commonDisqusConfig.url}
        />
      </div>

      {/* Sticky Footer */}
      <Footer />
    </div>
  );
}

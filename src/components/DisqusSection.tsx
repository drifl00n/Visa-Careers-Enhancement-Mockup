import React from 'react';
// @ts-ignore
import { DiscussionEmbed } from 'disqus-react';
import { useLanguage } from '../context/LanguageContext';

interface DisqusSectionProps {
  id: string;
  title: string;
  url: string;
}

export default function DisqusSection({ id, title, url }: DisqusSectionProps) {
  const { t, language } = useLanguage();

  // Map to Disqus language codes: 'en', 'zh', 'de'
  const disqusLanguage = language.startsWith('zh') ? 'zh' : language.startsWith('de') ? 'de' : 'en';

  return (
    <div className="w-full bg-white border border-border-subtle p-6 md:p-8 rounded-lg shadow-xs mt-12 animate-fade-in" id={`disqus-section-${id}`}>
      <div className="border-b border-border-subtle pb-4 mb-6">
        <h3 className="font-headline text-xl text-visa-blue font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-visa-blue">forum</span>
          {t('comments_title')}
        </h3>
        <p className="text-sm text-text-secondary mt-1">
          {t('comments_subtitle')}
        </p>
      </div>
      <div className="min-h-[250px]">
        <DiscussionEmbed
          shortname="nyt-replica"
          config={{
            url: url,
            identifier: id,
            title: title,
            language: disqusLanguage,
          }}
        />
      </div>
    </div>
  );
}

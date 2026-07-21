export type Language = 'en-US' | 'en-GB' | 'zh-CN' | 'de-DE';

export interface LanguageConfig {
  code: Language;
  name: string;
  flag: string;
}

export const LANGUAGES: LanguageConfig[] = [
  { code: 'en-US', name: 'US English', flag: '🇺🇸' },
  { code: 'en-GB', name: 'UK English', flag: '🇬🇧' },
  { code: 'zh-CN', name: 'Chinese', flag: '🇨🇳' },
  { code: 'de-DE', name: 'German', flag: '🇩🇪' },
];

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  'en-US': {
    // Navigation
    'nav_why_work': 'Why Work at Visa',
    'nav_search_jobs': 'Search for Jobs',
    'nav_submit_interest': 'Submit Interest',
    'nav_recruiting': 'Recruiting Process',
    'nav_eeo': 'EEO',
    'sign_in': 'Sign In',
    'sign_out': 'Sign Out',
    'active_user': 'Active User',

    // Hero / Header / Subtitle
    'hero_title': 'Find your next career at Visa',
    'hero_subtitle': 'Help us build a connected, inclusive economy that empowers everyone, everywhere.',
    'search_keyword_placeholder': 'Search by keyword, department, or job role...',
    'search_button': 'Search',
    'search_jobs_title': 'Search for Jobs',

    // Filters
    'filter_location': 'Location',
    'filter_time_type': 'Time Type',
    'filter_workplace_type': 'Workplace Type',
    'filter_by_location_title': 'Filter by Location',
    'by_country_tab': 'By Country',
    'by_region_tab': 'By Region',
    'clear_all': 'Clear All',
    'no_matching_countries': 'No matching countries found',
    'no_matching_regions': 'No matching regions found',
    'search_countries_placeholder': 'Search countries...',
    'search_regions_placeholder': 'Search regions...',
    'active_filters': 'Active Filters:',
    'reset_all_filters': 'Reset All Filters',
    'showing_jobs': 'Showing {count} jobs',
    'no_jobs_found': 'No jobs match your selected search filters.',

    // Job details
    'posted': 'Posted',
    'ref_code': 'Ref Code',
    'apply_now': 'Apply Now',
    'share_job': 'Share Job',
    'job_description': 'Job Description',
    'time_type': 'Time Type',
    'workplace_type': 'Workplace Type',
    'department': 'Department',
    'back_to_search': 'Back to Search',
    'copy_link_success': 'Job link copied to clipboard!',
    'apply_success_message': 'Thank you! Your interest has been submitted for this position.',

    // Why Work View
    'why_work_title': 'Work Worth Doing',
    'why_work_subtitle': 'At Visa, your work has the power to connect the world, solve global commerce problems, and make a real-world difference.',
    'benefits_title': 'Global Benefits Built for You',
    'benefits_subtitle': 'We support our teams with competitive health plans, financial security programs, and career growth opportunities.',
    'growth_title': 'Career Growth & Rotational Schemes',
    'growth_desc_1': 'We believe in investing in our talent. Our custom Global Rotation Scheme allows young engineers and graduates to experience three distinct engineering divisions over 18 months, finding their perfect technical alignment.',
    'growth_desc_2': 'Coupled with 100% Tuition Reimbursement for approved computer science and MBA degrees, Visa ensures you stay at the forefront of the technological landscape.',
    'tuition_badge': 'Tuition Assistance',
    'rotation_badge': 'Rotation Scheme',
    'learn_more': 'Learn More',

    // Submit Interest
    'interest_title': 'Join Visa Talent Community',
    'interest_subtitle': 'Don\'t see the perfect role yet? Submit your interest to be notified when matching positions open.',
    'first_name': 'First Name',
    'last_name': 'Last Name',
    'full_name': 'Full Name',
    'email_address': 'Email Address',
    'academic_level': 'Academic Level',
    'interest_areas': 'Areas of Interest',
    'current_country_residence': 'Current Country of Residence',
    'countries_of_interest': 'Country of Interest',
    'roles_looking_for': 'What roles are you looking for?',
    'short_bio_why_visa': 'Short Bio / Why Visa?',
    'resume_upload': 'Upload Resume',
    'resume_tip': 'Drag and drop your file here, or click to upload. Supports PDF, DOCX (Max 5MB)',
    'cover_letter': 'Cover Letter / Optional Message',
    'cover_letter_placeholder': 'Tell us why you are passionate about joining Visa...',
    'submit_interest_button': 'Register My Profile',
    'submitting': 'Registering Profile...',
    'profile_submitted_title': 'Profile Submitted!',
    'profile_submitted_desc': 'Thank you for joining our talent community. We will review your profile and reach out when matching opportunities arise.',
    'receive_updates': 'Yes, email me about future openings, hiring resources, and career news.',
    'uploaded_file': 'Uploaded file',
    'remove_file': 'Remove file',
    'validation_error_all_fields': 'Please fill in all compulsory fields marked with a red *',

    // Recruiting Process
    'recruiting_title': 'Our Global Recruiting Process',
    'recruiting_subtitle': 'We aim to make our hiring process as transparent, fair, and welcoming as possible. Here is what you can expect.',
    'recruiting_tip_title': 'Visa Interview Tips',
    'tip_1_title': 'Understand Our Core Tech',
    'tip_1_desc': 'Familiarize yourself with digital payments architecture, ledger technologies, and high-performance network engineering.',
    'tip_2_title': 'Highlight Your Problem Solving',
    'tip_2_desc': 'We focus heavily on system architecture design, data structures, and algorithms. Explain your trade-offs clearly.',

    // EEO
    'eeo_title': 'Equal Employment Opportunity at Visa',
    'eeo_subtitle': 'Visa is an Equal Opportunity Employer and is committed to diversity, equity, and absolute inclusion in all of our global offices.',
    'eeo_policy_title': 'Our Comprehensive Policy Statement',
    'eeo_desc_1': 'Visa recruits, employs, trains, compensates, and promotes regardless of race, religion, color, national origin, sex, disability, age, veteran status, and other protected status as required by applicable law.',
    'eeo_desc_2': 'We strive to maintain a work environment that is completely free of harassment, bias, and discrimination, where every individual feels psychologically safe and fully empowered to do their best work.',

    // Disqus
    'comments_title': 'Portal Discussions & Q&A',
    'comments_subtitle': 'Ask questions, share advice, and connect with other applicants and our recruitment team below.'
  },
  'en-GB': {
    // Navigation
    'nav_why_work': 'Why Work at Visa',
    'nav_search_jobs': 'Search for Jobs',
    'nav_submit_interest': 'Register Interest',
    'nav_recruiting': 'Recruitment Process',
    'nav_eeo': 'Equal Opportunities',
    'sign_in': 'Sign In',
    'sign_out': 'Sign Out',
    'active_user': 'Active User',

    // Hero / Header / Subtitle
    'hero_title': 'Find your next career at Visa',
    'hero_subtitle': 'Help us build a connected, inclusive economy that empowers everyone, everywhere.',
    'search_keyword_placeholder': 'Search by keyword, department, or job role...',
    'search_button': 'Search',
    'search_jobs_title': 'Search for Jobs',

    // Filters
    'filter_location': 'Location',
    'filter_time_type': 'Time Type',
    'filter_workplace_type': 'Workplace Type',
    'filter_by_location_title': 'Filter by Location',
    'by_country_tab': 'By Country',
    'by_region_tab': 'By Region',
    'clear_all': 'Clear All',
    'no_matching_countries': 'No matching countries found',
    'no_matching_regions': 'No matching regions found',
    'search_countries_placeholder': 'Search countries...',
    'search_regions_placeholder': 'Search regions...',
    'active_filters': 'Active Filters:',
    'reset_all_filters': 'Reset All Filters',
    'showing_jobs': 'Showing {count} jobs',
    'no_jobs_found': 'No jobs match your selected search filters.',

    // Job details
    'posted': 'Posted',
    'ref_code': 'Ref Code',
    'apply_now': 'Apply Now',
    'share_job': 'Share Job',
    'job_description': 'Job Description',
    'time_type': 'Time Type',
    'workplace_type': 'Workplace Type',
    'department': 'Department',
    'back_to_search': 'Back to Search',
    'copy_link_success': 'Job link copied to clipboard!',
    'apply_success_message': 'Thank you! Your interest has been submitted for this position.',

    // Why Work View
    'why_work_title': 'Work Worth Doing',
    'why_work_subtitle': 'At Visa, your work has the power to connect the world, solve global commerce problems, and make a real-world difference.',
    'benefits_title': 'Global Benefits Built for You',
    'benefits_subtitle': 'We support our teams with competitive health plans, financial security programmes, and career growth opportunities.',
    'growth_title': 'Career Growth & Rotational Schemes',
    'growth_desc_1': 'We believe in investing in our talent. Our custom Global Rotation Scheme allows young engineers and graduates to experience three distinct engineering divisions over 18 months, finding their perfect technical alignment.',
    'growth_desc_2': 'Coupled with 100% Tuition Reimbursement for approved computer science and MBA degrees, Visa ensures you stay at the forefront of the technological landscape.',
    'tuition_badge': 'Tuition Assistance',
    'rotation_badge': 'Rotation Scheme',
    'learn_more': 'Learn More',

    // Submit Interest
    'interest_title': 'Join Visa Talent Community',
    'interest_subtitle': 'Don\'t see the perfect role yet? Register your interest to be notified when matching positions open.',
    'first_name': 'First Name',
    'last_name': 'Surname',
    'full_name': 'Full Name',
    'email_address': 'Email Address',
    'academic_level': 'Academic Level',
    'interest_areas': 'Areas of Interest',
    'current_country_residence': 'Current Country of Residence',
    'countries_of_interest': 'Country of Interest',
    'roles_looking_for': 'What roles are you looking for?',
    'short_bio_why_visa': 'Short Bio / Why Visa?',
    'resume_upload': 'Upload CV',
    'resume_tip': 'Drag and drop your file here, or click to upload. Supports PDF, DOCX (Max 5MB)',
    'cover_letter': 'Covering Letter / Optional Message',
    'cover_letter_placeholder': 'Tell us why you are passionate about joining Visa...',
    'submit_interest_button': 'Register My Profile',
    'submitting': 'Registering Profile...',
    'profile_submitted_title': 'Profile Submitted!',
    'profile_submitted_desc': 'Thank you for joining our talent community. We will review your profile and reach out when matching opportunities arise.',
    'receive_updates': 'Yes, email me about future openings, hiring resources, and career news.',
    'uploaded_file': 'Uploaded file',
    'remove_file': 'Remove file',
    'validation_error_all_fields': 'Please fill in all compulsory fields marked with a red *',

    // Recruiting Process
    'recruiting_title': 'Our Global Recruitment Process',
    'recruiting_subtitle': 'We aim to make our hiring process as transparent, fair, and welcoming as possible. Here is what you can expect.',
    'recruiting_tip_title': 'Visa Interview Tips',
    'tip_1_title': 'Understand Our Core Tech',
    'tip_1_desc': 'Familiarise yourself with digital payments architecture, ledger technologies, and high-performance network engineering.',
    'tip_2_title': 'Highlight Your Problem Solving',
    'tip_2_desc': 'We focus heavily on system architecture design, data structures, and algorithms. Explain your trade-offs clearly.',

    // EEO
    'eeo_title': 'Equal Opportunity at Visa',
    'eeo_subtitle': 'Visa is an Equal Opportunity Employer and is committed to diversity, equity, and absolute inclusion in all of our global offices.',
    'eeo_policy_title': 'Our Comprehensive Policy Statement',
    'eeo_desc_1': 'Visa recruits, employs, trains, compensates, and promotes regardless of race, religion, colour, national origin, sex, disability, age, veteran status, and other protected status as required by applicable law.',
    'eeo_desc_2': 'We strive to maintain a work environment that is completely free of harassment, bias, and discrimination, where every individual feels psychologically safe and fully empowered to do their best work.',

    // Disqus
    'comments_title': 'Portal Discussions & Q&A',
    'comments_subtitle': 'Ask questions, share advice, and connect with other applicants and our recruitment team below.'
  },
  'zh-CN': {
    // Navigation
    'nav_why_work': '为什么选择Visa',
    'nav_search_jobs': '搜索职位',
    'nav_submit_interest': '提交意向',
    'nav_recruiting': '招聘流程',
    'nav_eeo': '平等就业机会',
    'sign_in': '登录',
    'sign_out': '退出登录',
    'active_user': '当前用户',

    // Hero / Header / Subtitle
    'hero_title': '在 Visa 开启您的下一段职业生涯',
    'hero_subtitle': '加入我们，构建一个连接世界、包容共赢的经济体，赋能每一个人、每一个角落。',
    'search_keyword_placeholder': '按关键字、部门或工作岗位搜索...',
    'search_button': '搜索',
    'search_jobs_title': '搜索职位',

    // Filters
    'filter_location': '工作地点',
    'filter_time_type': '工作性质',
    'filter_workplace_type': '办公模式',
    'filter_by_location_title': '按地点筛选',
    'by_country_tab': '按国家',
    'by_region_tab': '按地区',
    'clear_all': '清除全部',
    'no_matching_countries': '未找到匹配的国家',
    'no_matching_regions': '未找到匹配的地区',
    'search_countries_placeholder': '搜索国家...',
    'search_regions_placeholder': '搜索地区...',
    'active_filters': '已选筛选条件:',
    'reset_all_filters': '重置所有筛选',
    'showing_jobs': '显示 {count} 个职位',
    'no_jobs_found': '没有符合所选筛选条件的职位。',

    // Job details
    'posted': '发布时间',
    'ref_code': '职位编号',
    'apply_now': '立即申请',
    'share_job': '分享职位',
    'job_description': '职位描述',
    'time_type': '工作时间',
    'workplace_type': '工作模式',
    'department': '部门',
    'back_to_search': '返回搜索',
    'copy_link_success': '职位链接已复制到剪贴板！',
    'apply_success_message': '谢谢！您的申请意向已成功提交。',

    // Why Work View
    'why_work_title': '有价值的工作',
    'why_work_subtitle': '在 Visa，您的工作有能力连接世界，解决全球商业难题，并带来真正的社会影响力。',
    'benefits_title': '为您量身定制的全球福利',
    'benefits_subtitle': '我们通过极具竞争力的健康计划、财务保障项目和职业发展机会，全方位支持我们的团队。',
    'growth_title': '职业成长与轮岗计划',
    'growth_desc_1': '我们深信人才投资的力量。定制的“全球轮岗计划”允许年轻工程师和毕业生在 18 个月内体验三个截然不同的技术部门，帮助他们找到完美的技术契合点。',
    'growth_desc_2': '配合经批准的计算机科学及 MBA 学位的 100% 学费报销，Visa 确保您始终站在技术领域的最前沿。',
    'tuition_badge': '学费资助计划',
    'rotation_badge': '轮岗计划',
    'learn_more': '了解更多',

    // Submit Interest
    'interest_title': '加入 Visa 人才库',
    'interest_subtitle': '还没有找到心仪的职位？提交您的求职意向，在新职位发布时我们会第一时间通知您。',
    'first_name': '名字',
    'last_name': '姓氏',
    'full_name': '姓名',
    'email_address': '电子邮件地址',
    'academic_level': '学历程度',
    'interest_areas': '感兴趣的领域',
    'current_country_residence': '当前常住国家',
    'countries_of_interest': '期望工作的国家',
    'roles_looking_for': '你想寻找什么职位？',
    'short_bio_why_visa': '个人简介 / 为什么选择 Visa？',
    'resume_upload': '上传个人简历',
    'resume_tip': '将文件拖拽至此处，或点击上传。支持 PDF, DOCX (最大 5MB)',
    'cover_letter': '求职信 / 补充信息',
    'cover_letter_placeholder': '请告诉我们您为什么渴望加入 Visa...',
    'submit_interest_button': '注册我的档案',
    'submitting': '正在注册档案...',
    'profile_submitted_title': '档案已成功提交！',
    'profile_submitted_desc': '感谢您加入我们的人才社区。我们将仔细审阅您的档案，并在有匹配的机会时与您联系。',
    'receive_updates': '是的，请通过电子邮件向我发送未来的招聘职位、招聘资源和职业新闻。',
    'uploaded_file': '已上传文件',
    'remove_file': '删除文件',
    'validation_error_all_fields': '请填写所有标有红星 * 的必填字段',

    // Recruiting Process
    'recruiting_title': '我们的全球招聘流程',
    'recruiting_subtitle': '我们致力于让招聘流程尽可能透明、公平、热情。以下是您接下来的求职体验。',
    'recruiting_tip_title': 'Visa 面试小贴士',
    'tip_1_title': '理解我们的核心技术',
    'tip_1_desc': '熟悉数字支付架构、账本技术以及高性能网络工程。',
    'tip_2_title': '展现您解决问题的能力',
    'tip_2_desc': '我们非常重视系统架构设计、数据结构和算法。请清晰地阐述您的技术权衡。',

    // EEO
    'eeo_title': 'Visa 平等就业机会保障',
    'eeo_subtitle': 'Visa 是一家致力于平等就业机会的雇主，并在全球所有办事处竭诚促进多元、公平与绝对包容。',
    'eeo_policy_title': '我们的政策声明',
    'eeo_desc_1': 'Visa 在招聘、录用、培训、薪酬和晋升方面一律平等，不因种族、宗教、肤色、国籍、性别、残疾、年龄、退伍军人身份等受法律保护的特征而有所歧视。',
    'eeo_desc_2': '我们致力于维护一个没有任何骚扰、偏见和歧视的工作环境，确保每个人都感到心理安全，并被充分赋予以发挥其最大潜能。',

    // Disqus
    'comments_title': '门户讨论与答疑',
    'comments_subtitle': '请在下方提问、分享建议，与广大申请者及我们的招聘团队互动交流。'
  },
  'de-DE': {
    // Navigation
    'nav_why_work': 'Warum bei Visa arbeiten',
    'nav_search_jobs': 'Jobsuche',
    'nav_submit_interest': 'Interresse bekunden',
    'nav_recruiting': 'Bewerbungsprozess',
    'nav_eeo': 'Chancengleichheit',
    'sign_in': 'Einloggen',
    'sign_out': 'Ausloggen',
    'active_user': 'Aktiver Benutzer',

    // Hero / Header / Subtitle
    'hero_title': 'Finden Sie Ihre nächste Karriere bei Visa',
    'hero_subtitle': 'Helfen Sie uns, eine vernetzte, integrative Wirtschaft aufzubauen, die jeden überall stärkt.',
    'search_keyword_placeholder': 'Nach Stichwort, Abteilung oder Jobrolle suchen...',
    'search_button': 'Suchen',
    'search_jobs_title': 'Jobsuche',

    // Filters
    'filter_location': 'Standort',
    'filter_time_type': 'Arbeitszeit',
    'filter_workplace_type': 'Arbeitsmodell',
    'filter_by_location_title': 'Nach Standort filtern',
    'by_country_tab': 'Nach Land',
    'by_region_tab': 'Nach Region',
    'clear_all': 'Alle löschen',
    'no_matching_countries': 'Keine übereinstimmenden Länder gefunden',
    'no_matching_regions': 'Keine übereinstimmenden Regionen gefunden',
    'search_countries_placeholder': 'Länder suchen...',
    'search_regions_placeholder': 'Regionen suchen...',
    'active_filters': 'Aktive Filter:',
    'reset_all_filters': 'Alle Filter zurücksetzen',
    'showing_jobs': 'Zeige {count} Jobs',
    'no_jobs_found': 'Keine Jobs entsprechen den ausgewählten Suchfiltern.',

    // Job details
    'posted': 'Veröffentlicht',
    'ref_code': 'Referenzcode',
    'apply_now': 'Jetzt bewerben',
    'share_job': 'Job teilen',
    'job_description': 'Stellenbeschreibung',
    'time_type': 'Arbeitszeit',
    'workplace_type': 'Arbeitsmodell',
    'department': 'Abteilung',
    'back_to_search': 'Zurück zur Suche',
    'copy_link_success': 'Job-Link in Zwischenablage kopiert!',
    'apply_success_message': 'Vielen Dank! Ihr Interesse an dieser Position wurde übermittelt.',

    // Why Work View
    'why_work_title': 'Arbeit, die sich lohnt',
    'why_work_subtitle': 'Bei Visa hat Ihre Arbeit die Kraft, die Welt zu verbinden, globale Handelsherausforderungen zu lösen und einen echten Unterschied zu machen.',
    'benefits_title': 'Globale Vorteile, für Sie gemacht',
    'benefits_subtitle': 'Wir unterstützen unsere Teams mit wettbewerbsfähigen Krankenversicherungen, Finanzplanungsprogrammen und Karrierechancen.',
    'growth_title': 'Karrierewachstum & Rotationsprogramme',
    'growth_desc_1': 'Wir investieren in unsere Talente. Unser maßgeschneidertes Globales Rotationsprogramm ermöglicht es Nachwuchsingenieuren und Absolventen, innerhalb von 18 Monaten drei verschiedene technische Bereiche zu durchlaufen.',
    'growth_desc_2': 'Zusammen mit einer 100%igen Erstattung der Studiengebühren für anerkannte Informatik- und MBA-Studiengänge stellt Visa sicher, dass Sie an der Spitze der technologischen Entwicklung bleiben.',
    'tuition_badge': 'Studiengebührenhilfe',
    'rotation_badge': 'Rotationsprogramm',
    'learn_more': 'Mehr erfahren',

    // Submit Interest
    'interest_title': 'Treten Sie der Visa Talent Community bei',
    'interest_subtitle': 'Finden Sie noch nicht die perfekte Position? Reichen Sie Ihr Profil ein, um benachrichtigt zu werden, wenn passende Stellen frei werden.',
    'first_name': 'Vorname',
    'last_name': 'Nachname',
    'full_name': 'Vollständiger Name',
    'email_address': 'E-Mail-Adresse',
    'academic_level': 'Akademischer Grad',
    'interest_areas': 'Interessengebiete',
    'current_country_residence': 'Aktueller Wohnsitz',
    'countries_of_interest': 'Interessiertes Land',
    'roles_looking_for': 'Welche Rollen suchen Sie?',
    'short_bio_why_visa': 'Kurzbeschreibung / Warum Visa?',
    'resume_upload': 'Lebenslauf hochladen',
    'resume_tip': 'Ziehen Sie Ihre Datei hierher oder klicken Sie zum Hochladen. Unterstützt PDF, DOCX (Max 5MB)',
    'cover_letter': 'Anschreiben / Optionale Nachricht',
    'cover_letter_placeholder': 'Erzählen Sie uns, warum Sie sich für eine Karriere bei Visa begeistern...',
    'submit_interest_button': 'Registrieren Sie mein Profil',
    'submitting': 'Profil wird registriert...',
    'profile_submitted_title': 'Profil übermittelt!',
    'profile_submitted_desc': 'Vielen Dank für Ihre Registrierung in unserer Talent-Community. Wir werden Ihr Profil prüfen und uns mit Ihnen in Verbindung setzen, sobald sich passende Gelegenheiten ergeben.',
    'receive_updates': 'Ja, senden Sie mir E-Mails über zukünftige Stellenangebote, Einstellungsressourcen und Karrierenachrichten.',
    'uploaded_file': 'Hochgeladene Datei',
    'remove_file': 'Datei entfernen',
    'validation_error_all_fields': 'Bitte füllen Sie alle mit einem roten * gekennzeichneten Pflichtfelder aus',

    // Recruiting Process
    'recruiting_title': 'Unser globaler Bewerbungsprozess',
    'recruiting_subtitle': 'Wir möchten unseren Einstellungsprozess so transparent, fair und einladend wie möglich gestalten. Das erwartet Sie.',
    'recruiting_tip_title': 'Visa Interview Tipps',
    'tip_1_title': 'Unsere Kerntechnologie verstehen',
    'tip_1_desc': 'Machen Sie sich mit der digitalen Zahlungsarchitektur, Ledger-Technologien und leistungsstarker Netzwerktechnik vertraut.',
    'tip_2_title': 'Problemlösungskompetenz zeigen',
    'tip_2_desc': 'Wir legen großen Wert auf Systemarchitektur, Datenstrukturen und Algorithmen. Erklären Sie Ihre Entscheidungen klar.',

    // EEO
    'eeo_title': 'Chancengleichheit bei Visa',
    'eeo_subtitle': 'Visa ist ein Arbeitgeber, der Chancengleichheit fördert und sich der Vielfalt, Gleichberechtigung und absoluten Inklusion an all unseren weltweiten Standorten verpflichtet fühlt.',
    'eeo_policy_title': 'Unsere umfassende Richtlinienerklärung',
    'eeo_desc_1': 'Visa rekrutiert, beschäftigt, schult, entlohnt und fördert unabhängig von Rasse, Religion, Hautfarbe, nationaler Herkunft, Geschlecht, Behinderung, Alter, Veteranenstatus oder sonstigen gesetzlich geschützten Merkmalen.',
    'eeo_desc_2': 'Wir sind bestrebt, ein Arbeitsumfeld aufrechtzuerhalten, das völlig frei von Belästigung, Voreingenommenheit und Diskriminierung ist, in dem sich jeder psychologisch sicher fühlt und befähigt wird, sein Bestes zu geben.',

    // Disqus
    'comments_title': 'Portal-Diskussionen & Fragen',
    'comments_subtitle': 'Stellen Sie Fragen, teilen Sie Tipps und vernetzen Sie sich unten mit anderen Bewerbern und unserem Rekrutierungsteam.'
  }
};

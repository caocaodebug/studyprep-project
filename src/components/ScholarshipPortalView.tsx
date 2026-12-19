import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Reveal } from './Reveal';
import { MathText } from './MathText';
import scholarshipHeroImg from '../assets/images/scholarship_portal_preview_1796825848371.jpg';
import {
  Award,
  Sparkles,
  Globe2,
  Calendar,
  MapPin,
  Bell,
  BookOpen,
  Mic,
  FileText,
  Languages,
  Compass,
  Rocket,
  GraduationCap,
  CheckCircle2,
  Star,
  ArrowRight,
  Lock,
  Plane,
  ClipboardList,
  Target,
  TrendingUp,
} from 'lucide-react';

type ScholarshipPage = 'overview' | 'programs' | 'roadmap' | 'prep' | 'tracker';

interface ProgramSpec {
  id: string;
  country: string;
  flag: string;
  nameKm: string;
  nameEn: string;
  degree: string;
  coverage: string[];
  deadline: string;
  region: 'asia' | 'europe' | 'global';
  fullyFunded: boolean;
  descKm: string;
  descEn: string;
}

const PROGRAMS: ProgramSpec[] = [
  {
    id: 'mext',
    country: 'Japan',
    flag: '🇯🇵',
    nameKm: 'អាហារូបករណ៍រដ្ឋាភិបាលជប៉ុន MEXT',
    nameEn: 'Japanese Government (MEXT) Undergraduate',
    degree: 'Undergraduate',
    coverage: ['Full tuition', 'Monthly stipend ¥117,000', 'Airfare'],
    deadline: 'April – May',
    region: 'asia',
    fullyFunded: true,
    descKm: 'ប្រឡងជ្រើសរើសផ្នែក Math, Physics/Chemistry និង English រួមទាំងបទសម្ភាសន៍។',
    descEn: 'Written tests in Math, Physics/Chemistry & English, plus embassy interview.',
  },
  {
    id: 'csc',
    country: 'China',
    flag: '🇨🇳',
    nameKm: 'អាហារូបករណ៍រដ្ឋាភិបាលចិន CSC',
    nameEn: 'Chinese Government Scholarship (CSC)',
    degree: 'Undergraduate / Master',
    coverage: ['Full tuition', 'CNY 2,500–3,000/mo', 'Dormitory'],
    deadline: 'February – March',
    region: 'asia',
    fullyFunded: true,
    descKm: 'ផ្អែកលើលទ្ធផលសិក្សា និងកម្រិតភាសាចិន (HSK 4+ សម្រាប់កម្មវិធីភាសាចិន)។',
    descEn: 'Academic merit + HSK readiness (HSK 4+ for Chinese-taught programs).',
  },
  {
    id: 'gks',
    country: 'South Korea',
    flag: '🇰🇷',
    nameKm: 'អាហារូបករណ៍កូរ៉េ GKS',
    nameEn: 'Global Korea Scholarship (GKS)',
    degree: 'Undergraduate',
    coverage: ['Full tuition', 'KRW 900,000/mo', 'Settlement allowance'],
    deadline: 'February – April',
    region: 'asia',
    fullyFunded: true,
    descKm: 'ទាមទារចំណាត់ថ្នាក់ Top 10% ក្នុងថ្នាក់ និងបទសម្ភាសន៍ជំនាញ។',
    descEn: 'Top 10% high-school rank & interview track (Embassy vs University track).',
  },
  {
    id: 'chevening',
    country: 'United Kingdom',
    flag: '🇬🇧',
    nameKm: 'អាហារូបករណ៍ Chevening',
    nameEn: 'UK Chevening Scholarship',
    degree: 'Master (1 year)',
    coverage: ['Full tuition', 'Living allowance', 'Travel'],
    deadline: 'August – November',
    region: 'europe',
    fullyFunded: true,
    descKm: 'សម្រាប់អ្នកដឹកនាំវ័យក្មេង — ត្រូវការបទពិសោធន៍ការងារ ២ ឆ្នាំ។',
    descEn: 'For emerging leaders — 2 years of work experience required.',
  },
  {
    id: 'fulbright',
    country: 'United States',
    flag: '🇺🇸',
    nameKm: 'អាហារូបករណ៍ Fulbright',
    nameEn: 'Fulbright Foreign Student Program',
    degree: 'Master',
    coverage: ['Full tuition', 'Monthly stipend', 'Health insurance'],
    deadline: 'February – June',
    region: 'global',
    fullyFunded: true,
    descKm: 'ផ្អែកលើសមិទ្ធផលសិក្សា ការដឹកនាំ និងគម្រោងស្រាវជ្រាវ។',
    descEn: 'Merit, leadership profile & a compelling study/research plan.',
  },
  {
    id: 'moeys',
    country: 'Cambodia',
    flag: '🇰🇭',
    nameKm: 'អាហារូបករណ៍សម្តេចតេជោ (MoEYS)',
    nameEn: 'National Outstanding BacII Scholars Grant',
    degree: 'Undergraduate (Domestic)',
    coverage: ['Full tuition', 'Monthly allowance'],
    deadline: 'August – September',
    region: 'asia',
    fullyFunded: true,
    descKm: 'អាទិភាពសម្រាប់សិស្សនិទ្ទេស A និង B នៅក្នុងការប្រឡងបាក់ឌុប។',
    descEn: 'Priority for BACII Grade A & B scholars nationwide.',
  },
  {
    id: 'erasmus',
    country: 'European Union',
    flag: '🇪🇺',
    nameKm: 'Erasmus Mundus Joint Master',
    nameEn: 'Erasmus Mundus Joint Master Degrees',
    degree: 'Master (EU-wide)',
    coverage: ['Full tuition', '€1,400/mo', 'Travel & installation'],
    deadline: 'October – January',
    region: 'europe',
    fullyFunded: true,
    descKm: 'រៀននៅប្រទេសអឺរ៉ុបយ៉ាងតិច ២ ប្រទេស ក្នុងកម្មវិធីតែមួយ។',
    descEn: 'Study across at least 2 European countries in one joint program.',
  },
  {
    id: 'adb',
    country: 'Japan / Asia-Pacific',
    flag: '🌏',
    nameKm: 'អាហារូបករណ៍ ADB–JSP',
    nameEn: 'ADB–Japan Scholarship Program',
    degree: 'Master',
    coverage: ['Full tuition', 'Monthly stipend', 'Housing'],
    deadline: 'Varies by university',
    region: 'asia',
    fullyFunded: true,
    descKm: 'សម្រាប់ជំនាញអភិវឌ្ឍន៍ (សេដ្ឋកិច្ច គ្រប់គ្រង វិស្វកម្ម)។',
    descEn: 'Development-focused majors (economics, management, engineering).',
  },
];

const ROADMAP = [
  {
    phaseKm: 'ថ្នាក់ទី១២ · ឆមាសទី១',
    phaseEn: 'Grade 12 · Semester 1',
    titleKm: 'សាងគ្រឹះ GPA និងភាសា',
    titleEn: 'Build Your GPA & Language Base',
    descKm: 'រក្សាពិន្ទុសាលាឱ្យខ្ពស់ និងចាប់ផ្តើមរៀន IELTS / TOPIK / HSK / JLPT ថ្នាក់មូលដ្ឋាន។',
    descEn: 'Keep school scores high and start beginner IELTS / TOPIK / HSK / JLPT classes.',
    icon: BookOpen,
  },
  {
    phaseKm: 'ឆមាសទី២ · មុនបាក់ឌុប',
    phaseEn: 'Semester 2 · Pre-BacII',
    titleKm: 'ត្រៀមប្រឡងបាក់ឌុប & ឯកសារ',
    titleEn: 'BACII Prep & Document Vault',
    descKm: 'ផ្តោតលើនិទ្ទេស A/B ព្រមទាំងរៀបចំ Transcripts, CV និង Recommendation Letters។',
    descEn: 'Target Grade A/B while gathering transcripts, CV and recommendation letters.',
    icon: ClipboardList,
  },
  {
    phaseKm: 'ក្រោយបាក់ឌុប · ខែសីហា–តុលា',
    phaseEn: 'Post-BacII · Aug–Oct',
    titleKm: 'ជ្រើសរើសកម្មវិធី និងសរសេរ SOP',
    titleEn: 'Shortlist Programs & Craft Your SOP',
    descKm: 'ជ្រើសរើស ៥–៨ កម្មវិធី ហើយសរសេរ Statement of Purpose ឱ្យមានរឿងរ៉ាវផ្ទាល់ខ្លួន។',
    descEn: 'Shortlist 5–8 programs and write a Statement of Purpose that sounds like you.',
    icon: FileText,
  },
  {
    phaseKm: 'ខែវិច្ឆិកា–កុម្ភៈ',
    phaseEn: 'Nov–Feb',
    titleKm: 'ដាក់ពាក្យ និងតេស្តភាសា',
    titleEn: 'Submit Applications & Language Tests',
    descEn: 'Polish every application package and sit your official language exams.',
    descKm: 'បំពេញឯកសារដាក់ពាក្យឱ្យគ្រប់ និងប្រឡងភាសាផ្លូវការ។',
    icon: Rocket,
  },
  {
    phaseKm: 'ខែមីនា–ឧសភា',
    phaseEn: 'Mar–May',
    titleKm: 'បទសម្ភាសន៍ និងលទ្ធផល',
    titleEn: 'Interviews & Results',
    descKm: 'ហាត់បទសម្ភាសន៍ជាភាសាអង់គ្លេស រង់ចាំលទ្ធផល និងរៀបចំ Visa។',
    descEn: 'Practice English interviews, await results and prepare visa paperwork.',
    icon: Mic,
  },
  {
    phaseKm: 'ខែសីហា–កញ្ញា',
    phaseEn: 'Aug–Sep',
    titleKm: 'ចេញដំណើរសិក្សានៅបរទេស',
    titleEn: 'Depart & Begin Your Journey',
    descKm: 'ហោះហើរទៅប្រទេសគោលដៅ និងចាប់ផ្តើមជីវិតនិស្សិតអន្តរជាតិ!',
    descEn: 'Fly to your host country and start your international student life!',
    icon: Plane,
  },
];

const INTERVIEW_QA = [
  {
    qKm: 'សូមណែនាំអំពីខ្លួនអ្នកក្នុង ១ នាទី។',
    qEn: 'Tell us about yourself in one minute.',
    aKm: 'ផ្តោតលើ ៣ ចំណុច៖ អ្នកជានរណា អ្វីដែលអ្នកសិក្សា/ចូលចិត្ត ហើយហេតុអ្វីបានជាជ្រើសរើសកម្មវិធីនេះ។',
    aEn: 'Structure 3 beats: who you are, what you study/love, and why this program fits your story.',
  },
  {
    qKm: 'ហេតុអ្វីបានជាជ្រើសរើសប្រទេសនេះ?',
    qEn: 'Why did you choose this country?',
    aKm: 'ភ្ជាប់គុណភាពអប់រំ វប្បធម៌ និងផែនការអាជីពរបស់អ្នកបន្ទាប់ពីបញ្ចប់ការសិក្សា។',
    aEn: 'Link education quality, culture and your career plan after graduation.',
  },
  {
    qKm: 'តើអ្នកនឹងចូលរួមចំណែកដល់សហគមន៍និស្សិតដោយរបៀបណា?',
    qEn: 'How will you contribute to the student community?',
    aKm: 'លើកឡើងពីជំនាញ ឬសកម្មភាពដែលអ្នកអាចចែករំលែក — ឧ. គណិតវិទ្យា ភាសាខ្មែរ ឬការស្ម័គ្រចិត្ត។',
    aEn: 'Name a skill or activity you can share — e.g. math tutoring, Khmer culture, volunteering.',
  },
  {
    qKm: 'ផែនការរបស់អ្នកក្រោយបញ្ចប់ការសិក្សាគឺជាអ្វី?',
    qEn: 'What is your plan after graduation?',
    aKm: 'បង្ហាញទាំងផែនការវិលត្រឡប់មកបម្រើប្រទេស និងទស្សនវិស័យអាជីពរយៈពេលវែង។',
    aEn: 'Show both your plan to serve Cambodia and your longer-term career vision.',
  },
];

const TRACKER_COLUMNS: Array<{ id: string; labelKm: string; labelEn: string; color: string; cards: Array<{ program: string; note: string; progress: number }> }> = [
  {
    id: 'research',
    labelKm: 'កំពុងស្រាវជ្រាវ',
    labelEn: 'Researching',
    color: '#8B5CF6',
    cards: [
      { program: 'Erasmus Mundus', note: 'Compare 3 joint programs', progress: 30 },
      { program: 'ADB–JSP', note: 'Check partner universities', progress: 20 },
    ],
  },
  {
    id: 'prepare',
    labelKm: 'កំពុងត្រៀម',
    labelEn: 'Preparing',
    color: '#F59E0B',
    cards: [
      { program: 'MEXT 2027', note: 'IELTS 6.5 target · SOP draft 1', progress: 55 },
      { program: 'GKS 2027', note: 'Top 10% rank proof ready', progress: 45 },
    ],
  },
  {
    id: 'submitted',
    labelKm: 'បានដាក់រួច',
    labelEn: 'Submitted',
    color: '#3B82F6',
    cards: [{ program: 'MoEYS Grant', note: 'Submitted Sep 12', progress: 100 }],
  },
  {
    id: 'interview',
    labelKm: 'បទសម្ភាសន៍',
    labelEn: 'Interview',
    color: '#EC4899',
    cards: [{ program: 'CSC 2026', note: 'Interview · Mar 3', progress: 85 }],
  },
  {
    id: 'awarded',
    labelKm: 'ទទួលបាន',
    labelEn: 'Awarded',
    color: '#10B981',
    cards: [{ program: 'Khmer Excellence Award', note: '★ Full ride!', progress: 100 }],
  },
];

const FlipCard: React.FC<{ q: string; a: string; index: number }> = ({ q, a, index }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="relative w-full h-44 text-left"
      style={{ perspective: '1000px' }}
      aria-label={q}
    >
      <div
        className="absolute inset-0 transition-transform duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front */}
        <div
          className="game-tile sheen absolute inset-0 p-5 flex flex-col justify-between"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex items-start justify-between gap-2">
            <Mic className="w-5 h-5 theme-accent-text shrink-0" />
            <span className="text-[10px] font-mono theme-text-muted">Q{index + 1}</span>
          </div>
          <p className="text-sm font-semibold leading-relaxed"><MathText text={q} /></p>
          <span className="text-[11px] theme-text-muted">
            {flipped ? '' : 'Tap to reveal · ចុចដើម្បីមើលចម្លើយ'}
          </span>
        </div>
        {/* Back */}
        <div
          className="absolute inset-0 p-5 flex flex-col justify-between rounded-[1.9rem] border border-[var(--border-cozy)] theme-accent-soft"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <CheckCircle2 className="w-5 h-5 theme-accent-text shrink-0" />
          <p className="text-xs leading-relaxed"><MathText text={a} /></p>
          <span className="text-[11px] theme-text-muted">Tap to flip back</span>
        </div>
      </div>
    </button>
  );
};

export const ScholarshipPortalView: React.FC = () => {
  const { language, t, setIsScholarshipModalOpen } = useApp();
  const [page, setPage] = useState<ScholarshipPage>('overview');
  const [regionFilter, setRegionFilter] = useState<'all' | 'asia' | 'europe' | 'global'>('all');
  const [fundedOnly, setFundedOnly] = useState(false);

  const pages: Array<{ id: ScholarshipPage; labelKm: string; labelEn: string; icon: React.ElementType }> = [
    { id: 'overview', labelKm: 'ទិដ្ឋភាពទូទៅ', labelEn: 'Overview', icon: Compass },
    { id: 'programs', labelKm: 'កម្មវិធីអាហារូបករណ៍', labelEn: 'Programs', icon: Globe2 },
    { id: 'roadmap', labelKm: 'ផែនការផ្លូវ', labelEn: 'Roadmap', icon: MapPin },
    { id: 'prep', labelKm: 'ការត្រៀមខ្លួន', labelEn: 'Prep Hub', icon: Target },
    { id: 'tracker', labelKm: 'តាមដានពាក្យ', labelEn: 'App Tracker', icon: TrendingUp },
  ];

  const filteredPrograms = PROGRAMS.filter((p) => {
    if (regionFilter !== 'all' && p.region !== regionFilter) return false;
    if (fundedOnly && !p.fullyFunded) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-6">
      {/* Portal Header with DEMO banner */}
      <Reveal className="game-panel overflow-hidden">
        <div className="relative h-44 sm:h-56 w-full">
          <img
            src={scholarshipHeroImg}
            alt="Scholarship Sanctuary"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ledger-header-bg)] via-black/40 to-black/50" />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45 mix-blend-soft-light"
            style={{ background: 'linear-gradient(120deg, var(--aurora-1), transparent 55%, var(--aurora-3))' }}
          />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
            <span className="demo-chip text-[10px] font-bold px-3 py-1.5 rounded-full tracking-wider shadow-lg">
              ✦ DEMO PREVIEW · គំរូសាកល្បង
            </span>
            <span className="flex items-center gap-1.5 text-xs text-white/90 font-mono bg-black/35 backdrop-blur-md px-3 py-1.5 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              Full Launch · Jan 2027
            </span>
          </div>

          <div className="absolute bottom-4 left-6 right-6">
            <h1 className="text-2xl sm:text-3xl font-khmer-heading font-bold text-white drop-shadow-lg leading-tight">
              <span className="aurora-text">{t.scholarshipTitle}</span>
            </h1>
            <p className="text-xs sm:text-sm text-white/85 mt-1 max-w-2xl drop-shadow">
              {t.scholarshipSubtitle}
            </p>
          </div>
        </div>

        {/* Portal Sub-Navigation */}
        <div className="p-2 flex items-center gap-1.5 overflow-x-auto border-t border-[var(--border-cozy)]">
          {pages.map((p) => {
            const Icon = p.icon;
            const isActive = page === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setPage(p.id)}
                className={`relative px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium flex items-center gap-2 whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'theme-accent-bg text-white font-semibold shadow-md -translate-y-0.5'
                    : 'theme-text-muted hover:bg-[var(--bg-muted)] hover:-translate-y-0.5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? '' : 'theme-accent-text'}`} />
                <span>{language === 'km' ? p.labelKm : p.labelEn}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* ───────────────── OVERVIEW PAGE ───────────────── */}
      {page === 'overview' && (
        <div key="overview" className="game-pop-in space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { icon: Globe2, value: '120+', labelKm: 'ប្រទេសគោលដៅ', labelEn: 'Destination Countries' },
              { icon: Award, value: '350+', labelKm: 'កម្មវិធីអាហារូបករណ៍', labelEn: 'Scholarship Programs' },
              { icon: Star, value: '$2.4M', labelKm: 'ថវិកាគំរូសរុប', labelEn: 'Mock Funding Pool' },
              { icon: GraduationCap, value: '92%', labelKm: 'អ្នកទទួលបាននិទ្ទេស A/B', labelEn: 'Grade A/B Scholars' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Reveal key={i} delayMs={i * 70}>
                  <div className="tilt-card game-tile p-4 sm:p-5 text-center space-y-1 h-full">
                    <Icon className="w-5 h-5 theme-accent-text mx-auto" />
                    <div className="text-2xl font-mono font-bold aurora-text">{stat.value}</div>
                    <div className="text-[11px] theme-text-muted">
                      <MathText text={language === 'km' ? stat.labelKm : stat.labelEn} />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Value props */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Compass,
                titleKm: 'ផែនទីអាហារូបករណ៍',
                titleEn: 'Scholarship Roadmap',
                descKm: 'តាមដាឆដងផ្លូវពីថ្នាក់ទី១២ រហូតដល់ថ្ងៃចេញដំណើរ ជំហានម្តងមួយៗ។',
                descEn: 'Follow a step-by-step path from Grade 12 all the way to departure day.',
              },
              {
                icon: FileText,
                titleKm: 'ឯកសារ & SOP',
                titleEn: 'Documents & SOP Studio',
                descKm: 'គំរូ CV, Recommendation Letter និង Statement of Purpose រួចរាល់ប្រើ។',
                descEn: 'Ready-to-use CV, recommendation letter & Statement of Purpose templates.',
              },
              {
                icon: Mic,
                titleKm: 'ហាត់បទសម្ភាសន៍',
                titleEn: 'Interview Practice',
                descKm: 'កាតសំណួរ-ចម្លើយបត់បែន និងគន្លឹះឆ្លើយឱ្យជាប់គណៈកម្មការ។',
                descEn: 'Flip-card Q&A decks and tips to impress the selection committee.',
              },
            ].map((prop, i) => {
              const Icon = prop.icon;
              return (
                <Reveal key={i} delayMs={i * 80}>
                  <div className="tilt-card game-tile sheen p-6 space-y-3 h-full">
                    <div className="w-11 h-11 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-khmer-heading font-bold">
                      <MathText text={language === 'km' ? prop.titleKm : prop.titleEn} />
                    </h3>
                    <p className="text-xs theme-text-muted leading-relaxed">
                      <MathText text={language === 'km' ? prop.descKm : prop.descEn} />
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Featured programs strip */}
          <Reveal className="game-panel p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-khmer-heading font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 theme-accent-text" />
                {language === 'km' ? 'កម្មវិធីលេចធ្លោគំរូ' : 'Featured Demo Programs'}
              </h2>
              <button
                onClick={() => setPage('programs')}
                className="magnetic text-xs font-semibold theme-accent-text flex items-center gap-1.5 hover:gap-2.5 transition-all"
              >
                {language === 'km' ? 'មើលទាំងអស់' : 'View all programs'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PROGRAMS.slice(0, 4).map((p, i) => (
                <div
                  key={p.id}
                  className="tilt-card game-tile p-4 space-y-2 hover:border-[var(--accent-primary)]"
                  style={{ transitionDelay: `${i * 20}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{p.flag}</span>
                    <span className="text-[10px] font-bold theme-accent-soft theme-accent-text px-2 py-0.5 rounded-full">
                      {p.degree}
                    </span>
                  </div>
                  <div className="font-bold text-xs leading-snug">
                    <MathText text={language === 'km' ? p.nameKm : p.nameEn} />
                  </div>
                  <div className="text-[11px] theme-text-muted">{p.country}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Waitlist CTA */}
          <Reveal className="game-panel aurora-border p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center shrink-0 pulse-glow">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-khmer-heading font-bold text-lg">
                  {language === 'km' ? 'ចង់ដឹងពេល Portal ពិតបើកដំណើរការ?' : 'Want to know when the real portal opens?'}
                </h3>
                <p className="text-xs theme-text-muted mt-0.5">
                  {language === 'km'
                    ? 'ចុះឈ្មោះទទួលដំណឹង — យើងនឹងជូនដំណឹងនៅខែមករា ឆ្នាំ២០២៧។'
                    : 'Join the waitlist — we will notify you in January 2027.'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsScholarshipModalOpen(true)}
              className="magnetic sheen px-6 py-3 theme-accent-bg text-white text-sm font-semibold rounded-2xl flex items-center gap-2 shrink-0"
            >
              <Bell className="w-4 h-4" />
              <span>{t.notifyMe}</span>
            </button>
          </Reveal>
        </div>
      )}

      {/* ───────────────── PROGRAMS PAGE ───────────────── */}
      {page === 'programs' && (
        <div key="programs" className="game-pop-in space-y-5">
          {/* Filter chips */}
          <div className="flex flex-wrap items-center gap-2">
            {([
              { id: 'all', labelKm: 'ទាំងអស់', labelEn: 'All' },
              { id: 'asia', labelKm: 'អាស៊ី', labelEn: 'Asia' },
              { id: 'europe', labelKm: 'អឺរ៉ុប', labelEn: 'Europe' },
              { id: 'global', labelKm: 'សកល', labelEn: 'Global' },
            ] as const).map((f) => (
              <button
                key={f.id}
                onClick={() => setRegionFilter(f.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                  regionFilter === f.id
                    ? 'theme-accent-bg text-white shadow-md -translate-y-0.5'
                    : 'theme-muted border theme-text-muted hover:-translate-y-0.5'
                }`}
              >
                {language === 'km' ? f.labelKm : f.labelEn}
              </button>
            ))}
            <button
              onClick={() => setFundedOnly((v) => !v)}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                fundedOnly
                  ? 'theme-accent-bg text-white shadow-md -translate-y-0.5'
                  : 'theme-muted border theme-text-muted hover:-translate-y-0.5'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {language === 'km' ? 'ទាំងស្រុង' : 'Fully Funded'}
            </button>
            <span className="text-[11px] theme-text-muted font-mono ml-auto">
              {filteredPrograms.length} / {PROGRAMS.length} programs
            </span>
          </div>

          {/* Program cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredPrograms.map((p, i) => (
              <Reveal key={p.id} delayMs={(i % 2) * 80}>
                <div className="tilt-card game-tile sheen p-6 space-y-4 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{p.flag}</span>
                      <div>
                        <div className="text-[11px] font-semibold theme-accent-text">{p.country}</div>
                        <h3 className="font-khmer-heading font-bold leading-tight">
                          <MathText text={language === 'km' ? p.nameKm : p.nameEn} />
                        </h3>
                      </div>
                    </div>
                    {p.fullyFunded && (
                      <span className="text-[9px] font-bold text-white theme-accent-bg px-2 py-1 rounded-full whitespace-nowrap">
                        FULL RIDE
                      </span>
                    )}
                  </div>

                  <p className="text-xs theme-text-muted leading-relaxed">
                    <MathText text={language === 'km' ? p.descKm : p.descEn} />
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {p.coverage.map((c) => (
                      <span key={c} className="text-[10px] px-2 py-0.5 rounded-lg theme-muted border">
                        <MathText text={c} />
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[11px] theme-text-muted pt-2 border-t border-[var(--border-cozy)] mt-auto">
                    <span className="flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 theme-accent-text" />
                      {p.degree}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <Calendar className="w-3.5 h-3.5 theme-accent-text" />
                      {p.deadline}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {filteredPrograms.length === 0 && (
            <div className="game-panel p-10 text-center theme-text-muted text-sm">
              {language === 'km' ? 'មិនមានកម្មវិធីតាមតម្រងនេះទេ។' : 'No programs match these filters.'}
            </div>
          )}
        </div>
      )}

      {/* ───────────────── ROADMAP PAGE ───────────────── */}
      {page === 'roadmap' && (
        <div key="roadmap" className="game-pop-in space-y-6">
          <Reveal className="game-panel p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-khmer-heading font-bold text-lg">
                {language === 'km' ? 'ផែនការផ្លូវអាហារូបករណ៍ ២០២៦–២០២៨' : 'Scholarship Roadmap 2026–2028'}
              </h2>
              <p className="text-xs theme-text-muted mt-0.5">
                {language === 'km'
                  ? 'ផែនការគំរូសម្រាប់សិស្សថ្នាក់ទី១២ — អ្នកអាចប្ដូរតាមតម្រូវការផ្ទាល់ខ្លួន។'
                  : 'A demo plan for Grade 12 scholars — adapt it to your own timeline.'}
              </p>
            </div>
          </Reveal>

          <div className="relative pl-6 sm:pl-8">
            {/* Timeline glow spine */}
            <div
              aria-hidden="true"
              className="absolute left-1.5 sm:left-2.5 top-2 bottom-2 w-1 rounded-full"
              style={{
                background:
                  'linear-gradient(180deg, var(--aurora-1), var(--aurora-2), var(--aurora-3))',
                opacity: 0.5,
              }}
            />
            <div className="space-y-5">
              {ROADMAP.map((step, i) => {
                const Icon = step.icon;
                return (
                  <Reveal key={i} delayMs={i * 60}>
                    <div className="relative">
                      <div
                        className="absolute -left-[1.35rem] sm:-left-[1.85rem] top-6 w-3.5 h-3.5 rounded-full border-2 border-[var(--bg-canvas)]"
                        style={{ background: 'var(--accent-primary)', boxShadow: '0 0 12px var(--accent-primary)' }}
                      />
                      <div className="tilt-card game-tile sheen p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="text-[10px] font-mono font-bold theme-accent-soft theme-accent-text px-2.5 py-1 rounded-full">
                            {language === 'km' ? step.phaseKm : step.phaseEn}
                          </span>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-khmer-heading font-bold">
                              <MathText text={language === 'km' ? step.titleKm : step.titleEn} />
                            </h3>
                            <p className="text-xs theme-text-muted mt-1 leading-relaxed">
                              <MathText text={language === 'km' ? step.descKm : step.descEn} />
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ───────────────── PREP HUB PAGE ───────────────── */}
      {page === 'prep' && (
        <div key="prep" className="game-pop-in space-y-6">
          {/* Language prep cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { lang: 'IELTS', target: '6.5+', flag: '🇬🇧', descKm: 'សម្រាប់ UK / AU / US', descEn: 'UK · AU · US programs' },
              { lang: 'TOPIK', target: 'Level 3+', flag: '🇰🇷', descKm: 'សម្រាប់ GKS កូរ៉េ', descEn: 'Korea GKS track' },
              { lang: 'HSK', target: 'Level 4+', flag: '🇨🇳', descKm: 'សម្រាប់ CSC ចិន', descEn: 'China CSC track' },
              { lang: 'JLPT', target: 'N3+', flag: '🇯🇵', descKm: 'សម្រាប់ MEXT ជប៉ុន', descEn: 'Japan MEXT track' },
            ].map((l, i) => (
              <Reveal key={l.lang} delayMs={i * 60}>
                <div className="tilt-card game-tile p-4 sm:p-5 space-y-1.5 h-full">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{l.flag}</span>
                    <span className="text-[10px] font-mono font-bold theme-accent-soft theme-accent-text px-2 py-0.5 rounded-full">
                      {l.target}
                    </span>
                  </div>
                  <div className="font-khmer-heading font-bold text-lg">{l.lang}</div>
                  <div className="text-[11px] theme-text-muted">
                    <MathText text={language === 'km' ? l.descKm : l.descEn} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* SOP Tips */}
          <Reveal className="game-panel p-6 sm:p-8 space-y-4">
            <h2 className="font-khmer-heading font-bold text-lg flex items-center gap-2">
              <FileText className="w-5 h-5 theme-accent-text" />
              {language === 'km' ? 'គន្លឹះសរសេរ Statement of Purpose' : 'Statement of Purpose Cheat-Sheet'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  tipKm: 'ចាប់ផ្តើមដោយរឿងរ៉ាវពិត — មួយពេលវេលាដែលបំផុសគំនិតអ្នក។',
                  tipEn: 'Open with a true story — one moment that sparked your ambition.',
                },
                {
                  tipKm: 'ភ្ជាប់មុខវិជ្ជាដែលរៀនថ្ងៃនេះ ទៅនឹងអាជីពថ្ងៃស្អែក។',
                  tipEn: 'Connect what you study today with the career you want tomorrow.',
                },
                {
                  tipKm: 'រៀបរាប់ហេតុផលជាក់លាក់ថាហេតុអ្វីជ្រើសរើសប្រទេស និងសាកលវិទ្យាល័យនេះ។',
                  tipEn: 'Be specific about why this country and university, not generic praise.',
                },
                {
                  tipKm: 'បញ្ចប់ដោយផែនការវិលត្រឡប់មកបម្រើសហគមន៍វិញ។',
                  tipEn: 'End with how you plan to give back to your community.',
                },
              ].map((s, i) => (
                <div key={i} className="bubble-callout p-4 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 theme-accent-text shrink-0 mt-0.5" />
                  <p className="text-xs leading-relaxed"><MathText text={language === 'km' ? s.tipKm : s.tipEn} /></p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Interview flip cards */}
          <div className="space-y-4">
            <h2 className="font-khmer-heading font-bold text-lg flex items-center gap-2">
              <Mic className="w-5 h-5 theme-accent-text" />
              {language === 'km' ? 'កាតហាត់បទសម្ភាសន៍ (ចុចដើម្បីបត់)' : 'Interview Practice Cards (tap to flip)'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {INTERVIEW_QA.map((qa, i) => (
                <FlipCard
                  key={i}
                  index={i}
                  q={language === 'km' ? qa.qKm : qa.qEn}
                  a={language === 'km' ? qa.aKm : qa.aEn}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ───────────────── TRACKER PAGE ───────────────── */}
      {page === 'tracker' && (
        <div key="tracker" className="game-pop-in space-y-5">
          <Reveal className="game-panel p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-khmer-heading font-bold">
                  {language === 'km' ? 'តាមដានពាក្យសុំអាហារូបករណ៍ (គំរូ)' : 'Application Tracker (Mockup)'}
                </h2>
                <p className="text-xs theme-text-muted mt-0.5">
                  {language === 'km'
                    ? 'ឧទាហរណ៍ទិន្នន័យសម្រាប់បង្ហាញមុខងារ — មិនទាន់ភ្ជាប់ទិន្នន័យពិតនៅឡើយទេ។'
                    : 'Sample data demonstrating the feature — not connected to real applications yet.'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsScholarshipModalOpen(true)}
              className="magnetic px-4 py-2.5 theme-muted border rounded-2xl text-xs font-semibold flex items-center gap-1.5 hover:-translate-y-0.5 transition-transform"
            >
              <Lock className="w-3.5 h-3.5 theme-accent-text" />
              {language === 'km' ? 'មុខងារពេញលេញនៅ ២០២៧' : 'Full feature in 2027'}
            </button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {TRACKER_COLUMNS.map((col, ci) => (
              <Reveal key={col.id} delayMs={ci * 60} className="space-y-3">
                <div className="flex items-center gap-2 px-1">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: col.color }} />
                  <span className="text-xs font-bold">
                    {language === 'km' ? col.labelKm : col.labelEn}
                  </span>
                  <span className="text-[10px] font-mono theme-text-muted ml-auto">
                    {col.cards.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {col.cards.map((card) => (
                    <div
                      key={card.program}
                      className="game-tile p-4 space-y-2.5 hover:-translate-y-1 transition-transform cursor-default"
                    >
                      <div className="text-xs font-bold leading-snug">{card.program}</div>
                      <div className="text-[11px] theme-text-muted"><MathText text={card.note} /></div>
                      <div className="space-y-1">
                        <div className="h-1.5 theme-muted rounded-full overflow-hidden">
                          <div
                            className="progress-shimmer h-full rounded-full"
                            style={{ width: `${card.progress}%`, background: col.color }}
                          />
                        </div>
                        <div className="text-[9px] font-mono theme-text-muted text-right">
                          {card.progress}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

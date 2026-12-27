import React, { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Reveal } from './Reveal';
import { MathText, toPlainText } from './MathText';
import scholarshipHeroImg from '../assets/images/scholarship_portal_preview_1796825848371.jpg';
import { playSanctuaryChime } from '../utils/sanctuaryEffects';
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
  Compass,
  Rocket,
  GraduationCap,
  CheckCircle2,
  Star,
  ArrowUpRight,
  Lock,
  Plane,
  ClipboardList,
  Target,
  TrendingUp,
  Clock,
  ChevronDown,
  ChevronRight,
  Info,
} from 'lucide-react';

type ScholarshipPage = 'overview' | 'programs' | 'roadmap' | 'prep' | 'tracker';

interface ProgramSpec {
  id: string;
  country: string;
  flag: string;
  strip: string;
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
    strip: 'linear-gradient(90deg,#ffffff,#BC002D)',
    nameKm: 'អាហារូបករណ៍រដ្ឋាភិបាលជប៉ុន MEXT',
    nameEn: 'Japanese Government (MEXT) Undergraduate',
    degree: 'Undergraduate',
    coverage: ['Full tuition', 'Monthly stipend $¥117{,}000$', 'Airfare'],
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
    strip: 'linear-gradient(90deg,#DE2910,#FFDE00)',
    nameKm: 'អាហារូបករណ៍រដ្ឋាភិបាលចិន CSC',
    nameEn: 'Chinese Government Scholarship (CSC)',
    degree: 'Undergraduate / Master',
    coverage: ['Full tuition', '$\\text{CNY } 2{,}500\\text{–}3{,}000/\\text{mo}$', 'Dormitory'],
    deadline: 'February – March',
    region: 'asia',
    fullyFunded: true,
    descKm: 'ផ្អែកលើលទ្ធផលសិក្សា និងកម្រិតភាសាចិន (HSK 4+ សម្រាប់កម្មវិធីភាសាចិន)។',
    descEn: 'Academic merit + HSK readiness (HSK $4+$ for Chinese-taught programs).',
  },
  {
    id: 'gks',
    country: 'South Korea',
    flag: '🇰🇷',
    strip: 'linear-gradient(90deg,#ffffff,#003478,#CD2E3A)',
    nameKm: 'អាហារូបករណ៍កូរ៉េ GKS',
    nameEn: 'Global Korea Scholarship (GKS)',
    degree: 'Undergraduate',
    coverage: ['Full tuition', '$\\text{KRW } 900{,}000/\\text{mo}$', 'Settlement allowance'],
    deadline: 'February – April',
    region: 'asia',
    fullyFunded: true,
    descKm: 'ទាមទារចំណាត់ថ្នាក់ Top $10\\%$ ក្នុងថ្នាក់ និងបទសម្ភាសន៍ជំនាញ។',
    descEn: 'Top $10\\%$ high-school rank & interview track (Embassy vs University track).',
  },
  {
    id: 'chevening',
    country: 'United Kingdom',
    flag: '🇬🇧',
    strip: 'linear-gradient(90deg,#012169,#C8102E,#ffffff)',
    nameKm: 'អាហារូបករណ៍ Chevening',
    nameEn: 'UK Chevening Scholarship',
    degree: 'Master (1 year)',
    coverage: ['Full tuition', 'Living allowance', 'Travel'],
    deadline: 'August – November',
    region: 'europe',
    fullyFunded: true,
    descKm: 'សម្រាប់អ្នកដឹកនាំវ័យក្មេង — ត្រូវការបទពិសោធន៍ការងារ ២ ឆ្នាំ។',
    descEn: 'For emerging leaders — $2$ years of work experience required.',
  },
  {
    id: 'fulbright',
    country: 'United States',
    flag: '🇺🇸',
    strip: 'linear-gradient(90deg,#3C3B6E,#B22234,#ffffff)',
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
    strip: 'linear-gradient(90deg,#032EA1,#E00025,#ffffff)',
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
    strip: 'linear-gradient(90deg,#003399,#FFCC00)',
    nameKm: 'Erasmus Mundus Joint Master',
    nameEn: 'Erasmus Mundus Joint Master Degrees',
    degree: 'Master (EU-wide)',
    coverage: ['Full tuition', '$€1{,}400/\\text{mo}$', 'Travel & installation'],
    deadline: 'October – January',
    region: 'europe',
    fullyFunded: true,
    descKm: 'រៀននៅប្រទេសអឺរ៉ុបយ៉ាងតិច ២ ប្រទេស ក្នុងកម្មវិធីតែមួយ។',
    descEn: 'Study across at least $2$ European countries in one joint program.',
  },
  {
    id: 'adb',
    country: 'Japan / Asia-Pacific',
    flag: '🌏',
    strip: 'linear-gradient(90deg,#0077C8,#8FE0C4)',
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
    descEn: 'Shortlist $5\\text{–}8$ programs and write a Statement of Purpose that sounds like you.',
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
    aEn: 'Structure $3$ beats: who you are, what you study/love, and why this program fits your story.',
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

const TRACKER_COLUMNS: Array<{
  id: string;
  labelKm: string;
  labelEn: string;
  color: string;
  cards: Array<{ program: string; note: string; progress: number }>;
}> = [
  {
    id: 'research',
    labelKm: 'កំពុងស្រាវជ្រាវ',
    labelEn: 'Researching',
    color: '#8B5CF6',
    cards: [
      { program: 'Erasmus Mundus', note: 'Compare $3$ joint programs', progress: 30 },
      { program: 'ADB–JSP', note: 'Check partner universities', progress: 20 },
    ],
  },
  {
    id: 'prepare',
    labelKm: 'កំពុងត្រៀម',
    labelEn: 'Preparing',
    color: '#F59E0B',
    cards: [
      { program: 'MEXT 2027', note: 'IELTS $6.5$ target · SOP draft $1$', progress: 55 },
      { program: 'GKS 2027', note: 'Top $10\\%$ rank proof ready', progress: 45 },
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

const LANGUAGE_TARGETS = [
  { lang: 'IELTS', target: '$6.5+$', ratio: 7 / 9, flag: '🇬🇧', descKm: 'សម្រាប់ UK / AU / US', descEn: 'UK · AU · US programs' },
  { lang: 'TOPIK', target: '$\\text{Lv. }3+$', ratio: 4 / 6, flag: '🇰🇷', descKm: 'សម្រាប់ GKS កូរ៉េ', descEn: 'Korea GKS track' },
  { lang: 'HSK', target: '$\\text{Lv. }4+$', ratio: 4.5 / 6, flag: '🇨🇳', descKm: 'សម្រាប់ CSC ចិន', descEn: 'China CSC track' },
  { lang: 'JLPT', target: '$\\text{N3}+$', ratio: 3 / 5, flag: '🇯🇵', descKm: 'សម្រាប់ MEXT ជប៉ុន', descEn: 'Japan MEXT track' },
];

const FlipCard: React.FC<{ q: string; a: string; index: number; language: 'km' | 'en' }> = ({
  q,
  a,
  index,
  language,
}) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        playSanctuaryChime('tick');
        setFlipped((f) => !f);
      }}
      className={`flip-card ${flipped ? 'flipped' : ''}`}
      aria-pressed={flipped}
      aria-label={toPlainText(`Q${index + 1}: ${q}`)}
    >
      <div className="flip-inner">
        <div className="flip-face front glass">
          <div className="row between">
            <span className="eyebrow">
              <Mic className="w-3 h-3" />
              <span>Q{index + 1}</span>
            </span>
          </div>
          <strong className="font-khmer-heading text-base leading-snug mt-2">
            <MathText text={q} />
          </strong>
          <span className="tiny muted mt-auto">
            {language === 'km' ? 'ចុចដើម្បីមើលចម្លើយគំរូ →' : 'Tap to reveal model answer →'}
          </span>
        </div>
        <div className="flip-face back glass">
          <span className="eyebrow">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
            <span>{language === 'km' ? 'គន្លឹះឆ្លើយ' : 'Model Answer'}</span>
          </span>
          <p className="small leading-relaxed mt-2">
            <MathText text={a} />
          </p>
          <span className="tiny muted mt-auto">
            {language === 'km' ? '← ចុចដើម្បីត្រឡប់' : '← Tap to flip back'}
          </span>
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
  const [expandedProgramId, setExpandedProgramId] = useState<string | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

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

  const onRoadmapScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? Math.min(1, el.scrollLeft / max) : 1;
    el.style.setProperty('--p', `${Math.max(6, p * 100)}%`);
  };

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <span className="eyebrow">
            <Award className="w-3.5 h-3.5" />
            <span>{t.scholarshipTitle}</span>
            <span className="chip coral ml-1">DEMO PREVIEW</span>
          </span>
          <h1 className="font-khmer-heading mt-2">{t.scholarshipTitle}</h1>
          <p className="mt-1">{t.scholarshipSubtitle}</p>
        </div>

        <div className="tabstrip" role="tablist" aria-label="Scholarship sections">
          {pages.map((p) => {
            const Icon = p.icon;
            const isActive = page === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playSanctuaryChime('tab');
                  setPage(p.id);
                }}
                className={`chip ${isActive ? 'active' : ''}`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{language === 'km' ? p.labelKm : p.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ───────────────── OVERVIEW PAGE ───────────────── */}
      {page === 'overview' && (
        <div key="overview" className="col gap-3">
          <section className="sch-hero glass relative">
            <img
              src={scholarshipHeroImg}
              alt="Scholarship Sanctuary"
              className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
            />
            <span className="horizon" aria-hidden="true" />
            <div className="row between wrap">
              <span className="eyebrow">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === 'km' ? 'គំរូសាកល្បង' : 'Demo Preview'}</span>
              </span>
              <span className="chip">
                <Calendar className="w-3.5 h-3.5" />
                <span>Full Launch · Jan 2027</span>
              </span>
            </div>

            <div>
              <h2 className="section-title font-khmer-heading">
                {language === 'km'
                  ? 'ផ្លូវទៅកាន់អាហារូបករណ៍អន្តរជាតិក្រោយបាក់ឌុប'
                  : 'Your Post-BacII Global Scholarship Gateway'}
              </h2>
              <p className="small muted mt-1 max-w-2xl">{t.scholarshipNotice}</p>
            </div>

            <div className="row between wrap gap-2">
              <div className="meta-row">
                <span className="chip">
                  <MathText text="$8+$ programs" />
                </span>
                <span className="chip">
                  <MathText text="$120+$ countries" />
                </span>
                <span className="chip">
                  {language === 'km' ? 'បញ្ជីរង់ចាំឥតគិតថ្លៃ' : 'Free waitlist'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsScholarshipModalOpen(true)}
                className="btn btn-accent"
              >
                <Bell className="w-4 h-4" />
                <span>{t.notifyMe}</span>
                <span className="btn-orb">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </section>

          <div className="kpi-row four">
            {[
              { icon: Globe2, value: '$120+$', labelKm: 'ប្រទេសគោលដៅ', labelEn: 'Destination Countries' },
              { icon: Award, value: '$350+$', labelKm: 'កម្មវិធីអាហារូបករណ៍', labelEn: 'Scholarship Programs' },
              { icon: Star, value: '$\\$2.4\\text{M}$', labelKm: 'ថវិកាគំរូសរុប', labelEn: 'Mock Funding Pool' },
              { icon: GraduationCap, value: '$92\\%$', labelKm: 'អ្នកទទួលបាននិទ្ទេស A/B', labelEn: 'Grade A/B Scholars' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Reveal key={i} delayMs={i * 60}>
                  <div className="kpi h-full">
                    <span className="icon-circle">
                      <Icon className="w-4 h-4 text-[var(--accent-text)]" />
                    </span>
                    <div className="kpi-val grad-text">
                      <MathText text={stat.value} />
                    </div>
                    <div className="kpi-label">
                      <MathText text={language === 'km' ? stat.labelKm : stat.labelEn} />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="banner-row">
            {[
              {
                tab: 'programs' as ScholarshipPage,
                icon: Globe2,
                titleKm: 'កម្មវិធីអាហារូបករណ៍',
                titleEn: 'Explore Programs',
                descKm: 'MEXT, GKS, CSC, Chevening, Fulbright និងកម្មវិធីសំខាន់ៗ។',
                descEn: 'MEXT, GKS, CSC, Chevening, Fulbright and regional grants.',
              },
              {
                tab: 'roadmap' as ScholarshipPage,
                icon: Compass,
                titleKm: 'ផែនទីអាហារូបករណ៍',
                titleEn: 'Scholarship Roadmap',
                descKm: 'តាមដានដងផ្លូវពីថ្នាក់ទី១២ រហូតដល់ថ្ងៃចេញដំណើរ។',
                descEn: 'Six clear phases from Grade 12 through departure day.',
              },
              {
                tab: 'prep' as ScholarshipPage,
                icon: Mic,
                titleKm: 'ឯកសារ & បទសម្ភាសន៍',
                titleEn: 'Prep & Interview Studio',
                descKm: 'គោលដៅភាសា SOP Cheat-Sheet និងកាតហាត់សម្ភាសន៍។',
                descEn: 'Language targets, SOP studio & interactive interview cards.',
              },
            ].map((prop, i) => {
              const Icon = prop.icon;
              return (
                <Reveal key={prop.tab} delayMs={i * 70}>
                  <button
                    type="button"
                    onClick={() => {
                      playSanctuaryChime('tab');
                      setPage(prop.tab);
                    }}
                    className="banner glass h-full"
                  >
                    <span className="icon-circle">
                      <Icon className="w-4 h-4 text-[var(--accent-text)]" />
                    </span>
                    <span className="grow">
                      <h3 className="font-khmer-heading">{language === 'km' ? prop.titleKm : prop.titleEn}</h3>
                      <p className="muted mt-0.5">{language === 'km' ? prop.descKm : prop.descEn}</p>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <section className="card">
            <div className="card-head">
              <div className="row gap-2">
                <Sparkles className="w-4 h-4 text-[var(--accent-text)]" />
                <h2 className="card-title font-khmer-heading">
                  {language === 'km' ? 'កម្មវិធីលេចធ្លោគំរូ' : 'Featured Demo Programs'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPage('programs')}
                className="btn btn-sm"
              >
                <span>{language === 'km' ? 'មើលទាំងអស់' : 'View all'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PROGRAMS.slice(0, 4).map((p) => (
                <div key={p.id} className="compass-item" style={{ marginBottom: 0 }}>
                  <div className="row between">
                    <span className="text-2xl">{p.flag}</span>
                    <span className="chip coral">{p.degree}</span>
                  </div>
                  <div className="small font-bold font-khmer-heading leading-snug">
                    <MathText text={language === 'km' ? p.nameKm : p.nameEn} />
                  </div>
                  <div className="tiny muted">{p.country}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ───────────────── PROGRAMS PAGE ───────────────── */}
      {page === 'programs' && (
        <div key="programs" className="col gap-3">
          <div className="card">
            <div className="row between wrap gap-2">
              <div className="row wrap gap-2">
                {([
                  { id: 'all', labelKm: 'ទាំងអស់', labelEn: 'All' },
                  { id: 'asia', labelKm: 'អាស៊ី', labelEn: 'Asia' },
                  { id: 'europe', labelKm: 'អឺរ៉ុប', labelEn: 'Europe' },
                  { id: 'global', labelKm: 'សកល', labelEn: 'Global' },
                ] as const).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setRegionFilter(f.id)}
                    className={`chip ${regionFilter === f.id ? 'active' : ''}`}
                  >
                    {language === 'km' ? f.labelKm : f.labelEn}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setFundedOnly((v) => !v)}
                  className={`chip ${fundedOnly ? 'active' : ''}`}
                  aria-pressed={fundedOnly}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{language === 'km' ? 'ពេញលេញ (Full Ride)' : 'Fully Funded'}</span>
                </button>
              </div>
              <span className="tiny mono muted">
                <MathText text={`$${filteredPrograms.length} / ${PROGRAMS.length}$ programs`} />
              </span>
            </div>
          </div>

          <div className="prog-grid">
            {filteredPrograms.map((p, i) => {
              const isExpanded = expandedProgramId === p.id;
              return (
                <Reveal key={p.id} delayMs={(i % 2) * 50} className="prog-card glass">
                  <div className="row between">
                    <span className="flag-strip" style={{ background: p.strip }} aria-hidden="true" />
                    <div className="row gap-1.5">
                      <span className="text-xl">{p.flag}</span>
                      {p.fullyFunded && <span className="chip coral">FULL RIDE</span>}
                    </div>
                  </div>

                  <div>
                    <div className="tiny font-semibold text-[var(--accent-text)]">{p.country}</div>
                    <h3 className="font-khmer-heading text-base font-bold mt-0.5">
                      <MathText text={language === 'km' ? p.nameKm : p.nameEn} />
                    </h3>
                  </div>

                  <p className="small muted leading-relaxed">
                    <MathText text={language === 'km' ? p.descKm : p.descEn} />
                  </p>

                  <div className="row wrap gap-1.5">
                    {p.coverage.map((c) => (
                      <span key={c} className="chip">
                        <MathText text={c} />
                      </span>
                    ))}
                  </div>

                  <div className="row between wrap pt-2 border-t border-[var(--hairline)] mt-auto">
                    <span className="tiny muted row gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                      <span>{p.degree}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandedProgramId(isExpanded ? null : p.id)}
                      className="btn btn-sm"
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? (language === 'km' ? 'បិទ' : 'Less') : (language === 'km' ? 'កាលវិភាគ' : 'Timeline')}</span>
                      {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="prog-detail">
                      <div className="timeline-row">
                        <Clock className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
                        <span>
                          {language === 'km' ? 'រយៈពេលដាក់ពាក្យ៖ ' : 'Application Window: '}
                          <b>{p.deadline}</b>
                        </span>
                      </div>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>

          {filteredPrograms.length === 0 && (
            <div className="card empty-state">
              <p className="small muted">
                {language === 'km' ? 'មិនមានកម្មវិធីតាមតម្រងនេះទេ។' : 'No programs match these filters.'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ───────────────── ROADMAP PAGE ───────────────── */}
      {page === 'roadmap' && (
        <div key="roadmap" className="col gap-3">
          <section className="card">
            <div className="card-head wrap">
              <div className="row gap-2">
                <span className="icon-circle">
                  <Compass className="w-4 h-4 text-[var(--accent-text)]" />
                </span>
                <div>
                  <h2 className="card-title font-khmer-heading">
                    {language === 'km' ? 'ផែនការផ្លូវអាហារូបករណ៍ ២០២៦–២០២៨' : 'Scholarship Roadmap 2026–2028'}
                  </h2>
                  <p className="tiny muted">
                    {language === 'km'
                      ? 'រមូរទៅឆ្វេង-ស្ដាំដើម្បីមើលជំហានទាំង ៦'
                      : 'Scroll horizontally to trace all 6 milestones'}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="roadmap-scroller"
              ref={scrollerRef}
              onScroll={onRoadmapScroll}
              style={{ ['--p' as string]: '12%' }}
            >
              <div className="roadmap-line" aria-hidden="true">
                <i />
              </div>
              {ROADMAP.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="milestone">
                    <span className="node mono">{i + 1}</span>
                    <div className="m-card glass">
                      <div className="row between mb-2">
                        <span className="chip coral">
                          {language === 'km' ? step.phaseKm : step.phaseEn}
                        </span>
                        <Icon className="w-4 h-4 text-[var(--accent-text)] shrink-0" />
                      </div>
                      <h3 className="font-khmer-heading font-bold text-sm">
                        <MathText text={language === 'km' ? step.titleKm : step.titleEn} />
                      </h3>
                      <p className="tiny muted mt-1.5 leading-relaxed">
                        <MathText text={language === 'km' ? step.descKm : step.descEn} />
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ───────────────── PREP HUB PAGE ───────────────── */}
      {page === 'prep' && (
        <div key="prep" className="col gap-3">
          <div className="ring-gauges">
            {LANGUAGE_TARGETS.map((l, i) => {
              const r = 46;
              const circ = 2 * Math.PI * r;
              return (
                <Reveal key={l.lang} delayMs={i * 50} className="gauge glass">
                  <div className="ring-wrap">
                    <svg className="ring-svg" viewBox="0 0 100 100">
                      <circle className="ring-track" cx="50" cy="50" r={r} />
                      <circle
                        className="ring-fill"
                        cx="50"
                        cy="50"
                        r={r}
                        strokeDasharray={circ}
                        strokeDashoffset={circ * (1 - l.ratio)}
                      />
                    </svg>
                    <div className="gauge-val">
                      <b>
                        <MathText text={l.target} />
                      </b>
                      <span>{l.lang}</span>
                    </div>
                  </div>
                  <div className="row gap-1 small semibold">
                    <span>{l.flag}</span>
                    <span>{l.lang}</span>
                  </div>
                  <span className="tiny muted">
                    <MathText text={language === 'km' ? l.descKm : l.descEn} />
                  </span>
                </Reveal>
              );
            })}
          </div>

          <section className="card">
            <div className="card-head">
              <div className="row gap-2">
                <FileText className="w-4 h-4 text-[var(--accent-text)]" />
                <h2 className="card-title font-khmer-heading">
                  {language === 'km' ? 'គន្លឹះសរសេរ Statement of Purpose' : 'Statement of Purpose Cheat-Sheet'}
                </h2>
              </div>
            </div>
            <div className="stepper">
              {[
                {
                  titleKm: 'ចាប់ផ្តើមដោយរឿងរ៉ាវពិត',
                  titleEn: 'Open with a true story',
                  descKm: 'មួយពេលវេលាដែលបំផុសគំនិតអ្នកឱ្យជ្រើសរើសផ្លូវសិក្សានេះ។',
                  descEn: 'One authentic moment that sparked your academic ambition.',
                },
                {
                  titleKm: 'ភ្ជាប់បច្ចុប្បន្នទៅអនាគត',
                  titleEn: 'Bridge present study to future work',
                  descKm: 'ភ្ជាប់មុខវិជ្ជាដែលរៀនថ្ងៃនេះ ទៅនឹងអាជីពថ្ងៃស្អែក។',
                  descEn: 'Connect what you study today with the career you want tomorrow.',
                },
                {
                  titleKm: 'ហេតុផលជាក់លាក់សម្រាប់ប្រទេស & សាលា',
                  titleEn: 'Be specific on country & university',
                  descKm: 'រៀបរាប់ហេតុផលជាក់លាក់ថាហេតុអ្វីជ្រើសរើសប្រទេស និងសាកលវិទ្យាល័យនេះ។',
                  descEn: 'Explain precisely why this country and university fit your plan.',
                },
                {
                  titleKm: 'ផែនការវិលត្រឡប់មកបម្រើសហគមន៍',
                  titleEn: 'Impact & giving back',
                  descKm: 'បញ្ចប់ដោយផែនការវិលត្រឡប់មកបម្រើសហគមន៍វិញ។',
                  descEn: 'End with how you plan to contribute back to Cambodia.',
                },
              ].map((s, idx) => (
                <div key={idx} className="step-row">
                  <span className="step-dot mono">{idx + 1}</span>
                  <div>
                    <strong className="small font-khmer-heading">
                      {language === 'km' ? s.titleKm : s.titleEn}
                    </strong>
                    <p className="small muted mt-0.5">
                      <MathText text={language === 'km' ? s.descKm : s.descEn} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="section-head">
              <h2 className="font-khmer-heading row gap-2">
                <Mic className="w-4 h-4 text-[var(--accent-text)]" />
                <span>{language === 'km' ? 'កាតហាត់បទសម្ភាសន៍ (ចុចដើម្បីបត់)' : 'Interview Practice Cards (tap to flip)'}</span>
              </h2>
            </div>
            <div className="flip-grid">
              {INTERVIEW_QA.map((qa, i) => (
                <FlipCard
                  key={i}
                  index={i}
                  language={language}
                  q={language === 'km' ? qa.qKm : qa.qEn}
                  a={language === 'km' ? qa.aKm : qa.aEn}
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ───────────────── TRACKER PAGE ───────────────── */}
      {page === 'tracker' && (
        <div key="tracker" className="col gap-3">
          <div className="dim-message row between wrap gap-2">
            <div className="row gap-2">
              <Info className="w-4 h-4 text-[var(--accent-text)] shrink-0" />
              <span>
                {language === 'km'
                  ? 'ឧទាហរណ៍ទិន្នន័យសម្រាប់បង្ហាញមុខងារ — មុខងារពេញលេញនឹងដាក់ឱ្យប្រើនៅមករា ២០២៧។'
                  : 'Sample data demonstrating the feature — full live application tracking arrives January 2027.'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsScholarshipModalOpen(true)}
              className="btn btn-sm btn-primary"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'ចុះឈ្មោះរង់ចាំ' : 'Join Waitlist'}</span>
            </button>
          </div>

          <div className="kanban">
            {TRACKER_COLUMNS.map((col) => (
              <div key={col.id} className="kanban-col">
                <h4>
                  <span className="row gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: col.color }} />
                    <span>{language === 'km' ? col.labelKm : col.labelEn}</span>
                  </span>
                  <span className="chip mono">{col.cards.length}</span>
                </h4>
                {col.cards.map((card) => (
                  <div key={card.program} className="kcard col gap-2">
                    <div className="font-bold font-khmer-heading">{card.program}</div>
                    <div className="tiny muted">
                      <MathText text={card.note} />
                    </div>
                    <div className="col gap-1">
                      <div className="progress thin">
                        <span
                          style={{
                            transform: `scaleX(${Math.max(0.05, card.progress / 100)})`,
                            background: col.color,
                          }}
                        />
                      </div>
                      <div className="tiny mono muted text-right">
                        <MathText text={`$${card.progress}\\%$`} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

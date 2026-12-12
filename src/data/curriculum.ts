import { Subject, Flashcard, PastExam } from '../types';

export const subjectsData: Subject[] = [
  {
    id: 'math',
    nameKm: 'គណិតវិទ្យា',
    nameEn: 'Mathematics',
    code: 'MATH-12',
    stream: 'both',
    coefficient: 4,
    examMinutes: 140,
    icon: 'Calculator',
    color: '#D97706',
    bgLight: '#FEF3C7',
    borderColor: '#FDE68A',
    totalLessons: 9,
    completedLessons: 2,
    descriptionKm: 'ចំនួនកុំផ្លិច លីមីត ភាពជាប់ ដេរីវេ អាំងតេក្រាល សមីការឌីផេរ៉ង់ស្យែល ប្រូបាប៊ីលីតេ កោណិច និងវ៉ិចទ័រ 3D',
    descriptionEn: 'Complex Numbers, Limits, Continuity, Derivatives, Integrals, ODEs, Probability, Conics & 3D Vectors',
    highYieldTopicsKm: ['ពិជគណិត៖ កុំផ្លិច លីមីត ដេរីវេ & អាំងតេក្រាល', 'ពិជគណិត៖ ប្រូបាប៊ីលីតេ', 'ធរណីមាត្រ៖ កោណិច និងវ៉ិចទ័រ 3D'],
    highYieldTopicsEn: ['Algebra: Complex, Limits, Derivatives & Integrals', 'Algebra: Probability', 'Geometry: Conic Sections & 3D Vectors'],
    pastExamsCount: 12,
    flashcardDeckCount: 45
  },
  {
    id: 'physics',
    nameKm: 'រូបវិទ្យា',
    nameEn: 'Physics',
    code: 'PHYS-12',
    stream: 'science',
    coefficient: 3,
    examMinutes: 80,
    icon: 'Zap',
    color: '#2563EB',
    bgLight: '#DBEAFE',
    borderColor: '#BFDBFE',
    totalLessons: 10,
    completedLessons: 1,
    descriptionKm: 'ទែម៉ូឌីណាមិច គោលការណ៍រលកនិងរលកតម្រួត អាំងទែផេរ៉ង់ រលកជញ្ជ្រំ ដែនម៉ាញេទិច អាំងឌុចស្យុង អូតូអាំងឌុចស្យុង និងសៀគ្វីចរន្តឆ្លាស់ RLC',
    descriptionEn: 'Thermodynamics, Wave Superposition, Interference, Standing Waves, Magnetic Forces, Faraday Induction, RL/LC & AC RLC Circuits',
    highYieldTopicsKm: ['ទែម៉ូឌីណាមិច និងម៉ាស៊ីន Carnot', 'រលកតម្រួត អាំងទែផេរ៉ង់ និងរលកជញ្ជ្រំ', 'ដែនម៉ាញេទិច និងអាំងឌុចស្យុង', 'សៀគ្វីចរន្តឆ្លាស់ RLC & រ៉េសូណង់'],
    highYieldTopicsEn: ['Thermodynamics & Carnot Engines', 'Wave Superposition, Interference & Standing Waves', 'Magnetic Induction & Self-Induction', 'AC RLC Resonance & Transformers'],
    pastExamsCount: 10,
    flashcardDeckCount: 38
  },
  {
    id: 'chemistry',
    nameKm: 'គីមីវិទ្យា',
    nameEn: 'Chemistry',
    code: 'CHEM-12',
    stream: 'science',
    coefficient: 3,
    examMinutes: 80,
    icon: 'FlaskConical',
    color: '#059669',
    bgLight: '#D1FAE5',
    borderColor: '#A7F3D0',
    totalLessons: 8,
    completedLessons: 1,
    descriptionKm: 'ស៊ីនេទិចគីមី សូលុយស្យុងទឹក អាស៊ីត-បាស pH អត្រាកម្ម លំនឹងគីមី និងគីមីសរីរាង្គ',
    descriptionEn: 'Chemical Kinetics, Aqueous Solutions, Acids-Bases & pH, Equilibrium, Esters, Amines & Amino Acids',
    highYieldTopicsKm: ['ស៊ីនេទិចគីមី និងច្បាប់កាម៉ា', 'pH សូលុយស្យុង អត្រាកម្ម និងលំនឹង', 'អេស្ទែ សាប៊ូកម្ម និងគ្លីសេរីត', 'អាមីន អាមីណូអាស៊ីត និងប្រហើរ'],
    highYieldTopicsEn: ['Kinetics & Gamma Redox Rule', 'pH Calculations, Titration & Ka/Kb', 'Esters, Fats & Saponification', 'Amines, Amino Acids & Aromatics'],
    pastExamsCount: 11,
    flashcardDeckCount: 42
  },
  {
    id: 'biology',
    nameKm: 'ជីវវិទ្យា',
    nameEn: 'Biology',
    code: 'BIO-12',
    stream: 'science',
    coefficient: 3,
    examMinutes: 80,
    icon: 'Dna',
    color: '#10B981',
    bgLight: '#ECFDF5',
    borderColor: '#D1FAE5',
    totalLessons: 3,
    completedLessons: 1,
    descriptionKm: 'ក្រុមរូបមន្ត ADN ទាំង ១១ ពាក្យបច្ចេកទេស ស្វ័យតម្រូវ ADN និងកម្រងលំហាត់ ៤៣០',
    descriptionEn: 'All 11 DNA Formula Groups, Strand Ratios, Replication Cycles & 430 BACII DNA Drills',
    highYieldTopicsKm: ['ប្រវែង ជំហាន ម៉ាស និងសម្ព័ន្ធ $\\text{ADN}$', 'ស្វ័យតម្រូវ $\\text{ADN}$ $n$ ដង $(2^n - 1)$', 'ទំនាក់ទំនងច្រវាក់ទី១ និងច្រវាក់ទី២', 'វិញ្ញាសាបាក់ឌុប $\\text{ADN}$ 2011–2021'],
    highYieldTopicsEn: ['DNA Length, Turns & H-Bonds', 'DNA Replication $(2^n - 1)$', 'Single-Strand Base Percentages', 'BACII Past Genetics Papers'],
    pastExamsCount: 9,
    flashcardDeckCount: 34
  },
  {
    id: 'khmer',
    nameKm: 'ភាសាខ្មែរ',
    nameEn: 'Khmer Literature',
    code: 'KHM-12',
    stream: 'both',
    coefficient: 4,
    examMinutes: 80,
    icon: 'BookOpen',
    color: '#B45309',
    bgLight: '#FEF3C7',
    borderColor: '#FDE68A',
    totalLessons: 2,
    completedLessons: 1,
    descriptionKm: 'តែងសេចក្ដីពន្យល់-ពិភាក្សា-ប្រៀបធៀប អក្សរសិល្ប៍ទុំទាវ កុលាបប៉ៃលិន ព្រះអាទិត្យថ្មីរះលើផែនដីចាស់ និងវិភាគ MoEYS',
    descriptionEn: 'MoEYS BACII Essay Blueprints, Linguistics & Literary Analysis (Tum Teav, Kulap Pailin, New Sun Over Old Earth)',
    highYieldTopicsKm: ['តែងសេចក្ដីពន្យល់-ពិភាក្សា-ប្រៀបធៀប', 'អក្សរសិល្ប៍៖ ទុំទាវ កុលាបប៉ៃលិន & ព្រះអាទិត្យថ្មី', 'ភាសាវិទ្យា និងអក្ខរាវិរុទ្ធ'],
    highYieldTopicsEn: ['Explanatory, Discussion & Comparative Essays', 'MoEYS Literature: Tum Teav & Kulap Pailin', 'Khmer Linguistics & Orthography'],
    pastExamsCount: 14,
    flashcardDeckCount: 50
  },
  {
    id: 'english',
    nameKm: 'ភាសាអង់គ្លេស',
    nameEn: 'English',
    code: 'ENG-12',
    stream: 'both',
    coefficient: 2,
    examMinutes: 50,
    icon: 'Languages',
    color: '#E11D48',
    bgLight: '#FFE4E6',
    borderColor: '#FECDD3',
    totalLessons: 2,
    completedLessons: 1,
    descriptionKm: 'វេយ្យាករណ៍ប្រឡងបាក់ឌុប MoEYS (Tenses, Conditionals, Passive, Relative Clauses) និងគន្លឹះ Cloze & Essay',
    descriptionEn: 'BACII Exam-Style Grammar (Tenses, Conditionals 0–3, Passive, Reported Speech, S-V Agreement) & Cloze Strategies',
    highYieldTopicsKm: ['Tenses & Conditionals (Types 0–3)', 'Passive Voice, Reported Speech & Relative Clauses', 'BACII Cloze, Error Spotting & 120-Word Essay'],
    highYieldTopicsEn: ['Tenses & Conditionals (Types 0–3)', 'Passive Voice & Reported Speech', 'BACII Cloze, Error Spotting & 120-Word Essay'],
    pastExamsCount: 11,
    flashcardDeckCount: 40
  }
];

export const flashcardsData: Flashcard[] = [
  {
    id: 'fc-1',
    subjectId: 'math',
    questionKm: 'តើអ្វីជារូបមន្តដេរីវេនៃអនុគមន៍ $f(x) = \\ln(u(x))$?',
    questionEn: 'What is the derivative formula for $f(x) = \\ln(u(x))$?',
    answerKm: "$f'(x) = \\dfrac{u'(x)}{u(x)}$",
    answerEn: "$f'(x) = \\dfrac{u'(x)}{u(x)}$",
    formulaOrHint: "$(\\ln u)' = \\dfrac{u'}{u}$",
    categoryKm: 'ដេរីវេ',
    categoryEn: 'Derivatives'
  },
  {
    id: 'fc-2',
    subjectId: 'math',
    questionKm: 'តើអាំងតេក្រាលដោយផ្នែកមានរូបមន្តដូចម្ដេច?',
    questionEn: 'What is the formula for integration by parts?',
    answerKm: '$\\int u\\,dv = uv - \\int v\\,du$',
    answerEn: '$\\int u\\,dv = uv - \\int v\\,du$',
    formulaOrHint: 'ចាំងាយ៖ "អ៊ូវេ ដក អាំងតេក្រាល វេដេអ៊ូ" ($\\text{ILATE}$)',
    categoryKm: 'អាំងតេក្រាល',
    categoryEn: 'Integrals'
  },
  {
    id: 'fc-3',
    subjectId: 'math',
    questionKm: 'ទម្រង់ត្រីកោណមាត្រនៃចំនួនកុំផ្លិច $z = a + bi$ គឺអ្វី?',
    questionEn: 'What is the trigonometric form of complex number $z = a + bi$?',
    answerKm: '$z = r(\\cos\\theta + i\\sin\\theta)$ ដែល $r = \\sqrt{a^2 + b^2}$ និង $\\tan\\theta = \\dfrac{b}{a}$',
    answerEn: '$z = r(\\cos\\theta + i\\sin\\theta)$ where $r = \\sqrt{a^2 + b^2}$ and $\\tan\\theta = \\dfrac{b}{a}$',
    formulaOrHint: '$r$ គឺម៉ូឌុល, $\\theta$ គឺអាគុយម៉ង់',
    categoryKm: 'កុំផ្លិច',
    categoryEn: 'Complex Numbers'
  },
  {
    id: 'fc-4',
    subjectId: 'physics',
    questionKm: 'តើរូបមន្តខួប $T$ នៃប៉ោលទោលគិតយ៉ាងដូចម្ដេច?',
    questionEn: 'What is the formula for the period $T$ of a simple pendulum?',
    answerKm: '$T = 2\\pi\\sqrt{\\dfrac{\\ell}{g}}$',
    answerEn: '$T = 2\\pi\\sqrt{\\dfrac{\\ell}{g}}$',
    formulaOrHint: '$\\ell$ ជាប្រវែងខ្សែ ($\\text{m}$), $g$ ជាសំទុះទំនាញដី ($\\text{m/s}^2$)',
    categoryKm: 'លំយោលមេកានិច',
    categoryEn: 'Mechanics'
  },
  {
    id: 'fc-5',
    subjectId: 'physics',
    questionKm: 'រូបមន្តថាមពលប្រសិទ្ធភាពម៉ាស៊ីន Carnot $\\eta_{\\text{max}}$ គិតយ៉ាងដូចម្តេច?',
    questionEn: 'What is the maximum efficiency formula $\\eta_{\\text{max}}$ of a Carnot heat engine?',
    answerKm: '$\\eta_{\\text{max}} = 1 - \\dfrac{T_C}{T_H}$ (សីតុណ្ហភាពជា Kelvin)',
    answerEn: '$\\eta_{\\text{max}} = 1 - \\dfrac{T_C}{T_H}$ (temperatures in Kelvin)',
    formulaOrHint: '$T(\\text{K}) = t(^\\circ\\text{C}) + 273$',
    categoryKm: 'ទែម៉ូឌីណាមិច',
    categoryEn: 'Thermodynamics'
  },
  {
    id: 'fc-6',
    subjectId: 'chemistry',
    questionKm: 'តើប្រតិកម្មអេស្ទែរកម្ម (Esterification) កើតចេញពីអ្វី?',
    questionEn: 'What reaction produces an ester (Esterification)?',
    answerKm: '$\\text{R-COOH} + \\text{R\'-OH} \\rightleftharpoons \\text{R-COO-R\'} + \\text{H}_2\\text{O}$',
    answerEn: '$\\text{R-COOH} + \\text{R\'-OH} \\rightleftharpoons \\text{R-COO-R\'} + \\text{H}_2\\text{O}$',
    formulaOrHint: 'ឧទាហរណ៍៖ $\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$',
    categoryKm: 'គីមីសរីរាង្គ',
    categoryEn: 'Organic Chemistry'
  },
  {
    id: 'fc-7',
    subjectId: 'chemistry',
    questionKm: 'តើ $\\text{pH}$ នៃសូលុយស្យុងគណនាតាមរូបមន្តអ្វី?',
    questionEn: 'How is the $\\text{pH}$ of an aqueous solution calculated?',
    answerKm: '$\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$ ឬ $[\\text{H}_3\\text{O}^+] = 10^{-\\text{pH}}$',
    answerEn: '$\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$ or $[\\text{H}_3\\text{O}^+] = 10^{-\\text{pH}}$',
    formulaOrHint: 'នៅ $25^\\circ\\text{C}$៖ $\\text{pH} + \\text{pOH} = 14$',
    categoryKm: 'អាស៊ីត-បាស',
    categoryEn: 'Acids & Bases'
  },
  {
    id: 'fc-8',
    subjectId: 'biology',
    questionKm: 'តើច្បាប់ទី១ របស់ Mendel ស្ដីពីអ្វី?',
    questionEn: "What is Mendel's First Law (Law of Segregation)?",
    answerKm: 'ច្បាប់ឯកសណ្ឋាននៃកូនកាត់ជំនាន់ទី១ ($F_1$)៖ នៅពេលបង្កាត់មេបាពូជសុទ្ធខុសគ្នាត្រង់លក្ខណៈផ្ទុយគ្នា កូន $F_1$ មានលក្ខណៈដូចគ្នាទាំងអស់',
    answerEn: 'Law of Segregation: Offspring in $F_1$ generation are uniform, displaying the dominant trait when purebred parents with contrasting traits cross.',
    formulaOrHint: 'សមាមាត្រ $F_2$ បន្ទាប់ពីស្វ័យបង្កាត់គឺ $3:1$ (កូនកាត់ឯកលក្ខណៈ)',
    categoryKm: 'ពន្ធុវិទ្យា',
    categoryEn: 'Genetics'
  },
  {
    id: 'fc-9',
    subjectId: 'khmer',
    questionKm: 'តើរឿងទុំទាវជាស្នាដៃរបស់កវីរូបណា និងនិពន្ធក្នុងសតវត្សទីប៉ុន្មាន?',
    questionEn: 'Who authored Tum Teav and in which century was it written?',
    answerKm: 'និពន្ធដោយ ភិក្ខុ សោម នៅឆ្នាំ ១៩១៥ (ដើមសតវត្សទី២០ ក្នុងរជ្ជកាលព្រះបាទស៊ីសុវត្ថិ)',
    answerEn: 'Authored by Venerable Preah Botumthera Som in 1915 (early 20th century under King Sisowath)',
    formulaOrHint: 'រឿងស្នេហាអភ័ព្វឆ្លុះបញ្ចាំងពីសង្គមសក្តិភូមិខ្មែរ',
    categoryKm: 'អក្សរសិល្ប៍',
    categoryEn: 'Literature'
  }
];

export const pastExamsData: PastExam[] = [
  {
    id: 'bacii-math-2024',
    subjectId: 'math',
    year: 2024,
    session: 'សម័យប្រឡង៖ ០៨ តុលា ២០២៤',
    stream: 'science',
    titleKm: 'វិញ្ញាសាគណិតវិទ្យា បាក់ឌុប ២០២៤ (ថ្នាក់វិទ្យាសាស្ត្រ)',
    titleEn: 'BACII Mathematics Exam 2024 (Science Stream)',
    durationMinutes: 150,
    totalScore: 125,
    pdfAvailable: true,
    solutionAvailable: true,
    difficulty: 'Challenging',
    sampleQuestions: [
      {
        questionNumber: 1,
        points: 20,
        promptKm: 'គណនាលីមីតខាងក្រោម៖ $A = \\lim_{x\\to 0} \\dfrac{e^{3x} - 1}{x}$ និង $B = \\lim_{x\\to +\\infty} \\dfrac{2x^2 - 3x + 1}{x^2 + 5}$',
        promptEn: 'Calculate the following limits: $A = \\lim_{x\\to 0} \\dfrac{e^{3x} - 1}{x}$ and $B = \\lim_{x\\to +\\infty} \\dfrac{2x^2 - 3x + 1}{x^2 + 5}$',
        hintKm: 'ប្រើរូបមន្ត $\\lim_{u\\to 0}\\dfrac{e^u-1}{u}=1$ ចំពោះ $A$; ចែកដឺក្រេខ្ពស់បំផុត $x^2$ ចំពោះ $B$',
        hintEn: 'Use $\\lim_{u\\to 0}\\frac{e^u-1}{u}=1$ for $A$; divide by highest degree $x^2$ for $B$'
      },
      {
        questionNumber: 2,
        points: 25,
        promptKm: 'គេមានចំនួនកុំផ្លិច $z_1 = 1 + i\\sqrt{3}$ និង $z_2 = \\sqrt{2} - i\\sqrt{2}$។ គណនាផលគុណ $z_1 \\times z_2$ រួចសរសេរជាទម្រង់ត្រីកោណមាត្រ។',
        promptEn: 'Given complex numbers $z_1 = 1 + i\\sqrt{3}$ and $z_2 = \\sqrt{2} - i\\sqrt{2}$. Compute the product $z_1 \\times z_2$ and express in trigonometric form.',
        hintKm: 'រកម៉ូឌុល $|z_1| = 2, |z_2| = 2$ និងអាគុយម៉ង់ $\\arg(z_1) = \\frac{\\pi}{3}, \\arg(z_2) = -\\frac{\\pi}{4}$',
        hintEn: 'Find modulus $|z_1| = 2, |z_2| = 2$ and arguments $\\arg(z_1) = \\frac{\\pi}{3}, \\arg(z_2) = -\\frac{\\pi}{4}$'
      }
    ]
  },
  {
    id: 'bacii-phys-2024',
    subjectId: 'physics',
    year: 2024,
    session: 'សម័យប្រឡង៖ ០៨ តុលា ២០២៤',
    stream: 'science',
    titleKm: 'វិញ្ញាសារូបវិទ្យា បាក់ឌុប ២០២៤ (ថ្នាក់វិទ្យាសាស្ត្រ)',
    titleEn: 'BACII Physics Exam 2024 (Science Stream)',
    durationMinutes: 90,
    totalScore: 75,
    pdfAvailable: true,
    solutionAvailable: true,
    difficulty: 'Medium',
    sampleQuestions: [
      {
        questionNumber: 1,
        points: 15,
        promptKm: 'ប៉ោលទោលមួយមានប្រវែង $\\ell = 1\\text{ m}$។ យក $g = \\pi^2 \\approx 9.8\\text{ m/s}^2$។ គណនាខួបលំយោល $T$ និងប្រេកង់ $f$។',
        promptEn: 'A simple pendulum has length $\\ell = 1\\text{ m}$. Given $g = \\pi^2 \\approx 9.8\\text{ m/s}^2$. Compute oscillation period $T$ and frequency $f$.',
        hintKm: '$T = 2\\pi\\sqrt{\\frac{\\ell}{g}} = 2\\pi\\sqrt{\\frac{1}{\\pi^2}} = 2\\text{ s};\\; f = \\frac{1}{T} = 0.5\\text{ Hz}$',
        hintEn: '$T = 2\\pi\\sqrt{\\frac{\\ell}{g}} = 2\\text{ s};\\; f = \\frac{1}{T} = 0.5\\text{ Hz}$'
      }
    ]
  },
  {
    id: 'bacii-chem-2024',
    subjectId: 'chemistry',
    year: 2024,
    session: 'សម័យប្រឡង៖ ០៨ តុលា ២០២៤',
    stream: 'science',
    titleKm: 'វិញ្ញាសាគីមីវិទ្យា បាក់ឌុប ២០២៤ (ថ្នាក់វិទ្យាសាស្ត្រ)',
    titleEn: 'BACII Chemistry Exam 2024 (Science Stream)',
    durationMinutes: 90,
    totalScore: 75,
    pdfAvailable: true,
    solutionAvailable: true,
    difficulty: 'Medium',
    sampleQuestions: [
      {
        questionNumber: 1,
        points: 20,
        promptKm: 'សរសេរសមីការតុល្យការនៃប្រតិកម្មរវាង អាស៊ីតអេតាណូអ៊ិច ($\\text{CH}_3\\text{COOH}$) ជាមួយ អេតាណុល ($\\text{C}_2\\text{H}_5\\text{OH}$) ដោយមានវត្តមាន $\\text{H}_2\\text{SO}_4$ ខាប់។ ប្រាប់ឈ្មោះផលិផលដែលទទួលបាន។',
        promptEn: 'Write the balanced chemical equation between ethanoic acid ($\\text{CH}_3\\text{COOH}$) and ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$) with concentrated $\\text{H}_2\\text{SO}_4$. Name the resulting products.',
        hintKm: 'ផលិផលគឺ អេទីលអេតាណូអាត (អេស្ទែ) និងទឹក ($\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$)',
        hintEn: 'Product is ethyl ethanoate (ester) and water ($\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$)'
      }
    ]
  },
  {
    id: 'bacii-khmer-2024',
    subjectId: 'khmer',
    year: 2024,
    session: 'សម័យប្រឡង៖ ០៩ តុលា ២០២៤',
    stream: 'both',
    titleKm: 'វិញ្ញាសាអក្សរសាស្ត្រខ្មែរ បាក់ឌុប ២០២៤',
    titleEn: 'BACII Khmer Literature Exam 2024',
    durationMinutes: 150,
    totalScore: 100,
    pdfAvailable: true,
    solutionAvailable: true,
    difficulty: 'Medium',
    sampleQuestions: [
      {
        questionNumber: 1,
        points: 60,
        promptKm: 'ប្រធានតែងសេចក្តី៖ សុភាសិតខ្មែរពោលថា "ចេះដប់មិនស្មើប្រសប់មួយ"។ ចូរពន្យល់ និងបង្ហាញទស្សនៈរបស់អ្នកចំពោះសុភាសិតនេះ ក្នុងការកសាងសមត្ថភាពយុវជនសម័យទំនើប។',
        promptEn: 'Essay Prompt: Reflect on the Khmer proverb "Knowing ten is not equal to mastering one skillfully" in developing youth capabilities today.',
        hintKm: 'សេចក្ដីផ្ដើម (លំនាំបញ្ហា, ចំណោទ), តួសេចក្ដី (ពន្យល់ពាក្យ "ចេះដប់", "ប្រសប់មួយ", លើកឧទាហរណ៍ជាក់ស្ដែង), បញ្ចប់សេចក្ដី (វាយតម្លៃ និងចំណាប់អារម្មណ៍ផ្ទាល់ខ្លួន)',
        hintEn: 'Structure: Introduction (Context), Body (Define breadth vs deep mastery, real life examples), Conclusion (Personal verdict)'
      }
    ]
  }
];

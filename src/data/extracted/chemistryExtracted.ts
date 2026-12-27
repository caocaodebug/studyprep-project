import { StudyLesson } from '../../types';

export const chemistryExtractedLessons: StudyLesson[] = [
  // ================= CHAPTER 1: KINETICS (3 SEPARATE LESSONS) =================
  {
    id: 'chem-redox',
    subjectId: 'chemistry',
    chapterKm: 'ជំពូកទី១៖ ស៊ីនេទិចគីមី · មេរៀនទី១',
    chapterEn: 'Chapter 1: Chemical Kinetics · Lesson 1',
    titleKm: 'ប្រតិកម្មអុកស៊ីដូរេដុកម្ម',
    titleEn: 'Redox Half-Equations & Gamma Rule',
    sourceFileName: 'Chemistry_f895041e.pdf',
    sourceFileUrl: '/assets/aistudio/Chemistry_f895041e.pdf',
    sourcePages: 'pp. 1–18',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Chemistry_f895041e.pdf (ទំព័រ ១–១៨)៖ គូអុកស៊ីដូរេដុកម្ម $\\text{Ox}/\\text{Red}$, កន្លះសមីការអេឡិចត្រុង វិធានកាម៉ា ($\\gamma$) និងការថ្លឹងសមីការក្នុងមជ្ឈដ្ឋានអាស៊ីត។',
    overviewEn:
      'Verified from Chemistry_f895041e.pdf (pp. 1–18): Redox couples $\\text{Ox}/\\text{Red}$, electron half-equations in acidic medium, and Gamma spontaneous reaction rule.',
    sourceAnomalies: [
      'Source PDF p.16 Example 18 has a print typo "0/0.5 = 1/n" where "2/0.5" was intended.',
    ],
    formulas: [
      {
        id: 'chem-f-red1',
        nameKm: 'កន្លះសមីការអេឡិចត្រុង និងវិធានកាម៉ា ($\\gamma$)',
        nameEn: 'Electron Half-Equations & Gamma Rule',
        expression: '$$\\text{Ox}_1 + n_1 e^- \\rightleftharpoons \\text{Red}_1, \\qquad E^\\circ(\\text{Ox}_1/\\text{Red}_1) > E^\\circ(\\text{Ox}_2/\\text{Red}_2) \\implies \\text{Ox}_1 + \\text{Red}_2 \\to \\text{Red}_1 + \\text{Ox}_2$$',
        explanationKm:
          'អុកស៊ីតករខ្លាំងបំផុត ($\\text{Ox}_1$ មាន $E^\\circ$ ធំជាង) ធ្វើប្រតិកម្មជាមួយរេដុករខ្លាំងបំផុត ($\\text{Red}_2$ មាន $E^\\circ$ តូចជាង)។ ថ្លឹង $\\text{O}$ ដោយ $\\text{H}_2\\text{O}$ និង $\\text{H}$ ដោយ $\\text{H}^+$។',
        explanationEn:
          'Strongest oxidant reacts spontaneously with strongest reductant (Gamma rule). Balance O with $\\text{H}_2\\text{O}$, H with $\\text{H}^+$, and charge with $e^-$.',
        sourcePage: 'Chemistry_f895041e.pdf pp. 2–15',
        directExercise: {
          id: 'chem-f-red1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ថ្លឹងសមីការ $\\text{MnO}_4^-$ និង $\\text{Fe}^{2+}$',
          titleEn: 'Direct Application: Balancing Permanganate & Iron(II)',
          promptKm: 'សរសេរសមីការតុល្យការរវាងគូ $\\text{MnO}_4^-/\\text{Mn}^{2+}$ និង $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ ក្នុងមជ្ឈដ្ឋានអាស៊ីត ($\\text{H}^+$)។',
          promptEn: 'Balance the redox reaction between $\\text{MnO}_4^-/\\text{Mn}^{2+}$ and $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ in acidic solution.',
          stepsKm: [
            'រេដុកម្ម៖ $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$ (x1)',
            'អុកស៊ីតកម្ម៖ $\\text{Fe}^{2+} \\to \\text{Fe}^{3+} + e^-$ (x5)',
            'បូកបញ្ចូលគ្នា៖ $\\text{MnO}_4^- + 5\\text{Fe}^{2+} + 8\\text{H}^+ \\to \\text{Mn}^{2+} + 5\\text{Fe}^{3+} + 4\\text{H}_2\\text{O}$។',
          ],
          stepsEn: [
            'Multiply $\\text{Fe}^{2+} \\to \\text{Fe}^{3+} + e^-$ by $5$ to match $5e^-$ of $\\text{MnO}_4^-$.',
            'Net: $\\text{MnO}_4^- + 5\\text{Fe}^{2+} + 8\\text{H}^+ \\to \\text{Mn}^{2+} + 5\\text{Fe}^{3+} + 4\\text{H}_2\\text{O}$.',
          ],
          answerKm: '$\\text{MnO}_4^- + 5\\text{Fe}^{2+} + 8\\text{H}^+ \\to \\text{Mn}^{2+} + 5\\text{Fe}^{3+} + 4\\text{H}_2\\text{O}$',
          answerEn: '$\\text{MnO}_4^- + 5\\text{Fe}^{2+} + 8\\text{H}^+ \\to \\text{Mn}^{2+} + 5\\text{Fe}^{3+} + 4\\text{H}_2\\text{O}$',
          difficulty: 'Easy',
          sourcePage: 'Chemistry_f895041e.pdf p. 11',
          isOriginalFromPdf: true,
        },
        mediumExercise: {
          id: 'chem-f-red1-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ ប្រើវិធានកាម៉ា ($\gamma$) ទាយទិសដៅប្រតិកម្ម និងថ្លឹងមជ្ឈដ្ឋានអាស៊ីត',
          titleEn: 'Medium (Untold Rule): Predicting Reaction via Gamma Rule Before Balancing',
          promptKm: 'គេឱ្យ $E^\\circ(\\text{Cr}_2\\text{O}_7^{2-}/\\text{Cr}^{3+}) = +1.33\\;\\text{V}$ និង $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0.77\\;\\text{V}$។ តើប្រភេទណាខ្លះប្រតិកម្មកើតឯង? ចូរសរសេរសមីការតុល្យការ។',
          promptEn: 'Given $E^\\circ(\\text{Cr}_2\\text{O}_7^{2-}/\\text{Cr}^{3+}) = +1.33\\;\\text{V}$ and $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0.77\\;\\text{V}$, identify the spontaneous reactants and balance the net equation.',
          stepsKm: [
            'តាមវិធាន $\\gamma$: អុកស៊ីតករខ្លាំង ($E^\\circ$ ខ្ពស់ $= \\text{Cr}_2\\text{O}_7^{2-}$) ប្រតិកម្មនឹងរេដុករខ្លាំង ($E^\\circ$ ទាប $= \\text{Fe}^{2+}$)។',
            'កន្លះសមីការ៖ $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\to 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$ និង $6\\times(\\text{Fe}^{2+} \\to \\text{Fe}^{3+} + e^-)$។',
            'សមីការតុល្យការ៖ $\\text{Cr}_2\\text{O}_7^{2-} + 6\\text{Fe}^{2+} + 14\\text{H}^+ \\to 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$។',
          ],
          stepsEn: [
            'Gamma rule pairs strongest oxidant $\\text{Cr}_2\\text{O}_7^{2-}$ with strongest reductant $\\text{Fe}^{2+}$.',
            'Net balanced: $\\text{Cr}_2\\text{O}_7^{2-} + 6\\text{Fe}^{2+} + 14\\text{H}^+ \\to 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$.',
          ],
          answerKm: '$\\text{Cr}_2\\text{O}_7^{2-} + 6\\text{Fe}^{2+} + 14\\text{H}^+ \\to 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$',
          answerEn: '$\\text{Cr}_2\\text{O}_7^{2-} + 6\\text{Fe}^{2+} + 14\\text{H}^+ \\to 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$',
          difficulty: 'Medium',
          sourcePage: 'BACII Redox Gamma Check',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-red1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ស្វ័យអុកស៊ីតកម្ម-រេដុកម្ម ($\\text{Disproportionation}$) និងតុល្យការម៉ូល',
          titleEn: 'Critical Thinking: Equivalent Titration with $\\text{I}_2 / \\text{S}_2\\text{O}_3^{2-}$',
          promptKm: 'សំរិតអ៊ីយ៉ូដ $\\text{I}_2$ ដែលកកើតពី $25\\;\\text{mL}$ ល្បាយអុកស៊ីដូរេដុកម្មត្រូវបានអត្រាដោយ $20\\;\\text{mL}$ នៃ $\\text{Na}_2\\text{S}_2\\text{O}_3\\;0.10\\;\\text{M}$ តាមសមីការ $\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} \\to 2\\text{I}^- + \\text{S}_4\\text{O}_6^{2-}$។ រកកំហាប់ $[\\text{I}_2]$។',
          promptEn: '$25\\;\\text{mL}$ of iodine $\\text{I}_2$ reacts exactly with $20\\;\\text{mL}$ of $0.10\\;\\text{M}$ $\\text{S}_2\\text{O}_3^{2-}$ via $\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} \\to 2\\text{I}^- + \\text{S}_4\\text{O}_6^{2-}$. Calculate $[\\text{I}_2]$.',
          stepsKm: [
            '$n(\\text{S}_2\\text{O}_3^{2-}) = 0.10 \\times 0.020 = 2.0\\times 10^{-3}\\;\\text{mol}$។',
            'តាមសមាមាត្រម៉ូល $1:2$: $n(\\text{I}_2) = \\frac{1}{2}n(\\text{S}_2\\text{O}_3^{2-}) = 1.0\\times 10^{-3}\\;\\text{mol}$។',
            '$[\\text{I}_2] = \\dfrac{1.0\\times 10^{-3}}{0.025} = 0.04\\;\\text{M}$។',
          ],
          stepsEn: [
            '$n(\\text{I}_2) = \\frac{1}{2}(0.10\\times 0.020) = 1.0\\times 10^{-3}\\;\\text{mol}$.',
            '$[\\text{I}_2] = 1.0\\times 10^{-3} / 0.025 = 0.04\\;\\text{M}$.',
          ],
          answerKm: '$[\\text{I}_2] = 0.04\\;\\text{M}$',
          answerEn: '$[\\text{I}_2] = 0.04\\;\\text{M}$',
          difficulty: 'Hard',
          sourcePage: 'Chemistry_f895041e.pdf p. 17',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'chem-f-red2',
        nameKm: 'ចំនួនអុកស៊ីតកម្ម (Oxidation Number) និងការថ្លឹងក្នុងមជ្ឈដ្ឋានបាស',
        nameEn: 'Oxidation Numbers, Disproportionation & Basic Medium',
        expression: '$$\\sum n_{\\text{ox}} = \\text{Charge}, \\qquad \\text{Basic: neutralize } \\text{H}^+ \\text{ with } \\text{OH}^- \\;(\\text{H}^++\\text{OH}^-\\to\\text{H}_2\\text{O})$$',
        explanationKm:
          'ធម្មតា $\\text{H}=+1$, $\\text{O}=-2$ (លើកលែង $\\text{H}_2\\text{O}_2$ ដែល $\\text{O}=-1$) និងអាល់កាឡាំង $=+1$។ កំណត់ចំនួនអេឡិចត្រុងបាត់/ទទួលដោយ $\\Delta n_{\\text{ox}}$។',
        explanationEn:
          'Track electron counts via $\\Delta(\\text{ox. state})$: usually $\\text{H}=+1, \\text{O}=-2$ (except peroxides $\\text{O}=-1$). Add equal $\\text{OH}^-$ to both sides to convert acidic half-reactions into basic.',
        sourcePage: 'MoEYS Grade 12 Chemistry Redox Supplement',
        directExercise: {
          id: 'chem-f-red2-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ រកចំនួនអុកស៊ីតកម្មក្នុងអ៊ីយ៉ុងស្មុគស្មាញ',
          titleEn: 'Direct Application: Oxidation State of Cr in Dichromate',
          promptKm: 'គណនាចំនួនអុកស៊ីតកម្មនៃ $\\text{Cr}$ ក្នុង $\\text{Cr}_2\\text{O}_7^{2-}$ និង $\\text{S}$ ក្នុង $\\text{S}_2\\text{O}_3^{2-}$។',
          promptEn: 'Determine oxidation state of $\\text{Cr}$ in $\\text{Cr}_2\\text{O}_7^{2-}$ and $\\text{S}$ in $\\text{S}_2\\text{O}_3^{2-}$.',
          stepsKm: [
            '$2x + 7(-2) = -2 \\implies 2x = +12 \\implies \\text{Cr} = +6$។',
            '$2y + 3(-2) = -2 \\implies 2y = +4 \\implies \\text{S} = +2$។',
          ],
          stepsEn: [
            '$2x - 14 = -2 \\implies \\text{Cr} = +6$; $2y - 6 = -2 \\implies \\text{S} = +2$.',
          ],
          answerKm: '$\\text{Cr} = +6,\\; \\text{S} = +2$',
          answerEn: '$\\text{Cr} = +6,\\; \\text{S} = +2$',
          difficulty: 'Easy',
          sourcePage: 'BACII Redox Fundamentals',
          isOriginalFromPdf: false,
        },
        mediumExercise: {
          id: 'chem-f-red2-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ អន្ទាក់ចំនួនអុកស៊ីតកម្មក្នុងប៉ែរអុកស៊ីត $\\text{H}_2\\text{O}_2$',
          titleEn: 'Medium (Untold Rule): Peroxide Oxygen ($-1$) vs $\\text{MnO}_4^-$',
          promptKm: 'កំណត់ចំនួនអុកស៊ីតកម្ម $\\text{O}$ ក្នុង $\\text{H}_2\\text{O}_2$ និងថ្លឹងសមីការ $\\text{MnO}_4^- + \\text{H}_2\\text{O}_2 + \\text{H}^+ \\to \\text{Mn}^{2+} + \\text{O}_2 + \\text{H}_2\\text{O}$។',
          promptEn: 'Find the oxidation state of $\\text{O}$ in $\\text{H}_2\\text{O}_2$ and balance $\\text{MnO}_4^- + \\text{H}_2\\text{O}_2 + \\text{H}^+ \\to \\text{Mn}^{2+} + \\text{O}_2 + \\text{H}_2\\text{O}$.',
          stepsKm: [
            'វិធានបន្ថែម៖ ក្នុងប៉ែរអុកស៊ីត $\\text{H}_2\\text{O}_2$ អុកស៊ីសែនមាន $n_{\\text{ox}}(\\text{O}) = -1$ (មិនមែន $-2$ ទេ!)។',
            '$\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$ (x2) និង $\\text{H}_2\\text{O}_2 \\to \\text{O}_2 + 2\\text{H}^+ + 2e^-$ (x5)។',
            'បូកសម្រួល $\\text{H}^+$: $2\\text{MnO}_4^- + 5\\text{H}_2\\text{O}_2 + 6\\text{H}^+ \\to 2\\text{Mn}^{2+} + 5\\text{O}_2 + 8\\text{H}_2\\text{O}$។',
          ],
          stepsEn: [
            'Exception rule: $\\text{O}$ in $\\text{H}_2\\text{O}_2$ is $-1$ ($2\\times (+1) + 2x = 0 \\implies x=-1$).',
            'Match $10e^-$: $2\\text{MnO}_4^- + 5\\text{H}_2\\text{O}_2 + 6\\text{H}^+ \\to 2\\text{Mn}^{2+} + 5\\text{O}_2 + 8\\text{H}_2\\text{O}$.',
          ],
          answerKm: '$n_{\\text{ox}}(\\text{O})=-1$; $2\\text{MnO}_4^- + 5\\text{H}_2\\text{O}_2 + 6\\text{H}^+ \\to 2\\text{Mn}^{2+} + 5\\text{O}_2 + 8\\text{H}_2\\text{O}$',
          answerEn: '$\\text{O}=-1$; $2\\text{MnO}_4^- + 5\\text{H}_2\\text{O}_2 + 6\\text{H}^+ \\to 2\\text{Mn}^{2+} + 5\\text{O}_2 + 8\\text{H}_2\\text{O}$',
          difficulty: 'Medium',
          sourcePage: 'BACII Peroxide Redox',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-red2-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ស្វ័យអុកស៊ីតកម្ម-រេដុកម្មនៃ $\\text{Cl}_2$ ក្នុង $\\text{OH}^-$',
          titleEn: 'Critical Thinking: Balancing Chlorine Disproportionation in Base',
          promptKm: 'ថ្លឹងសមីការ $\\text{Cl}_2 + \\text{OH}^- \\to \\text{Cl}^- + \\text{ClO}_3^- + \\text{H}_2\\text{O}$ និងរកសមាមាត្រម៉ូល $\\text{Cl}_2 : \\text{OH}^-$។',
          promptEn: 'Balance $\\text{Cl}_2 + \\text{OH}^- \\to \\text{Cl}^- + \\text{ClO}_3^- + \\text{H}_2\\text{O}$ and state mole ratio $\\text{Cl}_2 : \\text{OH}^-$.',
          stepsKm: [
            'រេដុកម្ម៖ $\\text{Cl}_2 + 2e^- \\to 2\\text{Cl}^-$ (x5)',
            'អុកស៊ីតកម្ម៖ $\\text{Cl}_2 + 12\\text{OH}^- \\to 2\\text{ClO}_3^- + 6\\text{H}_2\\text{O} + 10e^-$ (x1)',
            'បូកសម្រួលនឹង ២៖ $3\\text{Cl}_2 + 6\\text{OH}^- \\to 5\\text{Cl}^- + \\text{ClO}_3^- + 3\\text{H}_2\\text{O}$ (សមាមាត្រ $1:2$)។',
          ],
          stepsEn: [
            'Combine 5 reduction half-reactions with 1 oxidation and divide by 2: $3\\text{Cl}_2 + 6\\text{OH}^- \\to 5\\text{Cl}^- + \\text{ClO}_3^- + 3\\text{H}_2\\text{O}$, ratio $1:2$.',
          ],
          answerKm: '$3\\text{Cl}_2 + 6\\text{OH}^- \\to 5\\text{Cl}^- + \\text{ClO}_3^- + 3\\text{H}_2\\text{O}$',
          answerEn: '$3\\text{Cl}_2 + 6\\text{OH}^- \\to 5\\text{Cl}^- + \\text{ClO}_3^- + 3\\text{H}_2\\text{O}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Basic Redox Challenge',
          isOriginalFromPdf: false,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'chem-sn-redox',
        headingKm: 'សង្ខេបវិធានកាម៉ា & គូអុកស៊ីដូរេដុកម្មសំខាន់ៗ',
        headingEn: 'Gamma Rule & Standard Acid/Base Medium',
        pointsKm: [
          'តាមច្បាប់ $\\gamma$: អុកស៊ីតករនៅលើខាងឆ្វេង ប្រតិកម្មជាមួយរេដុករនៅក្រោមខាងស្តាំ ($E^\\circ_{\\text{ox}} > E^\\circ_{\\text{red}}$)។',
          'គូបាក់ឌុបញឹកញាប់៖ $\\text{MnO}_4^-/\\text{Mn}^{2+}$ ($5e^-$), $\\text{Cr}_2\\text{O}_7^{2-}/2\\text{Cr}^{3+}$ ($6e^-$), $\\text{H}_2\\text{O}_2/\\text{H}_2\\text{O}$ និង $\\text{O}_2/\\text{H}_2\\text{O}_2$។',
        ],
        pointsEn: [
          'Always remember electron counts: $\\text{MnO}_4^-\\to\\text{Mn}^{2+}$ takes $5e^-$, $\\text{Cr}_2\\text{O}_7^{2-}\\to 2\\text{Cr}^{3+}$ takes $6e^-$.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'ផ្ទៀងផ្ទាត់សមីការរេដុកម្មបន្ទាប់ពីថ្លឹងរួច៖ ផលបូកបន្ទុកអគ្គិសនីខាងឆ្វេងត្រូវស្មើខាងស្តាំជានិច្ច!',
    ],
    tipsAndTricksEn: [
      'Final check for every balanced redox equation: total net ionic charge on left = total net ionic charge on right.',
    ],
  },
  {
    id: 'chem-reaction-rate',
    subjectId: 'chemistry',
    chapterKm: 'ជំពូកទី១៖ ស៊ីនេទិចគីមី · មេរៀនទី២',
    chapterEn: 'Chapter 1: Chemical Kinetics · Lesson 2',
    titleKm: 'ល្បឿនប្រតិកម្ម',
    titleEn: 'Reaction Rates & Half-Life',
    sourceFileName: 'Chemistry_f895041e.pdf',
    sourceFileUrl: '/assets/aistudio/Chemistry_f895041e.pdf',
    sourcePages: 'pp. 19–44',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Chemistry_f895041e.pdf (ទំព័រ ១៩–៤៤)៖ ល្បឿនមធ្យមនៃការកកើត និងការបំបាត់ ល្បឿនខណៈ (ជម្រាលបន្ទាត់ប៉ះ) ទំនាក់ទំនងស្តូស្យូម៉ែត្រ និងពាក់កណ្តាលជីវិត $t_{1/2}$។',
    overviewEn:
      'Verified from Chemistry_f895041e.pdf (pp. 19–44): Average and instantaneous rates, tangent slopes, stoichiometric rate ratios, and reaction half-life $t_{1/2}$.',
    sourceAnomalies: [
      'Source PDF p.42 unit conversion has "60" where "1/60" applies.',
    ],
    formulas: [
      {
        id: 'chem-f-kin1',
        nameKm: 'ល្បឿនមធ្យម ល្បឿនខណៈ និងពាក់កណ្តាលជីវិត',
        nameEn: 'Average/Instantaneous Rates & Half-Life',
        expression: '$$V_m(P) = \\frac{C_2 - C_1}{t_2 - t_1}, \\qquad V_m(R) = -\\frac{C_2 - C_1}{t_2 - t_1}, \\qquad V = -\\frac{1}{a}\\frac{d[A]}{dt} = \\frac{1}{c}\\frac{d[C]}{dt}, \\qquad [R]_0 = \\frac{C_i V_i}{V_{\\text{total}}}$$',
        explanationKm:
          'ពាក់កណ្តាលជីវិត $t_{1/2}$ គឺជារយៈពេលដែលផលិផលកកើតបានពាក់កណ្តាលតម្លៃអតិបរមា $[P]_\\infty / 2$ ។',
        explanationEn:
          'Stoichiometric coefficients normalize reaction rate; half-life $t_{1/2}$ reaches $[P]_\\infty / 2$.',
        sourcePage: 'Chemistry_f895041e.pdf pp. 19–36',
        directExercise: {
          id: 'chem-f-kin1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ កំហាប់ដើមល្បាយប្រតិកម្ម (ទំព័រ ២៥)',
          titleEn: 'Direct Application: Initial Concentration After Mixing (p. 25)',
          promptKm: 'លាយ $50\\;\\text{mL}$ នៃ $\\text{KI}\\;0.2\\;\\text{M}$ ជាមួយ $50\\;\\text{mL}$ នៃ $\\text{S}_2\\text{O}_8^{2-}\\;0.1\\;\\text{M}$។ រក $[\\text{I}^-]_0$ និង $[\\text{S}_2\\text{O}_8^{2-}]_0$។',
          promptEn: 'Mix $50\\;\\text{mL}$ of $0.2\\;\\text{M}$ $\\text{KI}$ with $50\\;\\text{mL}$ of $0.1\\;\\text{M}$ $\\text{S}_2\\text{O}_8^{2-}$. Find $[\\text{I}^-]_0$ and $[\\text{S}_2\\text{O}_8^{2-}]_0$.',
          stepsKm: [
            '$V_{\\text{total}} = 50 + 50 = 100\\;\\text{mL}$។',
            '$[\\text{I}^-]_0 = \\frac{0.2\\times 50}{100} = 0.10\\;\\text{M}$ និង $[\\text{S}_2\\text{O}_8^{2-}]_0 = \\frac{0.1\\times 50}{100} = 0.05\\;\\text{M}$។',
          ],
          stepsEn: [
            '$V_{\\text{total}} = 100\\;\\text{mL} \\implies [\\text{I}^-]_0 = 0.10\\;\\text{M},\\; [\\text{S}_2\\text{O}_8^{2-}]_0 = 0.05\\;\\text{M}$.',
          ],
          answerKm: '$[\\text{I}^-]_0 = 0.10\\;\\text{M},\\; [\\text{S}_2\\text{O}_8^{2-}]_0 = 0.05\\;\\text{M}$',
          answerEn: '$[\\text{I}^-]_0 = 0.10\\;\\text{M},\\; [\\text{S}_2\\text{O}_8^{2-}]_0 = 0.05\\;\\text{M}$',
          difficulty: 'Easy',
          sourcePage: 'Chemistry_f895041e.pdf p. 25',
          isOriginalFromPdf: true,
        },
        mediumExercise: {
          id: 'chem-f-kin1-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ រកអង្គធាតុប្រតិករដែនកំណត់ និងមាឌឧស្ម័ន $\\text{H}_2$ នៅ $t_{1/2}$',
          titleEn: 'Medium (Untold Rule): Limiting Reactant Gas Volume at Half-Life $t_{1/2}$',
          promptKm: 'ទម្លាក់ $1.3\\;\\text{g}$ $\\text{Zn}$ ($M = 65\\;\\text{g/mol}$) ចូលក្នុង $100\\;\\text{mL}$ $\\text{HCl}\\;0.2\\;\\text{M}$ ($V_m = 24\\;\\text{L/mol}$)។ គណនាមាឌ $\\text{H}_2$ ដែលភាយចេញត្រង់ពេលពាក់កណ្តាលជីវិត $t_{1/2}$។',
          promptEn: '$1.3\\;\\text{g}$ $\\text{Zn}$ ($M=65$) reacts with $100\\;\\text{mL}$ of $0.2\\;\\text{M}$ $\\text{HCl}$ ($V_m = 24\\;\\text{L/mol}$). Find volume of $\\text{H}_2$ evolved at half-life $t_{1/2}$.',
          stepsKm: [
            'សមីការ៖ $\\text{Zn} + 2\\text{HCl} \\to \\text{ZnCl}_2 + \\text{H}_2$។ គណនាម៉ូល៖ $n(\\text{Zn}) = 0.02\\;\\text{mol}$, $n(\\text{HCl}) = 0.02\\;\\text{mol}$។',
            'វិធានដែនកំណត់៖ $\\frac{0.02}{1} > \\frac{0.02}{2}$ ដូច្នេះ $\\text{HCl}$ អស់មុន ($n(\\text{H}_2)_\\infty = 0.01\\;\\text{mol}$)។',
            'ត្រង់ $t_{1/2}$ ផលិតបានពាក់កណ្តាលអតិបរមា៖ $V(\\text{H}_2)_{t_{1/2}} = \\frac{0.01}{2}\\times 24 = 0.12\\;\\text{L} = 120\\;\\text{mL}$។',
          ],
          stepsEn: [
            'Equation: $\\text{Zn} + 2\\text{HCl} \\to \\text{ZnCl}_2 + \\text{H}_2$. $\\text{HCl}$ is limiting ($n_{\\text{H}_2, \\infty} = 0.01\\;\\text{mol}$).',
            'At $t_{1/2}$, half the maximum product forms: $V = \\frac{1}{2}(0.01 \\times 24) = 0.12\\;\\text{L}$.',
          ],
          answerKm: '$V(\\text{H}_2)_{t_{1/2}} = 0.12\\;\\text{L}\\;(120\\;\\text{mL})$',
          answerEn: '$0.12\\;\\text{L}\\;(120\\;\\text{mL})$',
          difficulty: 'Medium',
          sourcePage: 'BACII Kinetics Half-Life',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-kin1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ទាញរកល្បឿនបំបាត់ $\\text{I}^-$ ពីល្បឿនកកើត $\\text{I}_2$',
          titleEn: 'Critical Thinking: Stoichiometric Rate & Limiting Concentration',
          promptKm: 'ក្នុងប្រតិកម្ម $\\text{S}_2\\text{O}_8^{2-} + 2\\text{I}^- \\to 2\\text{SO}_4^{2-} + \\text{I}_2$ នៅ $t = 4\\;\\text{min}$ គេវាស់ $[\\text{I}_2] = 0.02\\;\\text{M}$ (ចាប់ពី $0$) និង $[\\text{I}^-]_0 = 0.10\\;\\text{M},\\; [\\text{S}_2\\text{O}_8^{2-}]_0 = 0.05\\;\\text{M}$។ គណនា $V_m(\\text{I}^-)$ និងកំហាប់អតិបរមា $[\\text{I}_2]_\\infty$។',
          promptEn: 'In $\\text{S}_2\\text{O}_8^{2-} + 2\\text{I}^- \\to 2\\text{SO}_4^{2-} + \\text{I}_2$, $[\\text{I}_2] = 0.02\\;\\text{M}$ at $t=4\\;\\text{min}$. Given $[\\text{I}^-]_0=0.10\\;\\text{M}$ and $[\\text{S}_2\\text{O}_8^{2-}]_0=0.05\\;\\text{M}$, find $V_m(\\text{I}^-)$ and $[\\text{I}_2]_\\infty$.',
          stepsKm: [
            '$V_m(\\text{I}_2) = \\frac{0.02 - 0}{4} = 5\\times 10^{-3}\\;\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$។',
            'តាមស្តូស្យូម៉ែត្រ៖ $V_m(\\text{I}^-) = 2 V_m(\\text{I}_2) = 1.0\\times 10^{-2}\\;\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$។',
            'ពិនិត្យសមាមាត្រ $\\frac{0.10}{2} = 0.05 = \\frac{0.05}{1}$ (សមមូលស្តូស្យូម៉ែត្រ) $\\implies [\\text{I}_2]_\\infty = 0.05\\;\\text{M}$។',
          ],
          stepsEn: [
            '$V_m(\\text{I}^-) = 2 V_m(\\text{I}_2) = 0.01\\;\\text{M/min}$.',
            'Stoichiometric equivalence gives $[\\text{I}_2]_\\infty = 0.05\\;\\text{M}$.',
          ],
          answerKm: '$V_m(\\text{I}^-) = 0.01\\;\\text{M/min},\\; [\\text{I}_2]_\\infty = 0.05\\;\\text{M}$',
          answerEn: '$V_m(\\text{I}^-) = 0.01\\;\\text{M/min},\\; [\\text{I}_2]_\\infty = 0.05\\;\\text{M}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Kinetics Problem',
          isOriginalFromPdf: false,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'chem-sn-kin',
        headingKm: 'សង្ខេបស៊ីនេទិច៖ $V_m$, $V(t)$ និងអង្គធាតុប្រតិករដែនកំណត់',
        headingEn: 'Kinetics & Limiting Reactant Essentials',
        pointsKm: [
          'ល្បឿនបំបាត់អង្គធាតុប្រតិករត្រូវមានសញ្ញាដក $(-)$ មុខជានិច្ច ដើម្បីឱ្យល្បឿន $V > 0$។',
          'រកអង្គធាតុដែនកំណត់៖ ប្រៀបធៀប $\\frac{n_A}{a}$ និង $\\frac{n_B}{b}$ — តម្លៃណាតូចជាង ប្រើសម្រាប់គណនា $[P]_\\infty$។',
        ],
        pointsEn: [
          'Always find the smaller of $n_A/a$ vs $n_B/b$ before computing $[P]_\\infty$ or $t_{1/2}$.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'ប្រយ័ត្នខ្នាតពេលគណនា $V$: មើលថាប្រធានសុំ $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$ ឬ $\\text{s}^{-1}$ (ប្តូរ $1\\;\\text{min}=60\\;\\text{s}$)!',
    ],
    tipsAndTricksEn: [
      'Always convert $\\text{min} \\leftrightarrow \\text{s}$ carefully and normalize volume when two solutions are mixed.',
    ],
  },
  {
    id: 'chem-kinetic-factors',
    subjectId: 'chemistry',
    chapterKm: 'ជំពូកទី១៖ ស៊ីនេទិចគីមី · មេរៀនទី៣',
    chapterEn: 'Chapter 1: Chemical Kinetics · Lesson 3',
    titleKm: 'កត្តាជះឥទ្ធិពលលើល្បឿនប្រតិកម្ម',
    titleEn: 'Kinetic Factors Influencing Reaction Rate',
    sourceFileName: 'Chemistry_f895041e.pdf',
    sourceFileUrl: '/assets/aistudio/Chemistry_f895041e.pdf',
    sourcePages: 'pp. 45–58',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Chemistry_f895041e.pdf (ទំព័រ ៤៥–៥៨)៖ កត្តាទាំង ៤ ជះឥទ្ធិពលលើល្បឿន (កំហាប់អង្គធាតុប្រតិករ សីតុណ្ហភាព ផ្ទៃប៉ះ និងកាតាលីករ) រួមទាំងស្តូស្យូម៉ែត្រអតិបរមា $[P]_\\infty$។',
    overviewEn:
      'Verified from Chemistry_f895041e.pdf (pp. 45–58): Effect of concentration, temperature, surface area, and catalysts on reaction rate vs final yield $[P]_\\infty$.',
    formulas: [
      {
        id: 'chem-f-kfac',
        nameKm: 'កត្តាស៊ីនេទិច ($T$, កំហាប់, កាតាលីករ) និង $t_{1/2}$',
        nameEn: 'Kinetic Factors ($T$, Concentration, Catalyst) & $t_{1/2}$',
        expression: '$$V \\propto [\\text{Reactant}]^k, \\qquad T\\uparrow \\implies E_c\\uparrow \\implies t_{1/2}\\downarrow, \\qquad \\text{Catalyst: } E_a\\downarrow \\implies V\\uparrow \\;(n_\\infty \\text{ unchanged})$$',
        explanationKm:
          'កាតាលីករ និងសីតុណ្ហភាពបង្កើនល្បឿន ($t_{1/2}$ ថយ) ប៉ុន្តែមិនផ្លាស់ប្តូរចំនួនម៉ូលផលិផលអតិបរមា $[P]_\\infty$ ទេ (បើអង្គធាតុប្រតិករមិនប្រែប្រួល)។ ផ្ទុយទៅវិញ បង្កើនកំហាប់អង្គធាតុប្រតិករដែនកំណត់បង្កើនទាំងល្បឿន និង $[P]_\\infty$។',
        explanationEn:
          'Higher temperature and catalysts lower $t_{1/2}$ without altering final moles $[P]_\\infty$; increasing limiting reactant concentration raises both initial rate and $[P]_\\infty$.',
        sourcePage: 'Chemistry_f895041e.pdf pp. 45–56',
        directExercise: {
          id: 'chem-f-kfac-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ប្រៀបធៀបខ្សែកោងសីតុណ្ហភាព និងកាតាលីករ',
          titleEn: 'Direct Application: Temperature & Catalyst Curve Shift',
          promptKm: 'ក្នុងប្រតិកម្មរវាង $\\text{Zn}$ លើស និង $\\text{HCl}$ ($C_1, V_1$) នៅ $25^\\circ\\text{C}$ បើគេដំឡើងសីតុណ្ហភាពទៅ $50^\\circ\\text{C}$ (រក្សា $C_1, V_1$ ដដែល) តើ $t_{1/2}$ និងមាឌឧស្ម័ន $\\text{H}_2$ សរុបប្រែប្រួលដូចម្តេច?',
          promptEn: 'Excess $\\text{Zn}$ reacts with $\\text{HCl}$ ($C_1, V_1$) at $25^\\circ\\text{C}$. If heated to $50^\\circ\\text{C}$ with the same $C_1, V_1$, how do $t_{1/2}$ and total $\\text{H}_2$ volume change?',
          stepsKm: [
            'សីតុណ្ហភាពកើនពី $25^\\circ\\text{C} \\to 50^\\circ\\text{C}$ ធ្វើឱ្យល្បឿនកើន $\\implies t_{1/2}$ ថយចុះ។',
            'ចំនួនម៉ូល $\\text{HCl}$ កំណត់នៅដដែល $\\implies$ មាឌសរុប $V(\\text{H}_2)_\\infty$ នៅថេរដដែល។',
          ],
          stepsEn: [
            'Higher temperature accelerates collisions so $t_{1/2}$ decreases.',
            'Total limiting moles of $\\text{HCl}$ remain unchanged, so $V(\\text{H}_2)_\\infty$ stays the same.',
          ],
          answerKm: '$t_{1/2}$ ថយចុះ តែ $V(\\text{H}_2)_\\infty$ នៅដដែល',
          answerEn: '$t_{1/2}$ decreases; $V(\\text{H}_2)_\\infty$ stays unchanged',
          difficulty: 'Easy',
          sourcePage: 'Chemistry_f895041e.pdf p. 51',
          isOriginalFromPdf: true,
        },
        mediumExercise: {
          id: 'chem-f-kfac-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ កាតាលីករ $\\text{MnO}_2$ និងមាឌឧស្ម័ន $\\text{O}_2$ ពីការបំបែក $\\text{H}_2\\text{O}_2$',
          titleEn: 'Medium (Untold Rule): Catalyst Effect on Rate vs Final $\\text{O}_2$ Yield',
          promptKm: 'បំបែក $100\\;\\text{mL}$ $\\text{H}_2\\text{O}_2\\;0.2\\;\\text{M}$ ($2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$) ដោយមាន និងគ្មានកាតាលីករ $\\text{MnO}_2$ ($V_m = 22.4\\;\\text{L/mol}$)។ ប្រៀបធៀប $t_{1/2}$ និងគណនាមាឌ $\\text{O}_2$ អតិបរមាក្នុងករណីទាំងពីរ។',
          promptEn: 'Decompose $100\\;\\text{mL}$ of $0.2\\;\\text{M}$ $\\text{H}_2\\text{O}_2$ with and without $\\text{MnO}_2$ catalyst ($V_m = 22.4\\;\\text{L/mol}$). Compare $t_{1/2}$ and find final $\\text{O}_2$ volume in both.',
          stepsKm: [
            'វិធានបន្ថែម៖ កាតាលីករ $\\text{MnO}_2$ បន្ថយថាមពលសកម្ម $E_a$ ធ្វើឱ្យ $t_{1/2}$ ខ្លីជាងមុន ប៉ុន្តែមិនផ្លាស់ប្តូរចំនួនម៉ូល $\\text{O}_2$ ចុងក្រោយទេ!',
            '$n(\\text{H}_2\\text{O}_2) = 0.02\\;\\text{mol} \\implies n(\\text{O}_2)_\\infty = 0.01\\;\\text{mol}$។',
            '$V(\\text{O}_2)_\\infty = 0.01 \\times 22.4 = 0.224\\;\\text{L} = 224\\;\\text{mL}$ ដូចគ្នាទាំងពីរ។',
          ],
          stepsEn: [
            'Catalyst lowers activation energy ($t_{1/2}$ decreases) without adding moles to the system.',
            '$n(\\text{O}_2)_\\infty = \\frac{1}{2}(0.1\\times 0.2) = 0.01\\;\\text{mol} \\implies V = 224\\;\\text{mL}$ in both trials.',
          ],
          answerKm: '$t_{1/2}$ ថយ តែ $V(\\text{O}_2)_\\infty = 224\\;\\text{mL}$ ដូចគ្នា',
          answerEn: '$t_{1/2}$ decreases; same $V(\\text{O}_2)_\\infty = 224\\;\\text{mL}$',
          difficulty: 'Medium',
          sourcePage: 'BACII Catalyst Curve Trap',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-kfac-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ វិភាគខ្សែកោងកំហាប់អ៊ីយ៉ូដ $\\text{I}_2$ បន្ទាប់ពីបន្ថែមទឹក',
          titleEn: 'Critical Thinking: Effect of Dilution vs Temperature on $[\\text{I}_2]_\\infty$',
          promptKm: 'ពិសោធន៍ទី១ លាយ $50\\;\\text{mL}$ $\\text{KI}\\;0.2\\;\\text{M}$ + $50\\;\\text{mL}$ $\\text{K}_2\\text{S}_2\\text{O}_8\\;0.1\\;\\text{M}$ នៅ $20^\\circ\\text{C}$។ ពិសោធន៍ទី២ បន្ថែមទឹកសុទ្ធ $100\\;\\text{mL}$ ចូលល្បាយដដែលនៅ $20^\\circ\\text{C}$។ ប្រៀបធៀបល្បឿនដើម $V_0$ និងកំហាប់ចុងក្រោយ $[\\text{I}_2]_\\infty$ រវាងពិសោធន៍ទាំងពីរ។',
          promptEn: 'Trial 1 mixes $50\\;\\text{mL}$ $0.2\\;\\text{M}$ $\\text{KI}$ + $50\\;\\text{mL}$ $0.1\\;\\text{M}$ $\\text{K}_2\\text{S}_2\\text{O}_8$ ($V=100\\;\\text{mL}$). Trial 2 adds $100\\;\\text{mL}$ water ($V=200\\;\\text{mL}$). Compare initial rate $V_0$ and final $[\\text{I}_2]_\\infty$.',
          stepsKm: [
            'ការបន្ថែមទឹកបង្កើនមាឌសរុបទ្វេដង ($100 \\to 200\\;\\text{mL}$) ធ្វើឱ្យកំហាប់ដើមប្រតិករថយពាក់កណ្តាល $\\implies V_0$ ក្នុងពិសោធន៍ទី២ យឺតជាងពិសោធន៍ទី១។',
            'ចំនួនម៉ូល $\\text{I}_2$ អតិបរមានៅស្មើគ្នា ($5\\times 10^{-3}\\;\\text{mol}$) ប៉ុន្តែមាឌសរុបកើនទ្វេដង $\\implies [\\text{I}_2]_\\infty$ ថយពាក់កណ្តាល (ពី $0.05\\;\\text{M}$ មក $0.025\\;\\text{M}$)។',
          ],
          stepsEn: [
            'Diluting total volume from $100\\;\\text{mL}$ to $200\\;\\text{mL}$ halves initial reactant concentrations, lowering $V_0$.',
            'Final moles $n(\\text{I}_2)_\\infty = 5\\times 10^{-3}\\;\\text{mol}$ stay equal, so $[\\text{I}_2]_\\infty$ halves from $0.05\\;\\text{M}$ to $0.025\\;\\text{M}$.',
          ],
          answerKm: '$V_{0(2)} < V_{0(1)}$ និង $[\\text{I}_2]_{\\infty(2)} = 0.025\\;\\text{M} = \\frac{1}{2}[\\text{I}_2]_{\\infty(1)}$',
          answerEn: '$V_{0(2)} < V_{0(1)}$ and $[\\text{I}_2]_{\\infty(2)} = 0.025\\;\\text{M}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Kinetic Curves Analysis',
          isOriginalFromPdf: false,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'chem-sn-kfac',
        headingKm: 'សង្ខេបឥទ្ធិពលកត្តាទាំង ៤ លើខ្សែកោងស៊ីនេទិច',
        headingEn: 'Kinetic Curve Comparison Rules',
        pointsKm: [
          'កាតាលីករ / សីតុណ្ហភាព / ផ្ទៃប៉ះរឹង៖ បង្កើនជម្រាលដើម $V_0$ និងបន្ថយ $t_{1/2}$ តែតម្លៃផ្ដេកចុងក្រោយ $[P]_\\infty$ មិនប្រែប្រួលទេ។',
          'បន្ថែមទឹក (ពង្រាវ)៖ បន្ថយទាំង $V_0$ និង $[P]_\\infty$ (បង្កើន $t_{1/2}$), តែចំនួនម៉ូល $n_\\infty$ នៅដដែល។',
        ],
        pointsEn: [
          'Catalyst/Temp/Surface area change speed & $t_{1/2}$, keeping $[P]_\\infty$ constant; limiting-reactant amount sets final plateau.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'គោលការណ៍ស្គាល់ខ្សែកោងភ្លាមៗ៖ មើលទីតាំងបន្ទាត់ដេកចុងក្រោយ ($[P]_\\infty$) មុនគេ រួចមើលជម្រាលដើម ($t=0$) ដើម្បីប្រៀបធៀបល្បឿន!',
    ],
    tipsAndTricksEn: [
      'To rank kinetic curves quickly: inspect final plateau height ($n_{\\text{limiting}}/V_{\\text{total}}$) first, then initial slope at $t=0$.',
    ],
  },

  // ================= CHAPTERS 2–4: AQUEOUS SOLUTIONS & EQUILIBRIUM (3 SEPARATE LESSONS) =================
  {
    id: 'chem-acids-bases-ph',
    subjectId: 'chemistry',
    chapterKm: 'ជំពូកទី២–៣៖ អាស៊ីត-បាស · មេរៀនទី៤',
    chapterEn: 'Chapters 2–3: Acids & Bases · Lesson 4',
    titleKm: 'អាស៊ីត-បាស និងការគណនា $\\text{pH}$',
    titleEn: 'Acids-Bases, $K_w$ & $\\text{pH}$ Calculations',
    sourceFileName: 'Chemistry_f895041e.pdf',
    sourceFileUrl: '/assets/aistudio/Chemistry_f895041e.pdf',
    sourcePages: 'pp. 59–144',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Chemistry_f895041e.pdf (ទំព័រ ៥៩–១៤៤)៖ អាស៊ីតខ្លាំង បាសខ្លាំង ផលគុណអ៊ីយ៉ុងនៃទឹក $K_w = 10^{-14}$ រូបមន្ត $\\text{pH}$ និងការពង្រាវសូលុយស្យុង។',
    overviewEn:
      'Verified from Chemistry_f895041e.pdf (pp. 59–144): Brønsted-Lowry pairs, $K_w = 10^{-14}$ at $25^\\circ\\text{C}$, strong acid/base $\\text{pH}$, and dilution law.',
    sourceAnomalies: [
      'Source PDF p.130 $K_w$ typo "$10^{-3}$" is corrected on Appendix III p.245 as "$1.0\\times 10^{-14}$".',
    ],
    formulas: [
      {
        id: 'chem-f-ph1',
        nameKm: 'រូបមន្ត $\\text{pH}$, $\\text{pOH}$ និងការពង្រាវសូលុយស្យុង',
        nameEn: '$\\text{pH}$, $K_w$ & Dilution Formulas',
        expression: '$$\\text{pH} = -\\log[\\text{H}_3\\text{O}^+], \\qquad [\\text{H}_3\\text{O}^+][\\text{OH}^-] = K_w = 10^{-14}\\;(25^\\circ\\text{C}), \\qquad \\text{pH} + \\text{pOH} = 14$$',
        explanationKm:
          'ពង្រាវអាស៊ីតខ្លាំង $n$ ដង៖ $\\text{pH}\' = \\text{pH}_i + \\log(n)$ (មិនលើស $7$); ពង្រាវបាសខ្លាំង $n$ ដង៖ $\\text{pH}\' = \\text{pH}_i - \\log(n)$។',
        explanationEn:
          'At $25^\\circ\\text{C}$, $\\text{pH} + \\text{pOH} = 14$. Diluting strong acid $10\\times$ raises $\\text{pH}$ by $1$ up to $7$.',
        sourcePage: 'Chemistry_f895041e.pdf pp. 123–144',
        directExercise: {
          id: 'chem-f-ph1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ល្បាយអាស៊ីតខ្លាំង-បាសខ្លាំង (ទំព័រ ១៦១)',
          titleEn: 'Direct Application: Excess Strong Acid $\\text{pH}$ (p. 161)',
          promptKm: 'លាយ $20\\;\\text{mL}$ នៃ $\\text{HCl}\\;0.1\\;\\text{M}$ ជាមួយ $30\\;\\text{mL}$ នៃ $\\text{NaOH}\\;0.05\\;\\text{M}$។ គណនា $\\text{pH}$ ក្រោយប្រតិកម្ម។',
          promptEn: 'Mix $20\\;\\text{mL}$ of $0.1\\;\\text{M}$ $\\text{HCl}$ with $30\\;\\text{mL}$ of $0.05\\;\\text{M}$ $\\text{NaOH}$. Find resulting $\\text{pH}$.',
          stepsKm: [
            '$n(\\text{H}_3\\text{O}^+) = 2.0\\times 10^{-3}\\;\\text{mol}$, $n(\\text{OH}^-) = 1.5\\times 10^{-3}\\;\\text{mol} \\implies n_{\\text{excess}}(\\text{H}_3\\text{O}^+) = 5.0\\times 10^{-4}\\;\\text{mol}$។',
            '$[\\text{H}_3\\text{O}^+] = \\frac{5.0\\times 10^{-4}}{0.050} = 10^{-2}\\;\\text{M} \\implies \\text{pH} = 2.0$។',
          ],
          stepsEn: [
            'Excess $\\text{H}_3\\text{O}^+ = 5.0\\times 10^{-4}\\;\\text{mol}$ in $50\\;\\text{mL} \\implies 0.01\\;\\text{M} \\implies \\text{pH} = 2.0$.',
          ],
          answerKm: '$\\text{pH} = 2.0$',
          answerEn: '$\\text{pH} = 2.0$',
          difficulty: 'Easy',
          sourcePage: 'Chemistry_f895041e.pdf p. 161',
          isOriginalFromPdf: true,
        },
        mediumExercise: {
          id: 'chem-f-ph1-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ រក $\\text{pH}$ ក្រោយលាយអាស៊ីត-បាសខ្លាំង ហើយពង្រាវទឹក',
          titleEn: 'Medium (Untold Rule): Neutralization Excess Followed by Dilution',
          promptKm: 'លាយ $40\\;\\text{mL}$ $\\text{NaOH}\\;0.15\\;\\text{M}$ ជាមួយ $60\\;\\text{mL}$ $\\text{HNO}_3\\;0.05\\;\\text{M}$ រួចបន្ថែមទឹកឱ្យបានមាឌសរុប $300\\;\\text{mL}$។ គណនា $\\text{pH}$ ល្បាយ ($25^\\circ\\text{C}$, $\\log 1 = 0$)។',
          promptEn: 'Mix $40\\;\\text{mL}$ of $0.15\\;\\text{M}$ $\\text{NaOH}$ with $60\\;\\text{mL}$ of $0.05\\;\\text{M}$ $\\text{HNO}_3$, then dilute with water to $300\\;\\text{mL}$. Find final $\\text{pH}$.',
          stepsKm: [
            '$n(\\text{OH}^-) = 6.0\\times 10^{-3}\\;\\text{mol}$, $n(\\text{H}_3\\text{O}^+) = 3.0\\times 10^{-3}\\;\\text{mol} \\implies$ សល់ $\\text{OH}^- = 3.0\\times 10^{-3}\\;\\text{mol}$។',
            'កំហាប់ក្នុង $0.300\\;\\text{L}$: $[\\text{OH}^-] = \\frac{3.0\\times 10^{-3}}{0.300} = 10^{-2}\\;\\text{M}$។',
            'វិធានបន្ថែម៖ ត្រូវបម្លែងតាម $\\text{pOH}=2 \\implies \\text{pH} = 14 - 2 = 12$ (កុំយក $-\\log[\\text{OH}^-]$ ជា $\\text{pH}$ ឱ្យសោះ)!',
          ],
          stepsEn: [
            'Excess $\\text{OH}^- = 3.0\\times 10^{-3}\\;\\text{mol}$ in $0.300\\;\\text{L} \\implies [\\text{OH}^-] = 10^{-2}\\;\\text{M}$.',
            'Compute $\\text{pOH}=2 \\implies \\text{pH} = 14 - 2 = 12$.',
          ],
          answerKm: '$\\text{pH} = 12$',
          answerEn: '$\\text{pH} = 12$',
          difficulty: 'Medium',
          sourcePage: 'BACII pH & pOH Conversion',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-ph1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ពង្រាវអាស៊ីតខ្លាំងឆ្លងកាត់កម្រិតអព្យាក្រឹត',
          titleEn: 'Critical Thinking: Extreme Dilution of $\\text{HCl}$ Solution',
          promptKm: 'ពង្រាវសូលុយស្យុង $\\text{HCl}$ ដែលមាន $\\text{pH} = 5$ ចំនួន $1000$ ដងដោយទឹកសុទ្ធ ($25^\\circ\\text{C}$)។ តើ $\\text{pH}$ ថ្មីស្មើ $8$ ឬជិត $7$? ចូរគណនាតម្លៃពិត។',
          promptEn: 'A $\\text{pH}=5$ $\\text{HCl}$ solution is diluted $1000$-fold at $25^\\circ\\text{C}$. Does pH become $8$ or slightly below $7$? Compute exact $[\\text{H}_3\\text{O}^+]$.',
          stepsKm: [
            'អាស៊ីតមិនអាចប្រែជាបាស ($\\text{pH} = 8$) ដោយការពង្រាវទឹកបានទេ! ត្រូវគិតស្វ័យអ៊ីយ៉ុងកម្មនៃទឹក៖ $[\\text{H}_3\\text{O}^+]_{\\text{acid}} = 10^{-8}\\;\\text{M}$។',
            'សមតុល្យបន្ទុក $[\\text{H}_3\\text{O}^+] = [\\text{Cl}^-] + \\frac{K_w}{[\\text{H}_3\\text{O}^+]} \\implies x^2 - 10^{-8}x - 10^{-14} = 0$។',
            'ដោះស្រាយ $x \\approx 1.05\\times 10^{-7}\\;\\text{M} \\implies \\text{pH} \\approx 6.98 < 7$។',
          ],
          stepsEn: [
            'Adding pure water cannot turn an acid basic ($\\text{pH}=8$ is wrong). Include water auto-ionization: $x^2 - 10^{-8}x - 10^{-14} = 0$.',
            '$x \\approx 1.05\\times 10^{-7}\\;\\text{M} \\implies \\text{pH} \\approx 6.98$.',
          ],
          answerKm: '$\\text{pH} \\approx 6.98 < 7$',
          answerEn: '$\\text{pH} \\approx 6.98$',
          difficulty: 'Hard',
          sourcePage: 'BACII pH Concept Check',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'chem-f-ph2',
        nameKm: '$\\text{pH}$ អំបិលអ៊ីដ្រូលីស និងល្បាយអាស៊ីត-បាស (Supplementary BACII)',
        nameEn: 'Salt Hydrolysis pH & Mixing Rules',
        expression: '$$\\text{អាស៊ីតខ្លាំង + បាសខ្លាំង} \\to \\text{pH}=7, \\qquad \\text{អាស៊ីតខ្លាំង + បាសខ្សោយ} \\to \\text{pH}<7, \\qquad \\text{អាស៊ីតខ្សោយ + បាសខ្លាំង} \\to \\text{pH}>7$$',
        explanationKm:
          'អំបិលដូចជា $\\text{NH}_4\\text{Cl}$ ($\\text{pH}<7$) មានអ៊ីយ៉ុង $\\text{NH}_4^+$ ផ្តល់ $\\text{H}_3\\text{O}^+$; $\\text{CH}_3\\text{COONa}$ ($\\text{pH}>7$) មាន $\\text{CH}_3\\text{COO}^-$ ទទួលប្រូតុងពីទឹក។ ចំពោះឌីអាស៊ីតខ្លាំង $\\text{H}_2\\text{SO}_4$ ឬបាសទ្វេ $\\text{Ba(OH)}_2$ ត្រូវគុណ ២ កំហាប់ម៉ូល!',
        explanationEn:
          'Salt pH follows the stronger parent electrolyte ($\\text{NH}_4\\text{Cl} < 7$, $\\text{CH}_3\\text{COONa} > 7$). Multiply molarity by $2$ for $\\text{H}_2\\text{SO}_4$ or $\\text{Ba(OH)}_2$.',
        sourcePage: 'MoEYS Grade 12 Aqueous Equilibrium',
        directExercise: {
          id: 'chem-f-ph2-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ គណនា $\\text{pH}$ បាសទ្វេ $\\text{Ba(OH)}_2$',
          titleEn: 'Direct Application: Strong Diprotic Base pH',
          promptKm: 'គណនា $\\text{pH}$ នៃសូលុយស្យុង $\\text{Ba(OH)}_2$ កំហាប់ $5\\times 10^{-3}\\;\\text{M}$ នៅ $25^\\circ\\text{C}$។',
          promptEn: 'Find the $\\text{pH}$ of $5\\times 10^{-3}\\;\\text{M}$ $\\text{Ba(OH)}_2$ at $25^\\circ\\text{C}$.',
          stepsKm: [
            '$\\text{Ba(OH)}_2 \\to \\text{Ba}^{2+} + 2\\text{OH}^- \\implies [\\text{OH}^-] = 2\\times (5\\times 10^{-3}) = 10^{-2}\\;\\text{M}$។',
            '$\\text{pOH} = 2 \\implies \\text{pH} = 14 - 2 = 12$។',
          ],
          stepsEn: [
            '$[\\text{OH}^-] = 2(5\\times 10^{-3}) = 10^{-2}\\;\\text{M} \\implies \\text{pOH} = 2 \\implies \\text{pH} = 12$.',
          ],
          answerKm: '$\\text{pH} = 12$',
          answerEn: '$\\text{pH} = 12$',
          difficulty: 'Easy',
          sourcePage: 'BACII pH Standard',
          isOriginalFromPdf: false,
        },
        mediumExercise: {
          id: 'chem-f-ph2-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ តម្រៀប $\\text{pH}$ សូលុយស្យុងកំហាប់ស្មើគ្នា (អាស៊ីត អំបិល បាស)',
          titleEn: 'Medium (Untold Rule): Ranking pH of Equimolar Acids, Salts & Bases',
          promptKm: 'តម្រៀបសូលុយស្យុងកំហាប់ $0.1\\;\\text{M}$ តាមលំដាប់ $\\text{pH}$ កើនឡើង៖ $\\text{CH}_3\\text{COONa}$, $\\text{H}_2\\text{SO}_4$, $\\text{NH}_4\\text{Cl}$, $\\text{KNO}_3$, $\\text{NaOH}$។ ពន្យល់មូលហេតុ។',
          promptEn: 'Rank these $0.1\\;\\text{M}$ solutions in increasing order of $\\text{pH}$: $\\text{CH}_3\\text{COONa}$, $\\text{H}_2\\text{SO}_4$, $\\text{NH}_4\\text{Cl}$, $\\text{KNO}_3$, $\\text{NaOH}$. Explain briefly.',
          stepsKm: [
            '$\\text{H}_2\\text{SO}_4$ (អាស៊ីតខ្លាំង, $\\text{pH} < 1$) $<$ $\\text{NH}_4\\text{Cl}$ (អំបិលអាស៊ីត: $\\text{NH}_4^+$ អ៊ីដ្រូលីស, $\\text{pH} < 7$)។',
            '$< \\text{KNO}_3$ (អព្យាក្រឹត, $\\text{pH} = 7$) $<$ $\\text{CH}_3\\text{COONa}$ (អំបិលបាស: $\\text{CH}_3\\text{COO}^-$ ទទួល $\\text{H}^+$, $\\text{pH} > 7$) $<$ $\\text{NaOH}$ (បាសខ្លាំង, $\\text{pH} = 13$)។',
          ],
          stepsEn: [
            'Strong acid ($\\text{H}_2\\text{SO}_4$) $<$ acidic salt ($\\text{NH}_4\\text{Cl}$) $<$ neutral salt ($\\text{KNO}_3, \\text{pH}=7$) $<$ basic salt ($\\text{CH}_3\\text{COONa}$) $<$ strong base ($\\text{NaOH}$).',
          ],
          answerKm: '$\\text{H}_2\\text{SO}_4 < \\text{NH}_4\\text{Cl} < \\text{KNO}_3 < \\text{CH}_3\\text{COONa} < \\text{NaOH}$',
          answerEn: '$\\text{H}_2\\text{SO}_4 < \\text{NH}_4\\text{Cl} < \\text{KNO}_3 < \\text{CH}_3\\text{COONa} < \\text{NaOH}$',
          difficulty: 'Medium',
          sourcePage: 'BACII Hydrolysis Ranking',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-ph2-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ល្បាយសមមាត្របាសទ្វេ និងអាស៊ីតខ្លាំង',
          titleEn: 'Critical Thinking: Neutralization & Dilution pH Verification',
          promptKm: 'លាយ $V_1$ នៃ $\\text{HCl}\\;\\text{pH}=2$ ជាមួយ $V_2$ នៃ $\\text{Ba(OH)}_2\\;\\text{pH}=12$ ដើម្បីបានសូលុយស្យុង $\\text{pH}=7$ ($V_1+V_2=500\\;\\text{mL}$)។ រក $V_1, V_2$។',
          promptEn: 'Mix $V_1$ of $\\text{HCl}$ ($\text{pH}=2$) with $V_2$ of $\\text{Ba(OH)}_2$ ($\text{pH}=12$) to reach $\\text{pH}=7$ with $V_1+V_2=500\\;\\text{mL}$. Find $V_1, V_2$.',
          stepsKm: [
            'ទាញកំហាប់អ៊ីយ៉ុង៖ $[\\text{H}_3\\text{O}^+] = 10^{-2}\\;\\text{M}$, $[\\text{OH}^-] = 10^{-(14-12)} = 10^{-2}\\;\\text{M}$។',
            'នៅអព្យាក្រឹត $n(\\text{H}_3\\text{O}^+) = n(\\text{OH}^-) \\implies 10^{-2} V_1 = 10^{-2} V_2 \\implies V_1 = V_2 = 250\\;\\text{mL}$។',
          ],
          stepsEn: [
            'Since $[\\text{H}_3\\text{O}^+] = [\\text{OH}^-] = 10^{-2}\\;\\text{M}$, equal ion moles give $V_1 = V_2 = 250\\;\\text{mL}$.',
          ],
          answerKm: '$V_1 = 250\\;\\text{mL},\\; V_2 = 250\\;\\text{mL}$',
          answerEn: '$V_1 = V_2 = 250\\;\\text{mL}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Ion Molarity Trap',
          isOriginalFromPdf: false,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'chem-sn-ph',
        headingKm: 'តារាងលោការីតចងចាំរហ័ស ($\\log 2 = 0.30, \\log 3 = 0.48, \\log 5 = 0.70$)',
        headingEn: 'Fast Mental Log Values for BACII Chemistry',
        pointsKm: [
          'ចាំមាត់៖ $\\log 2 \\approx 0.3$, $\\log 3 \\approx 0.48$, $\\log 5 \\approx 0.7$ — ជួយគណនា $\\text{pH} = n - \\log a$ ក្នុងពេល ៣ វិនាទីដោយគ្មានម៉ាស៊ីនគិតលេខ!',
        ],
        pointsEn: [
          'Memorize $\\log 2 \\approx 0.30$, $\\log 3 \\approx 0.48$, $\\log 5 \\approx 0.70$ so $-\\log(a\\times 10^{-n}) = n - \\log a$ is instant.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'បើមាន $\\text{Ba(OH)}_2$ ត្រូវប្រយ័ត្ន៖ $[\\text{OH}^-] = 2 C_b$, ប៉ុន្តែបើប្រធានឱ្យ $\\text{pH}$ ស្រាប់ នោះ $[\\text{OH}^-] = 10^{\\text{pH}-14}$ ដោយផ្ទាល់ (មិនគុណ ២ ទៀតទេ)!',
    ],
    tipsAndTricksEn: [
      'When $\\text{pH}$ is given directly, $[\\text{OH}^-] = 10^{\\text{pH}-14}$ regardless of monoprotic/diprotic base.',
    ],
  },
  {
    id: 'chem-titration',
    subjectId: 'chemistry',
    chapterKm: 'ជំពូកទី៣៖ សូលុយស្យុងទឹក · មេរៀនទី៥',
    chapterEn: 'Chapter 3: Aqueous Solutions · Lesson 5',
    titleKm: 'អត្រាកម្មអាស៊ីត-បាស និងភាពរលាយ',
    titleEn: 'Acid-Base Titration & Solubility Rules',
    sourceFileName: 'Chemistry_f895041e.pdf',
    sourceFileUrl: '/assets/aistudio/Chemistry_f895041e.pdf',
    sourcePages: 'pp. 145–167 & 253',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Chemistry_f895041e.pdf (ទំព័រ ១៤៥–១៦៧ & ២៥៣)៖ ចំណុចសមមូលអត្រាកម្ម $C_a V_a n_H = C_b V_b n_{OH}$, កន្លះសមមូល ($\\text{pH} = \\text{p}K_a$) និងតារាងភាពរលាយអ៊ីយ៉ុង។',
    overviewEn:
      'Verified from Chemistry_f895041e.pdf (pp. 145–167 & 253): Equivalence $C_a V_a n_H = C_b V_b n_{OH}$, half-equivalence $\\text{pH} = \\text{p}K_a$, and Appendix IX solubility table.',
    formulas: [
      {
        id: 'chem-f-tit1',
        nameKm: 'សមមូលអត្រាកម្មអាស៊ីត-បាស និងចំណុចកន្លះសមមូល',
        nameEn: 'Equivalence & Half-Equivalence Equations',
        expression: '$$n(\\text{H}_3\\text{O}^+) = n(\\text{OH}^-) \\iff C_a V_a n_H = C_b V_b n_{OH}, \\qquad \\text{At } V = \\frac{1}{2}V_E: \\; \\text{pH} = \\text{p}K_a$$',
        explanationKm:
          'នៅចំណុចសមមូល អាស៊ីតខ្សោយ+បាសខ្លាំងមាន $\\text{pH}_E > 7$; អាស៊ីតខ្លាំង+បាសខ្លាំងមាន $\\text{pH}_E = 7$ ($25^\\circ\\text{C}$)។',
        explanationEn:
          'Equivalence equalizes proton and hydroxide moles; half-equivalence of weak acid/strong base gives buffer point $\\text{pH} = \\text{p}K_a$.',
        sourcePage: 'Chemistry_f895041e.pdf pp. 148–165',
        directExercise: {
          id: 'chem-f-tit1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ គណនាកំហាប់អាស៊ីតនៅសមមូល',
          titleEn: 'Direct Application: Titration of $\\text{H}_2\\text{SO}_4$ by $\\text{NaOH}$',
          promptKm: 'ត្រូវប្រើ $\\text{NaOH}\\;0.20\\;\\text{M}$ ចំនួន $25\\;\\text{mL}$ ដើម្បីអត្រាសមមូល $20\\;\\text{mL}$ នៃ $\\text{H}_2\\text{SO}_4$។ គណនាកំហាប់ $C_a$ នៃ $\\text{H}_2\\text{SO}_4$។',
          promptEn: '$25\\;\\text{mL}$ of $0.20\\;\\text{M}$ $\\text{NaOH}$ neutralizes $20\\;\\text{mL}$ of $\\text{H}_2\\text{SO}_4$. Calculate molarity $C_a$ of $\\text{H}_2\\text{SO}_4$.',
          stepsKm: [
            '$\\text{H}_2\\text{SO}_4$ ផ្តល់ $n_H = 2$៖ $2 \\cdot C_a V_a = 1 \\cdot C_b V_b$។',
            '$C_a = \\dfrac{0.20 \\times 25}{2 \\times 20} = 0.125\\;\\text{M}$។',
          ],
          stepsEn: [
            'Diprotic acid: $2 C_a (20) = 0.20(25) \\implies C_a = 0.125\\;\\text{M}$.',
          ],
          answerKm: '$C_a = 0.125\\;\\text{M}$',
          answerEn: '$0.125\\;\\text{M}$',
          difficulty: 'Easy',
          sourcePage: 'Chemistry_f895041e.pdf p. 156',
          isOriginalFromPdf: true,
        },
        mediumExercise: {
          id: 'chem-f-tit1-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ អត្រាកម្មសំណាកពង្រាវ (Dilution Aliquot Method)',
          titleEn: 'Medium (Untold Rule): Diluted Stock Aliquot Titration & Indicator',
          promptKm: 'គេយក $10\\;\\text{mL}$ អាស៊ីត $\\text{CH}_3\\text{COOH}$ កំហាប់ $C_0$ ពង្រាវជាមួយទឹកដល់ $100\\;\\text{mL}$។ រួចបូមយក $20\\;\\text{mL}$ នៃសូលុយស្យុងថ្មីទៅអត្រាដោយ $\\text{NaOH}\\;0.10\\;\\text{M}$ អស់ $15\\;\\text{mL}$។ រក $C_0$ និងប្រាប់អង្គធាតុចង្អុលពណ៌សមស្រប។',
          promptEn: '$10\\;\\text{mL}$ of $\\text{CH}_3\\text{COOH}$ ($C_0$) is diluted to $100\\;\\text{mL}$. A $20\\;\\text{mL}$ aliquot requires $15\\;\\text{mL}$ of $0.10\\;\\text{M}$ $\\text{NaOH}$ at equivalence. Find $C_0$ and suitable indicator.',
          stepsKm: [
            'កំហាប់ក្នុងដប $100\\;\\text{mL}$: $C_a = \\frac{0.10 \\times 15}{20} = 0.075\\;\\text{M}$។',
            'វិធានបន្ថែម (កត្តាពង្រាវ $10\\times$)៖ $C_0 = 0.075 \\times \\frac{100}{10} = 0.75\\;\\text{M}$។',
            'អាស៊ីតខ្សោយ + បាសខ្លាំង ($\\text{pH}_E > 7$) $\\implies$ ជ្រើស **Phenolphthalein** ($8.2\\text{–}10$)។',
          ],
          stepsEn: [
            'Diluted concentration $C_a = (0.10\\times 15)/20 = 0.075\\;\\text{M}$.',
            'Undo $10\\times$ dilution factor: $C_0 = 0.75\\;\\text{M}$. Weak acid + strong base ($\\text{pH}_E > 7$) uses Phenolphthalein.',
          ],
          answerKm: '$C_0 = 0.75\\;\\text{M}$, Phenolphthalein',
          answerEn: '$C_0 = 0.75\\;\\text{M}$, Phenolphthalein',
          difficulty: 'Medium',
          sourcePage: 'BACII Titration Dilution Aliquot',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-tit1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ទាញរក $K_a$ ពីខ្សែកោងអត្រាកម្មនៅសមមូល',
          titleEn: 'Critical Thinking: Equivalence pH of Weak Acid Titrated by Strong Base',
          promptKm: 'អត្រា $20\\;\\text{mL}$ នៃអាស៊ីតអេតាណូអ៊ិច ($\\text{CH}_3\\text{COOH},\\; C_a = 0.10\\;\\text{M},\\; \\text{p}K_a = 4.8$) ដោយ $\\text{NaOH}\\;0.10\\;\\text{M}$។ គណនា $\\text{pH}$ នៅពេលបន្ថែម $\\text{NaOH}$ បាន $10\\;\\text{mL}$ និងតម្លៃសមមូល $V_E$។',
          promptEn: 'Titrate $20\\;\\text{mL}$ of $0.10\\;\\text{M}$ $\\text{CH}_3\\text{COOH}$ ($\\text{p}K_a=4.8$) with $0.10\\;\\text{M}$ $\\text{NaOH}$. Find equivalence volume $V_E$ and $\\text{pH}$ when $10\\;\\text{mL}$ of $\\text{NaOH}$ has been added.',
          stepsKm: [
            'នៅសមមូល៖ $C_a V_a = C_b V_E \\implies V_E = 20\\;\\text{mL}$។',
            'ពេលបន្ថែម $10\\;\\text{mL} = \\frac{1}{2}V_E$ (ចំណុចកន្លះសមមូល)៖ $[\\text{CH}_3\\text{COO}^-] = [\\text{CH}_3\\text{COOH}] \\implies \\text{pH} = \\text{p}K_a = 4.8$។',
          ],
          stepsEn: [
            'Equivalence occurs at $V_E = 20\\;\\text{mL}$.',
            'Adding $10\\;\\text{mL} = V_E/2$ places the solution at half-equivalence, where $\\text{pH} = \\text{p}K_a = 4.8$.',
          ],
          answerKm: '$V_E = 20\\;\\text{mL},\\; \\text{pH} = 4.8$',
          answerEn: '$V_E = 20\\;\\text{mL},\\; \\text{pH} = 4.8$',
          difficulty: 'Hard',
          sourcePage: 'BACII Titration Logic',
          isOriginalFromPdf: false,
        },
      },
    ],
    referenceTables: [
      {
        id: 'chem-tbl-solubility',
        titleKm: 'តារាងភាពរលាយនៃសមាសធាតុអ៊ីយ៉ុង (Appendix IX, ទំព័រ ២៥៣)',
        titleEn: 'Ionic Solubility Rules Table (Appendix IX, p. 253)',
        sourcePage: 'Chemistry_f895041e.pdf p. 253 (Image Table Verified)',
        headers: ['Ion Group', 'Solubility in Water', 'Key Exceptions (Insoluble / Precipitate)'],
        rows: [
          ['$\\text{NO}_3^-,\\; \\text{CH}_3\\text{COO}^-,\\; \\text{Na}^+,\\; \\text{K}^+,\\; \\text{NH}_4^+$', 'Always Soluble', 'None'],
          ['$\\text{Cl}^-,\\; \\text{Br}^-,\\; \\text{I}^-$', 'Mostly Soluble', '$\\text{Ag}^+,\\; \\text{Pb}^{2+},\\; \\text{Hg}_2^{2+}$ ($\\text{AgCl}\\downarrow$ white)'],
          ['$\\text{SO}_4^{2-}$', 'Mostly Soluble', '$\\text{Ba}^{2+},\\; \\text{Pb}^{2+},\\; \\text{Ca}^{2+}$ (slightly), $\\text{Ag}^+$'],
          ['$\\text{CO}_3^{2-},\\; \\text{PO}_4^{3-},\\; \\text{S}^{2-},\\; \\text{OH}^-$', 'Mostly Insoluble', '$\\text{Na}^+,\\; \\text{K}^+,\\; \\text{NH}_4^+$ (plus $\\text{Ba}^{2+}/\\text{Sr}^{2+}/\\text{Ca}^{2+}$ for $\\text{OH}^-$)'],
        ],
      },
    ],
    summaryNotes: [
      {
        id: 'chem-sn-tit',
        headingKm: 'ការជ្រើសរើសអង្គធាតុចង្អុលពណ៌ (Indicators) & សមមូលអត្រាកម្ម',
        headingEn: 'Titration Indicator Selection & Equivalence pH',
        pointsKm: [
          'អាស៊ីតខ្លាំង + បាសខ្លាំង ($\\text{pH}_E = 7$)៖ ប្រើ BTB ($6.0\\text{–}7.6$, បៃតង), Methyl Orange ($3.1\\text{–}4.4$), ឬ Phenolphthalein ($8.2\\text{–}10$)។',
          'អាស៊ីតខ្សោយ + បាសខ្លាំង ($\\text{pH}_E > 7$)៖ ប្រើ Phenolphthalein ($8.2\\text{–}10$, គ្មានពណ៌ $\\to$ ផ្កាឈូក)។',
          'បាសខ្សោយ + អាស៊ីតខ្លាំង ($\\text{pH}_E < 7$)៖ ប្រើ Methyl Orange ឬ Methyl Red។',
        ],
        pointsEn: [
          'Choose indicator whose transition range straddles $\\text{pH}_E$: Phenolphthalein for weak acid + strong base ($>7$), Methyl Orange for weak base + strong acid ($<7$), BTB for strong-strong ($=7$).',
        ],
      },
    ],
    tipsAndTricksKm: [
      'អំឡុងអត្រាកម្ម បើបន្ថែមទឹកបន្តិចក្នុងកែវសំណាក ចំណុចសមមូល $V_E$ នៅដដែលព្រោះចំនួនម៉ូលអង្គធាតុរលាយ $n = C_a V_a$ មិនផ្លាស់ប្តូរទេ!',
    ],
    tipsAndTricksEn: [
      'Adding distilled water to the sample flask changes $\\text{pH}_0$ slightly, but NEVER changes equivalence volume $V_E$.',
    ],
  },
  {
    id: 'chem-equilibrium',
    subjectId: 'chemistry',
    chapterKm: 'ជំពូកទី៤៖ លំនឹងគីមី · មេរៀនទី៦',
    chapterEn: 'Chapter 4: Chemical Equilibrium · Lesson 6',
    titleKm: 'លំនឹងគីមី ($K_c, K_p, K_a, K_b$)',
    titleEn: 'Chemical Equilibrium & Weak Acid/Base Constants',
    sourceFileName: 'Chemistry_f895041e.pdf',
    sourceFileUrl: '/assets/aistudio/Chemistry_f895041e.pdf',
    sourcePages: 'pp. 168–188',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Chemistry_f895041e.pdf (ទំព័រ ១៦៨–១៨៨)៖ ថេរលំនឹង $K_c, K_p$, គោលការណ៍ Le Chatelier, ថេរអ៊ីយ៉ុងកម្ម $K_a, K_b$, សមាមាត្ររំលាយ $\\alpha$, និងសូលុយស្យុងទ្រនាប់។',
    overviewEn:
      'Verified from Chemistry_f895041e.pdf (pp. 168–188): Equilibrium constants $K_c, K_p$, Le Chatelier shifts, weak acid $K_a$ / $K_b$, ionization degree $\\alpha$, and buffers.',
    formulas: [
      {
        id: 'chem-f-eq1',
        nameKm: 'ថេរលំនឹង $K_c$, $K_a$ និងសមីការទ្រនាប់ Henderson-Hasselbalch',
        nameEn: 'Equilibrium $K_c$, Weak Acid $K_a$ & Buffer Equation',
        expression: '$$K_a = \\frac{[\\text{H}_3\\text{O}^+][\\text{A}^-]}{[\\text{HA}]} = \\frac{C\\alpha^2}{1-\\alpha}, \\qquad K_a K_b = K_w = 10^{-14}, \\qquad \\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}$$',
        explanationKm:
          'កាលណា $K_a$ កាន់តែធំ ($\\text{p}K_a$ កាន់តែតូច) អាស៊ីតកាន់តែខ្លាំង។ សម្រាប់ $\\alpha < 5\\%$: $[\\text{H}_3\\text{O}^+] \\approx \\sqrt{K_a C}$។',
        explanationEn:
          'Larger $K_a$ (smaller $\\text{p}K_a$) indicates stronger acid; conjugate pair obeys $K_a K_b = K_w$.',
        sourcePage: 'Chemistry_f895041e.pdf pp. 170–186',
        directExercise: {
          id: 'chem-f-eq1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ គណនា $\\text{pH}$ និងកម្រិតបំបែក $\\alpha$ នៃអាស៊ីតខ្សោយ',
          titleEn: 'Direct Application: Weak Acid pH & Ionization Degree',
          promptKm: 'សូលុយស្យុងអាស៊ីតអាសេទិច $\\text{CH}_3\\text{COOH}\\;0.10\\;\\text{M}$ មាន $K_a = 1.8\\times 10^{-5}$។ គណនា $[\\text{H}_3\\text{O}^+]$ និងកម្រិតបំបែក $\\alpha$។',
          promptEn: 'Find $[\\text{H}_3\\text{O}^+]$ and degree of ionization $\\alpha$ for $0.10\\;\\text{M}$ $\\text{CH}_3\\text{COOH}$ ($K_a = 1.8\\times 10^{-5}$).',
          stepsKm: [
            'ដោយ $C/K_a > 1000$, យក $[\\text{H}_3\\text{O}^+] \\approx \\sqrt{K_a C} = \\sqrt{1.8\\times 10^{-5}\\times 0.10} = \\sqrt{1.8\\times 10^{-6}} \\approx 1.34\\times 10^{-3}\\;\\text{M}$។',
            '$\\alpha = \\dfrac{1.34\\times 10^{-3}}{0.10} = 1.34\\% < 5\\%$ (ទទួលយកបាន)។',
          ],
          stepsEn: [
            '$[\\text{H}_3\\text{O}^+] \\approx \\sqrt{1.8\\times 10^{-6}} \\approx 1.34\\times 10^{-3}\\;\\text{M}$.',
            '$\\alpha = 1.34\\%$.',
          ],
          answerKm: '$[\\text{H}_3\\text{O}^+] \\approx 1.34\\times 10^{-3}\\;\\text{M},\\; \\alpha = 1.34\\%$',
          answerEn: '$1.34\\times 10^{-3}\\;\\text{M},\\; \\alpha = 1.34\\%$',
          difficulty: 'Easy',
          sourcePage: 'Chemistry_f895041e.pdf p. 179',
          isOriginalFromPdf: true,
        },
        mediumExercise: {
          id: 'chem-f-eq1-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ រក $K_a$ ពី $\\text{pH}$ បាសខ្សោយ $\\text{NH}_3$ និងទំនាក់ទំនង $K_a K_b = K_w$',
          titleEn: 'Medium (Untold Rule): Finding $K_a$ of $\\text{NH}_4^+$ via Weak Base $\\text{NH}_3$ pH',
          promptKm: 'សូលុយស្យុង $\\text{NH}_3\\;0.10\\;\\text{M}$ មាន $\\text{pH} = 11.1$ នៅ $25^\\circ\\text{C}$ ($10^{-2.9} \\approx 1.26\\times 10^{-3}$). គណនា $K_b(\\text{NH}_3)$ និង $K_a(\\text{NH}_4^+)$។',
          promptEn: 'A $0.10\\;\\text{M}$ $\\text{NH}_3$ solution has $\\text{pH}=11.1$ at $25^\\circ\\text{C}$ ($10^{-2.9} \\approx 1.26\\times 10^{-3}$). Compute $K_b(\\text{NH}_3)$ and $K_a(\\text{NH}_4^+)$.',
          stepsKm: [
            '$\\text{pOH} = 14 - 11.1 = 2.9 \\implies [\\text{OH}^-] = 10^{-2.9} \\approx 1.26\\times 10^{-3}\\;\\text{M}$។',
            '$K_b = \\dfrac{[\\text{OH}^-]^2}{C_b - [\\text{OH}^-]} \\approx \\dfrac{(1.26\\times 10^{-3})^2}{0.10} \\approx 1.59\\times 10^{-5}$។',
            'វិធានបន្ថែម ($K_a K_b = K_w$)៖ $K_a(\\text{NH}_4^+) = \\dfrac{10^{-14}}{1.59\\times 10^{-5}} \\approx 6.29\\times 10^{-10}$។',
          ],
          stepsEn: [
            '$\\text{pOH} = 2.9 \\implies [\\text{OH}^-] \\approx 1.26\\times 10^{-3}\\;\\text{M} \\implies K_b \\approx 1.59\\times 10^{-5}$.',
            'Conjugate relation: $K_a(\\text{NH}_4^+) = 10^{-14} / K_b \\approx 6.29\\times 10^{-10}$.',
          ],
          answerKm: '$K_b \\approx 1.59\\times 10^{-5},\\; K_a \\approx 6.29\\times 10^{-10}$',
          answerEn: '$K_b \\approx 1.59\\times 10^{-5},\\; K_a \\approx 6.29\\times 10^{-10}$',
          difficulty: 'Medium',
          sourcePage: 'BACII Conjugate Constants',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-eq1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រៀបចំសូលុយស្យុងទ្រនាប់ $\\text{pH} = 5.0$',
          titleEn: 'Critical Thinking: Buffer Mixture Ratio & Added Acid Shift',
          promptKm: 'លាយ $V_1\\;\\text{mL}$ នៃ $\\text{CH}_3\\text{COOH}\\;0.1\\;\\text{M}$ ($\\text{p}K_a = 4.7$) ជាមួយ $V_2\\;\\text{mL}$ នៃ $\\text{CH}_3\\text{COONa}\\;0.1\\;\\text{M}$ ដើម្បីបានទ្រនាប់ $\\text{pH} = 5.0$។ រកផលធៀបមាឌ $\\dfrac{V_2}{V_1}$។',
          promptEn: 'Mix $V_1\\;\\text{mL}$ of $0.1\\;\\text{M}$ $\\text{CH}_3\\text{COOH}$ ($\\text{p}K_a=4.7$) and $V_2\\;\\text{mL}$ of $0.1\\;\\text{M}$ $\\text{CH}_3\\text{COONa}$ to obtain a $\\text{pH}=5.0$ buffer. Find $\\dfrac{V_2}{V_1}$.',
          stepsKm: [
            'អនុវត្ត $\\text{pH} = \\text{p}K_a + \\log\\dfrac{[\\text{A}^-]}{[\\text{HA}]} \\implies 5.0 = 4.7 + \\log\\dfrac{0.1 V_2}{0.1 V_1}$។',
            '$\\log\\left(\\dfrac{V_2}{V_1}\\right) = 0.3 \\approx \\log 2 \\implies \\dfrac{V_2}{V_1} \\approx 2$។',
          ],
          stepsEn: [
            '$\\log(V_2/V_1) = 5.0 - 4.7 = 0.3 \\approx \\log 2$.',
            'Therefore $V_2 / V_1 \\approx 2$.',
          ],
          answerKm: '$\\dfrac{V_2}{V_1} \\approx 2$',
          answerEn: '$\\dfrac{V_2}{V_1} \\approx 2$',
          difficulty: 'Hard',
          sourcePage: 'BACII Buffer Problem',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'chem-f-eq2',
        nameKm: 'លំនឹងឧស្ម័ន $K_c, K_p$ និងគោលការណ៍ Le Chatelier',
        nameEn: 'Gas Equilibrium $K_c, K_p$ & Le Chatelier Shifts',
        expression: '$$K_p = K_c(RT)^{\\Delta n}, \\qquad \\Delta n = n_{\\text{gas, prod}} - n_{\\text{gas, react}}, \\qquad K_c = \\frac{[C]^c[D]^d}{[A]^a[B]^b}$$',
        explanationKm:
          'អង្គធាតុរឹង ($s$) និងរាវសុទ្ធ ($l$) មិនសរសេរចូលក្នុងកន្សោម $K_c$ ឬ $K_p$ ឡើយ! បង្កើនសម្ពាធ $\\to$ រំកិលទៅខាងម៉ូលឧស្ម័នតិចជាង; បង្កើន $T \\to$ រំកិលទៅទិសស្រូបកម្តៅ ($\\Delta H > 0$)។',
        explanationEn:
          'Pure solids $(s)$ and liquids $(l)$ are omitted from $K_c/K_p$. Higher pressure favors fewer gas moles; higher $T$ shifts toward endothermic direction ($\\Delta H>0$).',
        sourcePage: 'Chemistry_f895041e.pdf pp. 168–178',
        directExercise: {
          id: 'chem-f-eq2-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ រក $K_c$ ពីតារាង ICE',
          titleEn: 'Direct Application: ICE Table Equilibrium Constant $K_c$',
          promptKm: 'ក្នុងបរិមាណ $1\\;\\text{L}$ គេដាក់ $2\\;\\text{mol}$ $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)$។ នៅលំនឹងនៅសល់ $\\text{N}_2\\text{O}_4\\; 1.2\\;\\text{mol}$។ គណនា $K_c$។',
          promptEn: 'In a $1\\;\\text{L}$ vessel, $2\\;\\text{mol}$ $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)$ reaches equilibrium with $1.2\\;\\text{mol}$ $\\text{N}_2\\text{O}_4$ left. Compute $K_c$.',
          stepsKm: [
            'បំបែក $\\text{N}_2\\text{O}_4$: $x = 2 - 1.2 = 0.8\\;\\text{mol} \\implies [\\text{NO}_2] = 2(0.8) = 1.6\\;\\text{M}$។',
            '$K_c = \\dfrac{[\\text{NO}_2]^2}{[\\text{N}_2\\text{O}_4]} = \\dfrac{1.6^2}{1.2} = \\dfrac{2.56}{1.2} \\approx 2.13$។',
          ],
          stepsEn: [
            '$[\\text{N}_2\\text{O}_4]_{\\text{eq}}=1.2\\;\\text{M}$, $[\\text{NO}_2]_{\\text{eq}}=1.6\\;\\text{M} \\implies K_c = 1.6^2/1.2 \\approx 2.13$.',
          ],
          answerKm: '$K_c \\approx 2.13$',
          answerEn: '$K_c \\approx 2.13$',
          difficulty: 'Easy',
          sourcePage: 'BACII ICE Table Standard',
          isOriginalFromPdf: false,
        },
        mediumExercise: {
          id: 'chem-f-eq2-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ លំនឹងអេតេរ៉ូសែន (មិនរាប់រឹង/រាវក្នុង $K_c, K_p$)',
          titleEn: 'Medium (Untold Rule): Heterogeneous Equilibrium Excluding Solids in $K_p$',
          promptKm: 'ដុតកម្តៅ $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$ នៅ $800^\\circ\\text{C}$ ($T=1073\\;\\text{K}$) ដោយសម្ពាធ $\\text{CO}_2$ នៅលំនឹងគឺ $0.22\\;\\text{atm}$ ($R = 0.082\\;\\text{L}\\cdot\\text{atm/mol}\\cdot\\text{K}$)។ គណនា $K_p$ និង $K_c$។',
          promptEn: 'At $800^\\circ\\text{C}$ ($1073\\;\\text{K}$), $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$ equilibrates at $P_{\\text{CO}_2} = 0.22\\;\\text{atm}$. Find $K_p$ and $K_c$ ($R=0.082$).',
          stepsKm: [
            'វិធានបន្ថែម៖ មិនសរសេរអង្គធាតុរឹង $(s)$ ក្នុង $K_p$ ទេ $\\implies K_p = P_{\\text{CO}_2} = 0.22$។',
            '$\\Delta n_{\\text{gas}} = 1 - 0 = 1 \\implies K_c = \\dfrac{K_p}{RT} = \\dfrac{0.22}{0.082 \\times 1073} \\approx 2.50\\times 10^{-3}$។',
          ],
          stepsEn: [
            'Omit solids from $K_p$: $K_p = P_{\\text{CO}_2} = 0.22$.',
            '$\\Delta n_{\\text{gas}} = 1 \\implies K_c = 0.22 / (0.082 \\times 1073) \\approx 2.50\\times 10^{-3}$.',
          ],
          answerKm: '$K_p = 0.22,\\; K_c \\approx 2.50\\times 10^{-3}$',
          answerEn: '$K_p = 0.22,\\; K_c \\approx 2.50\\times 10^{-3}$',
          difficulty: 'Medium',
          sourcePage: 'BACII Heterogeneous Equilibrium',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-eq2-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ សំយោគអាម៉ូញ៉ាក់ Le Chatelier',
          titleEn: 'Critical Thinking: Haber Process Shift Under $T$ and $P$',
          promptKm: 'ចំពោះ $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g),\\; \\Delta H = -92\\;\\text{kJ}$៖ តើត្រូវបង្កើនឬបន្ថយ (១) សម្ពាធ $P$, (២) សីតុណ្ហភាព $T$, និង (៣) តើកាតាលីករ $\\text{Fe}$ បង្កើន $K_c$ ដែរឬទេ?',
          promptEn: 'For $\\text{N}_2(g)+3\\text{H}_2(g)\\rightleftharpoons 2\\text{NH}_3(g),\\; \\Delta H=-92\\;\\text{kJ}$: how do higher $P$, higher $T$, and catalyst $\\text{Fe}$ affect yield and $K_c$?',
          stepsKm: [
            '(១) $P$ កើន $\\to$ រំកិលទៅទិសស្តាំ ($4 \\to 2$ ម៉ូលឧស្ម័ន) បង្កើនទិន្នផល $\\text{NH}_3$។',
            '(២) ប្រតិកម្មបញ្ចេញកម្តៅ ($\\Delta H < 0$) $\\implies$ បង្កើន $T$ រំកិលទៅឆ្វេង និងបន្ថយ $K_c$។',
            '(៣) កាតាលីករមិនផ្លាស់ប្តូរ $K_c$ ឬទិសលំនឹងទេ គឺគ្រាន់តែជួយដល់លំនឹងលឿនជាងមុន។',
          ],
          stepsEn: [
            '(1) Higher $P$ favors right ($2<4$ gas moles). (2) Higher $T$ shifts left (exothermic) & lowers $K_c$. (3) Catalyst leaves $K_c$ unchanged.',
          ],
          answerKm: 'បង្កើន $P$, បន្ថយ $T$; កាតាលីករមិនប្តូរ $K_c$ ទេ',
          answerEn: 'Raise $P$, lower $T$; catalyst leaves $K_c$ unchanged',
          difficulty: 'Hard',
          sourcePage: 'BACII Le Chatelier Essay',
          isOriginalFromPdf: false,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'chem-sn-eq',
        headingKm: 'លក្ខខណ្ឌតុល្យភាពសូលុយស្យុងទ្រនាប់ & $K_c$',
        headingEn: 'Equilibrium Constants & Buffer Rules',
        pointsKm: [
          'មានតែសីតុណ្ហភាព $T$ តែមួយគត់ដែលអាចផ្លាស់ប្តូរតម្លៃ $K_c, K_p, K_a, K_b, K_w$!',
          'សូលុយស្យុងទ្រនាប់ (Buffer) ផ្សំពីអាស៊ីតខ្សោយ + អំបិលបាសឆ្លាស់ ($\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$) ការពារ $\\text{pH}$ មិនឱ្យប្រែប្រួលខ្លាំង។',
        ],
        pointsEn: [
          'Only temperature $T$ changes $K_c, K_p, K_a, K_b, K_w$.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'ពេលរកទ្រនាប់៖ $\\text{pH} = \\text{p}K_a$ លុះត្រា $[\\text{A}^-] = [\\text{HA}]$; កុំច្រឡំយកម៉ូលអាស៊ីតខ្សោយស្មើ $\\text{NaOH}$ បន្ថែម (ព្រោះ $\\text{NaOH}$ ត្រូវស្មើពាក់កណ្តាលដើម្បីនៅសល់ $\\text{HA}$ ស្មើ $\\text{A}^-$)!',
    ],
    tipsAndTricksEn: [
      'Mixing weak acid with HALF-equivalent strong base produces the optimal $\\text{pH} = \\text{p}K_a$ buffer.',
    ],
  },

  // ================= CHAPTER 5: ORGANIC CHEMISTRY (2 SEPARATE LESSONS) =================
  {
    id: 'chem-esters-saponification',
    subjectId: 'chemistry',
    chapterKm: 'ជំពូកទី៥៖ គីមីសរីរាង្គ · មេរៀនទី៧',
    chapterEn: 'Chapter 5: Organic Chemistry · Lesson 7',
    titleKm: 'អេស្ទែ និងប្រតិកម្មសាប៊ូកម្ម',
    titleEn: 'Esters, Triglycerides & Saponification',
    sourceFileName: 'Chemistry_f895041e.pdf',
    sourceFileUrl: '/assets/aistudio/Chemistry_f895041e.pdf',
    sourcePages: 'pp. 189–214',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Chemistry_f895041e.pdf (ទំព័រ ១៨៩–២១៤)៖ នាមវលីអេស្ទែ ប្រតិកម្មអេស្ទែកម្ម ទិន្នផល $Rd$, អ៊ីដ្រូលីសអេស្ទែ និងសាប៊ូកម្មគ្លីសេរីតជាមួយសូដ។',
    overviewEn:
      'Verified from Chemistry_f895041e.pdf (pp. 189–214): Ester nomenclature, reversible esterification yield $Rd$, and complete triglyceride saponification.',
    formulas: [
      {
        id: 'chem-f-org1',
        nameKm: 'អេស្ទែកម្ម សាប៊ូកម្ម និងទិន្នផលប្រតិកម្ម ($Rd$)',
        nameEn: 'Esterification, Saponification & Yield',
        expression: '$$\\text{R-COOH} + \\text{R\'-OH} \\rightleftharpoons \\text{R-COO-R\'} + \\text{H}_2\\text{O}, \\qquad Rd = \\frac{n_{\\text{actual}}}{n_{\\text{theoretical}}}\\times 100\\%$$',
        explanationKm:
          'អេស្ទែកម្មសមមូល (១:១) ប្រើអាល់កុលថ្នាក់ I បាន $Rd = 67\\%$, ថ្នាក់ II $60\\%$, ថ្នាក់ III $5\\text{–}10\\%$។ សាប៊ូកម្មជាប្រតិកម្មសព្វ ($\\to$)។',
        explanationEn:
          'Equimolar esterification reaches equilibrium at 67% (1° alcohol) or 60% (2°). Saponification goes to completion.',
        sourcePage: 'Chemistry_f895041e.pdf pp. 194–206',
        directExercise: {
          id: 'chem-f-org1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ សាប៊ូកម្មទ្រីស្ដេអារីន (ទំព័រ ២០២)',
          titleEn: 'Direct Application: Triglyceride Saponification (p. 202)',
          promptKm: 'សាប៊ូកម្ម $89\\;\\text{g}$ ទ្រីស្ដេអារីន ($M = 890\\;\\text{g/mol}$) ជាមួយ $\\text{NaOH}$។ រកម៉ាសសាប៊ូ ($M = 306\\;\\text{g/mol}$) ដែលទទួលបាន។',
          promptEn: '$89\\;\\text{g}$ tristearin ($M = 890$) reacts completely with $\\text{NaOH}$. Find soap mass formed ($M = 306$).',
          stepsKm: [
            '$n_{\\text{tristearin}} = \\frac{89}{890} = 0.1\\;\\text{mol} \\implies n_{\\text{soap}} = 3\\times 0.1 = 0.3\\;\\text{mol}$។',
            '$m_{\\text{soap}} = 0.3 \\times 306 = 91.8\\;\\text{g}$។',
          ],
          stepsEn: [
            '$n_{\\text{soap}} = 3\\times 0.1 = 0.3\\;\\text{mol} \\implies m = 91.8\\;\\text{g}$.',
          ],
          answerKm: '$91.8\\;\\text{g}$',
          answerEn: '$91.8\\;\\text{g}$',
          difficulty: 'Easy',
          sourcePage: 'Chemistry_f895041e.pdf pp. 202–206',
          isOriginalFromPdf: true,
        },
        mediumExercise: {
          id: 'chem-f-org1-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ រកម៉ាសអេស្ទែពីប្រតិកម្មប្រទាញ និងទិន្នផលអាល់កុលថ្នាក់ I ($67\\%$)',
          titleEn: 'Medium (Untold Rule): Ester Yield With $1^\\circ$ Alcohol ($67\\%$) & Mass Conversion',
          promptKm: 'ដុតកម្តៅ $6.0\\;\\text{g}$ $\\text{CH}_3\\text{COOH}$ ($M=60$) ជាមួយ $4.6\\;\\text{g}$ $\\text{C}_2\\text{H}_5\\text{OH}$ ($M=46$) ក្រោម $\\text{H}_2\\text{SO}_4$ ខាប់។ គណនាម៉ាសអេស្ទែ ($M=88$) ដែលទទួលបាន បើទិន្នផលតាមអាល់កុលថ្នាក់ I គឺ $Rd = 67\\%$។',
          promptEn: 'Heat $6.0\\;\\text{g}$ $\\text{CH}_3\\text{COOH}$ ($M=60$) with $4.6\\;\\text{g}$ $\\text{C}_2\\text{H}_5\\text{OH}$ ($M=46$). Find ester ($M=88$) mass produced given equimolar $1^\\circ$ alcohol equilibrium yield $Rd = 67\\%$.',
          stepsKm: [
            '$n_{\\text{acid}} = \\frac{6.0}{60} = 0.10\\;\\text{mol}$; $n_{\\text{alcohol}} = \\frac{4.6}{46} = 0.10\\;\\text{mol}$ (សមមូល $1:1$)។',
            'ម៉ាសអេស្ទែទ្រឹស្តី $= 0.10 \\times 88 = 8.80\\;\\text{g}$។',
            'ម៉ាសពិត៖ $m_{\\text{actual}} = 8.80 \\times 0.67 = 5.90\\;\\text{g}$។',
          ],
          stepsEn: [
            'Equimolar $0.10\\;\\text{mol}$ acid and $0.10\\;\\text{mol}$ alcohol give theoretical ester mass $8.80\\;\\text{g}$.',
            'Actual mass: $8.80 \\times 0.67 = 5.90\\;\\text{g}$.',
          ],
          answerKm: '$5.90\\;\\text{g}$',
          answerEn: '$5.90\\;\\text{g}$',
          difficulty: 'Medium',
          sourcePage: 'BACII Equimolar Esterification',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-org1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ បង្កើនទិន្នផលអេស្ទែដោយប្រើប្រតិករលើស',
          titleEn: 'Critical Thinking: Shifting Esterification Equilibrium ($K_c = 4$)',
          promptKm: 'ថេរលំនឹងអេស្ទែកម្មរវាងអាស៊ីតអេតាណូអ៊ិច និងអេតាណុលគឺ $K_c = 4$។ បើលាយ $1\\;\\text{mol}$ អាស៊ីត និង $2\\;\\text{mol}$ អេតាណុល គណនាទិន្នផលអេស្ទែ ($Rd$) ធៀបនឹងអាស៊ីត។',
          promptEn: 'Esterification equilibrium constant is $K_c = 4$. If $1\\;\\text{mol}$ acid reacts with $2\\;\\text{mol}$ alcohol, compute percentage conversion of acid.',
          stepsKm: [
            'តាង $x$ ជាចំនួនម៉ូលអេស្ទែនៅលំនឹង៖ $\\dfrac{x^2}{(1-x)(2-x)} = 4 \\implies 3x^2 - 12x + 8 = 0$។',
            '$x = \\dfrac{12 - \\sqrt{48}}{6} \\approx 0.845\\;\\text{mol} \\implies Rd = 84.5\\%$ (កើនលើស $67\\%$)។',
          ],
          stepsEn: [
            '$\\frac{x^2}{(1-x)(2-x)} = 4 \\implies 3x^2 - 12x + 8 = 0 \\implies x \\approx 0.845\\;\\text{mol}$ ($84.5\\%$).',
          ],
          answerKm: '$Rd \\approx 84.5\\%$',
          answerEn: '$84.5\\%$',
          difficulty: 'Hard',
          sourcePage: 'BACII Le Chatelier Organic',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'chem-f-org2',
        nameKm: 'សំយោគអេស្ទែសព្វ ($Rd = 100\\%$) ដោយក្លរួអាស៊ីល & អានីឌ្រីតអាស៊ីត',
        nameEn: '100%-Yield Ester Synthesis via Acyl Chloride & Acid Anhydride',
        expression: '$$\\text{R-CO-Cl} + \\text{R\'-OH} \\xrightarrow{\\text{100\\%}} \\text{R-COO-R\'} + \\text{HCl}\\uparrow, \\qquad (\\text{R-CO})_2\\text{O} + \\text{R\'-OH} \\to \\text{R-COO-R\'} + \\text{R-COOH}$$',
        explanationKm:
          'ដើម្បីជៀសវាងប្រតិកម្មទៅវិញទៅមក ($67\\%$) គេប្រើក្លរួអាស៊ីល ឬអានីឌ្រីតអាស៊ីត ជំនួសអាស៊ីតកាបុកស៊ីលិច — ប្រតិកម្មប្រព្រឹត្តទៅលឿន សព្វ ($Rd=100\\%$) និងគ្មានទឹកកកើត! ត្រូវប្រើជាប្រចាំក្នុងសំយោគអាស្ពីរីន និងប្រេងក្រអូប។',
        explanationEn:
          'Acyl chlorides and acid anhydrides react rapidly and completely ($Rd = 100\\%$, irreversible) with alcohols to synthesize esters without water byproduct.',
        sourcePage: 'Chemistry_f895041e.pdf pp. 207–214',
        directExercise: {
          id: 'chem-f-org2-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ សំយោគអេស្ទែពីអេតាណូអ៊ីលក្លរួ',
          titleEn: 'Direct Application: Irreversible Ester from Ethanoyl Chloride',
          promptKm: 'ឱ្យ $7.85\\;\\text{g}$ អេតាណូអ៊ីលក្លរួ ($\\text{CH}_3\\text{COCl}, M = 78.5\\;\\text{g/mol}$) ប្រតិកម្មសព្វជាមួយអេតាណុលលើស។ រកម៉ាសអេទីលអេតាណូអាត ($M = 88$) ដែលទទួលបាន។',
          promptEn: '$7.85\\;\\text{g}$ ethanoyl chloride ($M=78.5$) reacts completely with excess ethanol. Find mass of ethyl ethanoate ($M=88$) produced.',
          stepsKm: [
            '$n(\\text{CH}_3\\text{COCl}) = \\frac{7.85}{78.5} = 0.1\\;\\text{mol}$។',
            'ដោយ $Rd = 100\\%$: $m_{\\text{ester}} = 0.1 \\times 88 = 8.8\\;\\text{g}$។',
          ],
          stepsEn: [
            '$n = 0.1\\;\\text{mol}$, and irreversible yield $= 100\\% \\implies m = 8.8\\;\\text{g}$.',
          ],
          answerKm: '$8.8\\;\\text{g}$',
          answerEn: '$8.8\\;\\text{g}$',
          difficulty: 'Easy',
          sourcePage: 'BACII Acyl Chloride Drill',
          isOriginalFromPdf: false,
        },
        mediumExercise: {
          id: 'chem-f-org2-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ ប្រៀបធៀបសំយោគអាស្ពីរីនពីអានីឌ្រីតអេតាណូអ៊ិច',
          titleEn: 'Medium (Untold Rule): Byproduct Carboxylic Acid & 1:1 Anhydride Ratio',
          promptKm: 'ប្រតិកម្មរវាង $10.2\\;\\text{g}$ អានីឌ្រីតអេតាណូអ៊ិច ($M=102$) និងអេតាណុលលើសបង្កើតបានអេស្ទែ និងផលិតផលបន្ទាប់ $X$។ រកម៉ាសអេស្ទែ ($M=88$) និងឈ្មោះផលិតផល $X$។',
          promptEn: '$10.2\\;\\text{g}$ ethanoic anhydride ($M=102$) reacts with excess ethanol forming an ester and byproduct $X$. Find ester mass ($M=88$) and identify $X$.',
          stepsKm: [
            'វិធានបន្ថែម៖ $(\\text{CH}_3\\text{CO})_2\\text{O} + \\text{C}_2\\text{H}_5\\text{OH} \\to \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{CH}_3\\text{COOH}$ ($1$ ម៉ូលអេស្ទែ មិនមែន $2$ ទេ!)។',
            '$n_{\\text{anhydride}} = \\frac{10.2}{102} = 0.1\\;\\text{mol} \\implies m_{\\text{ester}} = 0.1 \\times 88 = 8.8\\;\\text{g}$ និង $X$ ជាអាស៊ីតអេតាណូអ៊ិច ($\\text{CH}_3\\text{COOH}$)។',
          ],
          stepsEn: [
            'Anhydride esterification yields $1$ mole ester and $1$ mole $\\text{CH}_3\\text{COOH}$ byproduct.',
            '$n = 0.1\\;\\text{mol} \\implies 8.8\\;\\text{g}$ ethyl ethanoate and $X = \\text{CH}_3\\text{COOH}$.',
          ],
          answerKm: '$8.8\\;\\text{g}$, $X = \\text{CH}_3\\text{COOH}$',
          answerEn: '$8.8\\;\\text{g}$, $X = \\text{CH}_3\\text{COOH}$',
          difficulty: 'Medium',
          sourcePage: 'BACII Anhydride Synthesis',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-org2-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រករូបមន្តអេស្ទែពីប្រតិកម្មចំហេះ និងសាប៊ូកម្ម',
          titleEn: 'Critical Thinking: Identifying Ester Formula from Saponification Molar Mass',
          promptKm: 'អេស្ទែឆ្អែតម៉ូណូ $E$ ($\\text{C}_n\\text{H}_{2n}\\text{O}_2$) ម៉ាស $7.4\\;\\text{g}$ ប្រតិកម្មសព្វជាមួយ $100\\;\\text{mL}$ $\\text{NaOH}\\;1\\;\\text{M}$ បានអំបិលម៉ាស $6.8\\;\\text{g}$។ រករូបមន្តស្ទើរលាតរបស់ $E$។',
          promptEn: '$7.4\\;\\text{g}$ of saturated monoester $E$ reacts completely with $100\\;\\text{mL}$ of $1\\;\\text{M}$ $\\text{NaOH}$ producing $6.8\\;\\text{g}$ sodium salt. Identify $E$.',
          stepsKm: [
            '$n_E = n_{\\text{NaOH}} = 0.1\\;\\text{mol} \\implies M_E = 74 = 14n + 32 \\implies n = 3$ ($\\text{C}_3\\text{H}_6\\text{O}_2$)។',
            '$M_{\\text{salt}} = \\frac{6.8}{0.1} = 68 = R + 67 \\implies R = 1$ ($\\text{H}-$) ដូច្នេះអំបិលគឺ $\\text{HCOONa}$។',
            'ដូច្នេះ $E$ គឺ $\\text{HCOOC}_2\\text{H}_5$ (អេទីលមេតាណូអាត)។',
          ],
          stepsEn: [
            '$n = 0.1\\;\\text{mol} \\implies M_E = 74$ ($\\text{C}_3\\text{H}_6\\text{O}_2$). $M_{\\text{salt}} = 68 \\implies \\text{HCOONa}$, so $E$ is $\\text{HCOOC}_2\\text{H}_5$.',
          ],
          answerKm: '$\\text{HCOOC}_2\\text{H}_5$ (អេទីលមេតាណូអាត)',
          answerEn: '$\\text{HCOOC}_2\\text{H}_5$ (Ethyl methanoate)',
          difficulty: 'Hard',
          sourcePage: 'BACII Organic Identification',
          isOriginalFromPdf: false,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'chem-sn-esters',
        headingKm: 'តារាងម៉ាសម៉ូលរហ័ស & នាមវលីអេស្ទែ ($\\text{R-COO-R\'}$)',
        headingEn: 'Ester Molar Masses & Quick Naming Rule',
        pointsKm: [
          'អេស្ទែឆ្អែតម៉ូណូ ($\\text{C}_n\\text{H}_{2n}\\text{O}_2$)៖ $M=60$ ($n=2$), $M=74$ ($n=3$), $M=88$ ($n=4$), $M=102$ ($n=5$)។',
          'សាប៊ូកម្មគ្លីសេរីត៖ $n_{\\text{NaOH}} = 3 n_{\\text{triglyceride}} = 3 n_{\\text{glycerol}}$ ($M_{\\text{glycerol}} = 92\\;\\text{g/mol}$)។',
        ],
        pointsEn: [
          'Key ester masses: $\\text{C}_2=60, \\text{C}_3=74, \\text{C}_4=88, \\text{C}_5=102$. Remember $M_{\\text{glycerol}}=92$.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'ប្រតិកម្មសាប៊ូកម្មអនុវត្តច្បាប់រក្សាម៉ាស៖ $m_{\\text{ester}} + m_{\\text{NaOH reacted}} = m_{\\text{salt}} + m_{\\text{alcohol}}$ ជានិច្ច!',
    ],
    tipsAndTricksEn: [
      'Mass conservation shortcut for saponification: $m_{\\text{ester}} + m_{\\text{NaOH reacted}} = m_{\\text{salt}} + m_{\\text{alcohol}}$.',
    ],
  },
  {
    id: 'chem-amines-amino-acids',
    subjectId: 'chemistry',
    chapterKm: 'ជំពូកទី៥៖ គីមីសរីរាង្គ · មេរៀនទី៨',
    chapterEn: 'Chapter 5: Organic Chemistry · Lesson 8',
    titleKm: 'អាមីន និង $\\alpha$-អាមីណូអាស៊ីត',
    titleEn: 'Amines & Amino Acids',
    sourceFileName: 'Chemistry_f895041e.pdf',
    sourceFileUrl: '/assets/aistudio/Chemistry_f895041e.pdf',
    sourcePages: 'pp. 215–240 & 262–263',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Chemistry_f895041e.pdf (ទំព័រ ២១៥–២៤០ & ២៦២–២៦៣)៖ ចំណាត់ថ្នាក់អាមីនថ្នាក់ I-II-III, លក្ខណៈបាសអាមីន, អ៊ីយ៉ុងឌុប Zwitterion និងតារាងអាមីណូអាស៊ីតទាំង ២០។',
    overviewEn:
      'Verified from Chemistry_f895041e.pdf (pp. 215–240 & 262–263): Amine basicity, $\\alpha$-amino acid Zwitterion form, peptide bonds, and Appendix XIII amino acids.',
    formulas: [
      {
        id: 'chem-f-am1',
        nameKm: 'លក្ខណៈបាសនៃអាមីន និងអ៊ីយ៉ុងឌុប ($\\text{Zwitterion}$) អាមីណូអាស៊ីត',
        nameEn: 'Amine Basicity & Amino Acid Zwitterion Form',
        expression: '$$\\text{R-NH}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{R-NH}_3^+ + \\text{OH}^-, \\qquad \\text{H}_2\\text{N-CHR-COOH} \\rightleftharpoons {^+\\text{H}_3\\text{N-CHR-COO}^-}$$',
        explanationKm:
          'អាមីណូអាស៊ីតមានលក្ខណៈអំផូទែ (ធ្វើប្រតិកម្មទាំងជាមួយ $\\text{HCl}$ និង $\\text{NaOH}$)។ សម្ព័ន្ធប៉ិបទីត $(-\\text{CO-NH}-)$ កកើតរវាងម៉ូលេគុល $\\alpha$-អាមីណូអាស៊ីត។',
        explanationEn:
          'Amino acids exist as amphoteric zwitterions at neutral pH and condense into peptides via $-\\text{CO-NH}-$ links.',
        sourcePage: 'Chemistry_f895041e.pdf pp. 218–236',
        directExercise: {
          id: 'chem-f-am1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ប្រតិកម្មអាមីន និងអាស៊ីតខ្លាំង',
          titleEn: 'Direct Application: Methylamine + HCl Mass Stoichiometry',
          promptKm: 'ឱ្យ $6.2\\;\\text{g}$ មេទីលអាមីន ($\\text{CH}_3\\text{NH}_2,\\; M = 31\\;\\text{g/mol}$) ធ្វើប្រតិកម្មសព្វជាមួយ $\\text{HCl}$។ គណនាម៉ាសអំបិល $\\text{CH}_3\\text{NH}_3\\text{Cl}$ ដែលទទួលបាន។',
          promptEn: '$6.2\\;\\text{g}$ methylamine ($\\text{CH}_3\\text{NH}_2, M=31$) reacts completely with $\\text{HCl}$. Find mass of $\\text{CH}_3\\text{NH}_3\\text{Cl}$ ($M=67.5$) formed.',
          stepsKm: [
            '$n(\\text{CH}_3\\text{NH}_2) = \\frac{6.2}{31} = 0.2\\;\\text{mol} \\implies n(\\text{salt}) = 0.2\\;\\text{mol}$។',
            '$m_{\\text{salt}} = 0.2 \\times 67.5 = 13.5\\;\\text{g}$។',
          ],
          stepsEn: [
            '$n = 6.2/31 = 0.2\\;\\text{mol} \\implies m = 0.2\\times 67.5 = 13.5\\;\\text{g}$.',
          ],
          answerKm: '$13.5\\;\\text{g}$',
          answerEn: '$13.5\\;\\text{g}$',
          difficulty: 'Easy',
          sourcePage: 'Chemistry_f895041e.pdf p. 224',
          isOriginalFromPdf: true,
        },
        mediumExercise: {
          id: 'chem-f-am1-med',
          titleKm: 'លំហាត់កម្រិតមធ្យម៖ រកម៉ាសឌីប៉ិបទីត និង $\\text{pH}$ នៃ Zwitterion',
          titleEn: 'Medium (Untold Rule): Dipeptide Condensation Mass Loss ($-18\\;\\text{g}$ Water)',
          promptKm: 'សំយោគឌីប៉ិបទីត $\\text{Gly-Ala}$ ពី $\\text{Glycine}$ ($M=75$) ចំនួន $1\\;\\text{mol}$ និង $\\text{Alanine}$ ($M=89$) ចំនួន $1\\;\\text{mol}$។ គណនាម៉ាសម៉ូលនៃឌីប៉ិបទីត $\\text{Gly-Ala}$ និងចំនួនសម្ព័ន្ធប៉ិបទីត។',
          promptEn: 'Condense $1\\;\\text{mol}$ Glycine ($M=75$) and $1\\;\\text{mol}$ Alanine ($M=89$) into dipeptide $\\text{Gly-Ala}$. Find molar mass of $\\text{Gly-Ala}$ and peptide bond count.',
          stepsKm: [
            'វិធានបន្ថែម៖ ការភ្ជាប់អាមីណូអាស៊ីត $n$ ម៉ូលេគុលបញ្ចេញទឹក $(n-1)\\;\\text{H}_2\\text{O}$ ($18\\;\\text{g/mol}$)។',
            '$M_{\\text{Gly-Ala}} = 75 + 89 - 18(2-1) = 164 - 18 = 146\\;\\text{g/mol}$ (មាន $1$ សម្ព័ន្ធប៉ិបទីត $-\\text{CO-NH}-$)។',
          ],
          stepsEn: [
            'Condensing $n=2$ amino acids releases $n-1 = 1$ mole $\\text{H}_2\\text{O}$ ($18\\;\\text{g}$).',
            '$M = 75 + 89 - 18 = 146\\;\\text{g/mol}$ with $1$ peptide bond.',
          ],
          answerKm: '$146\\;\\text{g/mol}$, $1$ សម្ព័ន្ធប៉ិបទីត',
          answerEn: '$146\\;\\text{g/mol}$, $1$ peptide bond',
          difficulty: 'Medium',
          sourcePage: 'BACII Peptide Stoichiometry',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'chem-f-am1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រករូបមន្ត $\\alpha$-អាមីណូអាស៊ីតពីប្រតិកម្ម $\\text{NaOH}$ និង $\\text{HCl}$',
          titleEn: 'Critical Thinking: Identifying Amino Acid from Dual Acid/Base Mass',
          promptKm: '$\\alpha$-អាមីណូអាស៊ីត $X$ ចំនួន $0.1\\;\\text{mol}$ (មានក្រុម $-\\text{NH}_2$ មួយ និង $-\\text{COOH}$ មួយ) ធ្វើប្រតិកម្មល្មមជាមួយ $100\\;\\text{mL}$ $\\text{HCl}\\;1\\;\\text{M}$ បង្កើតជាអំបិលម៉ាស $12.55\\;\\text{g}$។ រកម៉ាសម៉ូល និងឈ្មោះ $X$។',
          promptEn: '$0.1\\;\\text{mol}$ of an $\\alpha$-amino acid $X$ (one $-\\text{NH}_2$, one $-\\text{COOH}$) reacts with $100\\;\\text{mL}$ of $1\\;\\text{M}$ $\\text{HCl}$ yielding $12.55\\;\\text{g}$ salt. Identify $X$.',
          stepsKm: [
            '$n(\\text{HCl}) = 0.1\\;\\text{mol} \\implies M_{\\text{salt}} = \\frac{12.55}{0.1} = 125.5\\;\\text{g/mol}$។',
            '$M_X = M_{\\text{salt}} - M_{\\text{HCl}} = 125.5 - 36.5 = 89\\;\\text{g/mol}$។',
            '$\\text{H}_2\\text{N-CH(R)-COOH} = 74 + R = 89 \\implies R = 15\\;(-\\text{CH}_3)$ ដូច្នេះ $X$ គឺ Alanine។',
          ],
          stepsEn: [
            '$M_{\\text{salt}} = 125.5 \\implies M_X = 125.5 - 36.5 = 89\\;\\text{g/mol}$.',
            'Side chain $R = 89 - 74 = 15$ ($-\\text{CH}_3$) $\\implies$ Alanine.',
          ],
          answerKm: 'Alanine ($M = 89\\;\\text{g/mol}$)',
          answerEn: 'Alanine ($M = 89\\;\\text{g/mol}$)',
          difficulty: 'Hard',
          sourcePage: 'BACII Amino Acid Identification',
          isOriginalFromPdf: false,
        },
      },
    ],
    referenceTables: [
      {
        id: 'chem-tbl-aa',
        titleKm: 'តារាងអាមីណូអាស៊ីតសំខាន់ៗ (Appendix XIII, ទំព័រ ២៦២–២៦៣)',
        titleEn: 'Transcribed Key Amino Acids from PDF Appendix XIII (pp. 262–263)',
        sourcePage: 'Chemistry_f895041e.pdf pp. 262–263 (Transcribed)',
        headers: ['Name', '3-Letter', '1-Letter', 'Side Chain / Class'],
        rows: [
          ['Glycine', 'Gly', 'G', '$-\\text{H}$ (Nonpolar / Achiral)'],
          ['Alanine', 'Ala', 'A', '$-\\text{CH}_3$ (Nonpolar)'],
          ['Valine / Leucine / Isoleucine', 'Val / Leu / Ile', 'V / L / I', 'Branched Alkyl (Nonpolar)'],
          ['Serine / Threonine / Tyrosine', 'Ser / Thr / Tyr', 'S / T / Y', 'Polar $-\\text{OH}$ groups'],
          ['Aspartic / Glutamic Acid', 'Asp / Glu', 'D / E', 'Acidic ($-\\text{COOH}$)'],
          ['Lysine / Arginine / Histidine', 'Lys / Arg / His', 'K / R / H', 'Basic ($-\\text{NH}_2$)'],
        ],
      },
    ],
    summaryNotes: [
      {
        id: 'chem-sn-amines',
        headingKm: 'សង្ខេបលំដាប់កម្លាំងបាសអាមីន & ចំណងប៉ិបទីត',
        headingEn: 'Amine Basicity Order & Peptide Hydrolysis',
        pointsKm: [
          'លំដាប់បាសក្នុងទឹក៖ អាមីនថ្នាក់ II ($\\text{R}_2\\text{NH}$) $>$ អាមីនថ្នាក់ I ($\\text{RNH}_2$) $>$ $\\text{NH}_3$ $>$ អានីលីន ($\\text{C}_6\\text{H}_5\\text{NH}_2$)។',
          'សំយោគ $n$-ប៉ិបទីតពី $\\alpha$-អាមីណូអាស៊ីត $n$ ម៉ូលេគុល បង្កើតសម្ព័ន្ធប៉ិបទីត $(n-1)$ និងទឹក $(n-1)\\;\\text{H}_2\\text{O}$: $M_{\\text{peptide}} = \\sum M_{\\text{AA}} - 18(n-1)$។',
        ],
        pointsEn: [
          'Aqueous basicity: $2^\\circ$ amine $>$ $1^\\circ$ amine $>$ $\\text{NH}_3$ $>$ aniline. $n$-peptide condensation releases $(n-1)\\;\\text{H}_2\\text{O}$.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'មើល $\\alpha$-អាមីណូអាស៊ីត $75 = \\text{Glycine}$, $89 = \\text{Alanine}$, $117 = \\text{Valine}$ (កើន $14$ តាមចំនួន $\\text{CH}_2$)! សំគាល់ភ្លាមៗពេលដោះស្រាយលំហាត់រករូបមន្ត!',
    ],
    tipsAndTricksEn: [
      'Quick BACII ID masses: Glycine $= 75$, Alanine $= 89$, Valine $= 117$. Subtract $18(n-1)$ when linking $n$ residues into a peptide.',
    ],
  },
];

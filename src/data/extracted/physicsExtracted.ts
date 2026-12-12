import { StudyLesson } from '../../types';

export const physicsExtractedLessons: StudyLesson[] = [
  // ================= UNIT 1: THERMODYNAMICS (3 SEPARATE LESSONS) =================
  {
    id: 'phys-kinetic-gas',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី១៖ ទែម៉ូឌីណាមិច · មេរៀនទី១',
    chapterEn: 'Unit 1: Thermodynamics · Lesson 1',
    titleKm: 'ទ្រឹស្តីស៊ីនេទិចឧស្ម័ន',
    titleEn: 'Kinetic Theory of Gases',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 1–17',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Physics_8881d968.pdf (ទំព័រ ១–១៧)៖ សមីការភាពឧស្ម័នបរិសុទ្ធ $PV=nRT$, ដង់ស៊ីតេឧស្ម័ន ថាមពលស៊ីនេទិចមធ្យមម៉ូលេគុល និងល្បឿនប្រសិទ្ធ $v_{\\text{rms}}$។',
    overviewEn:
      'Verified from Physics_8881d968.pdf (pp. 1–17): Ideal gas equation $PV = nRT$, gas density, average translational kinetic energy, and RMS molecular speed $v_{\\text{rms}}$.',
    sourceAnomalies: [
      'Source PDF p.22 prints oxygen molecule mass as "$4.65\\times 10^{-2}\\;\\text{kg}$" (missing exponent digit for "$4.65\\times 10^{-26}\\;\\text{kg}$").',
    ],
    formulas: [
      {
        id: 'phys-f-th1',
        nameKm: 'សមីការឧស្ម័នបរិសុទ្ធ និងល្បឿនប្រសិទ្ធម៉ូលេគុល ($v_{\\text{rms}}$)',
        nameEn: 'Ideal Gas Law & RMS Speed',
        expression: '$$PV = nRT = N k_B T, \\qquad E_c = \\frac{3}{2} k_B T, \\qquad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3k_B T}{m_0}}$$',
        explanationKm:
          '$R = 8.31\\;\\text{J/(mol}\\cdot\\text{K)}$, $k_B = 1.38\\times 10^{-23}\\;\\text{J/K}$, $N_A = 6.02\\times 10^{23}\\;\\text{mol}^{-1}$។ សីតុណ្ហភាពដាច់ខាត $T(\\text{K}) = t(^\\circ\\text{C}) + 273$។',
        explanationEn:
          'Ideal gas state and average translational kinetic energy proportional to Kelvin temperature $T$.',
        variables: [
          { symbol: 'P, V', meaningKm: 'សម្ពាធ និងមាឌឧស្ម័ន', meaningEn: 'Pressure & Volume', unit: '$\\text{Pa},\\;\\text{m}^3$' },
          { symbol: 'T', meaningKm: 'សីតុណ្ហភាពដាច់ខាត', meaningEn: 'Absolute Temp', unit: '$\\text{K}$' },
          { symbol: 'M', meaningKm: 'ម៉ាសម៉ូលឧស្ម័ន (គិតជា $\\text{kg/mol}$)', meaningEn: 'Molar mass in $\\text{kg/mol}$' },
        ],
        sourcePage: 'Physics_8881d968.pdf pp. 3–5',
        directExercise: {
          id: 'phys-f-th1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ល្បឿនប្រសិទ្ធម៉ូលេគុលអុកស៊ីសែន (ទំព័រ ៩)',
          titleEn: 'Direct Application: RMS Speed of $\\text{O}_2$ Molecules (p. 9)',
          promptKm: 'គណនាល្បឿនប្រសិទ្ធ $v_{\\text{rms}}$ នៃម៉ូលេគុលឧស្ម័នអុកស៊ីសែន ($M = 32\\;\\text{g/mol}$) នៅសីតុណ្ហភាព $27^\\circ\\text{C}$។ (យក $R = 8.31\\;\\text{J/mol}\\cdot\\text{K}$)',
          promptEn: 'Calculate $v_{\\text{rms}}$ of $\\text{O}_2$ ($M = 32\\;\\text{g/mol}$) at $27^\\circ\\text{C}$ ($R = 8.31$).',
          stepsKm: [
            'បម្លែង $T = 27 + 273 = 300\\;\\text{K}$ និង $M = 32 \\times 10^{-3}\\;\\text{kg/mol}$។',
            '$v_{\\text{rms}} = \\sqrt{\\dfrac{3 \\times 8.31 \\times 300}{32\\times 10^{-3}}} = \\sqrt{233718.75} \\approx 483.4\\;\\text{m/s}$។',
          ],
          stepsEn: [
            'Convert $T = 300\\;\\text{K}$ and $M = 0.032\\;\\text{kg/mol}$.',
            '$v_{\\text{rms}} = \\sqrt{3\\times 8.31\\times 300 / 0.032} \\approx 483.4\\;\\text{m/s}$.',
          ],
          answerKm: '$483.4\\;\\text{m/s}$',
          answerEn: '$483.4\\;\\text{m/s}$',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf pp. 9, 15',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-th1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ដំឡើងសីតុណ្ហភាពដើម្បីបង្កើន $v_{\\text{rms}}$ ទ្វេដង',
          titleEn: 'Critical Thinking: Doubling RMS Speed Temperature Shift',
          promptKm: 'ឧស្ម័នអ៊ីដ្រូសែននៅ $27^\\circ\\text{C}$។ តើត្រូវដំឡើងសីតុណ្ហភាពដល់ប៉ុន្មានអង្សាសេ ($^\\circ\\text{C}$) ដើម្បីឱ្យល្បឿនប្រសិទ្ធ $v_{\\text{rms}}$ កើនឡើង $2$ ដង?',
          promptEn: 'Hydrogen gas is at $27^\\circ\\text{C}$. To what Celsius temperature must it be heated to double $v_{\\text{rms}}$?',
          stepsKm: [
            'ដោយ $v_{\\text{rms}} \\propto \\sqrt{T}$ នោះ $\\dfrac{v_2}{v_1} = \\sqrt{\\dfrac{T_2}{T_1}} = 2 \\implies T_2 = 4T_1$។',
            '$T_1 = 27 + 273 = 300\\;\\text{K} \\implies T_2 = 4 \\times 300 = 1200\\;\\text{K}$។',
            'បម្លែងជាអង្សាសេ៖ $t_2 = 1200 - 273 = 927^\\circ\\text{C}$។',
          ],
          stepsEn: [
            'Since $v_{\\text{rms}} \\propto \\sqrt{T}$, doubling speed requires $T_2 = 4T_1 = 1200\\;\\text{K}$.',
            'Convert back to Celsius: $t_2 = 1200 - 273 = 927^\\circ\\text{C}$.',
          ],
          answerKm: '$927^\\circ\\text{C}$',
          answerEn: '$927^\\circ\\text{C}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Thermodynamics Twist',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'phys-f-th1b',
        nameKm: 'ម៉ាសមាឌ (ដង់ស៊ីតេ) ថាមពលក្នុងសរុប និងល្បឿនប្រៀបធៀប',
        nameEn: 'Gas Density, Internal Energy $U$ & Speed Scaling',
        expression: '$$\\rho = \\frac{m}{V} = \\frac{PM}{RT}, \\qquad P = \\frac{1}{3}\\rho v_{\\text{rms}}^2, \\qquad U_{\\text{mono}} = \\frac{3}{2}nRT, \\qquad U_{\\text{di}} = \\frac{5}{2}nRT$$',
        explanationKm:
          'នៅសម្ពាធ $P$ និងសីតុណ្ហភាព $T$ ថេរ ល្បឿនប្រសិទ្ធច្រាសនឹង $\\sqrt{M}$ ($\\frac{v_1}{v_2}=\\sqrt{\\frac{M_2}{M_1}}$)។ ម៉ាសម៉ូល $M$ ត្រូវបម្លែងជា $\\text{kg/mol}$ មុនជំនួសចូលរូបមន្ត $v_{\\text{rms}}$ និង $\\rho$។',
        explanationEn:
          'Convert molar mass $M$ to $\\text{kg/mol}$ ($\\times 10^{-3}$). At fixed $T$, lighter molecules move faster: $v_1/v_2 = \\sqrt{M_2/M_1}$.',
        sourcePage: 'BACII Physics Core Supplement',
        directExercise: {
          id: 'phys-f-th1b-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ គណនាម៉ាសមាឌឧស្ម័នអាសូត',
          titleEn: 'Direct Application: Nitrogen Gas Density at STP',
          promptKm: 'គណនាម៉ាសមាឌ $\\rho$ នៃឧស្ម័នអាសូត $\\text{N}_2$ ($M = 28\\;\\text{g/mol}$) នៅ $P = 1.01\\times 10^5\\;\\text{Pa}$ និង $t = 0^\\circ\\text{C}$។',
          promptEn: 'Find the density $\\rho$ of $\\text{N}_2$ ($M = 28\\;\\text{g/mol}$) at $P = 1.01\\times 10^5\\;\\text{Pa}$ and $0^\\circ\\text{C}$.',
          stepsKm: [
            '$T = 273\\;\\text{K},\\; M = 0.028\\;\\text{kg/mol}$។',
            '$\\rho = \\dfrac{PM}{RT} = \\dfrac{1.01\\times 10^5 \\times 0.028}{8.31 \\times 273} \\approx 1.25\\;\\text{kg/m}^3$។',
          ],
          stepsEn: [
            '$\\rho = \\frac{1.01\\times 10^5 \\times 0.028}{8.31 \\times 273} \\approx 1.25\\;\\text{kg/m}^3$.',
          ],
          answerKm: '$\\rho \\approx 1.25\\;\\text{kg/m}^3$',
          answerEn: '$\\rho \\approx 1.25\\;\\text{kg/m}^3$',
          difficulty: 'Easy',
          sourcePage: 'MoEYS Grade 12 Physics',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'phys-f-th1b-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ប្រៀបធៀប $v_{\\text{rms}}$ នៃ $\\text{H}_2$ និង $\\text{O}_2$',
          titleEn: 'Critical Thinking: Comparing $\\text{H}_2$ and $\\text{O}_2$ Speeds at Same $T$',
          promptKm: 'ល្បាយឧស្ម័នមាន $\\text{H}_2$ ($M=2\\;\\text{g/mol}$) និង $\\text{O}_2$ ($M=32\\;\\text{g/mol}$) នៅលំនាំកម្ដៅដូចគ្នា។ គណនាផលធៀប $\\dfrac{v_{\\text{rms}}(\\text{H}_2)}{v_{\\text{rms}}(\\text{O}_2)}$ និងផលធៀបថាមពលស៊ីនេទិចមធ្យម $\\dfrac{E_c(\\text{H}_2)}{E_c(\\text{O}_2)}$។',
          promptEn: 'An equilibrium gas mixture contains $\\text{H}_2$ ($2\\;\\text{g/mol}$) and $\\text{O}_2$ ($32\\;\\text{g/mol}$) at the same temperature. Find $v_{\\text{rms}}(\\text{H}_2)/v_{\\text{rms}}(\\text{O}_2)$ and $E_c(\\text{H}_2)/E_c(\\text{O}_2)$.',
          stepsKm: [
            'សីតុណ្ហភាពដូចគ្នា $\\implies E_c = \\frac{3}{2}k_BT$ ស្មើគ្នា ដូច្នេះផលធៀប $E_c = 1$។',
            '$\\dfrac{v_{\\text{H}_2}}{v_{\\text{O}_2}} = \\sqrt{\\dfrac{M_{\\text{O}_2}}{M_{\\text{H}_2}}} = \\sqrt{\\dfrac{32}{2}} = \\sqrt{16} = 4$។',
          ],
          stepsEn: [
            'Equal temperature means equal average kinetic energy ($E_c$ ratio $= 1$).',
            'Speed ratio $= \\sqrt{32/2} = 4$.',
          ],
          answerKm: 'ល្បឿន $4$ ដង, ថាមពលស៊ីនេទិចស្មើគ្នា ($1:1$)',
          answerEn: 'Speed ratio $= 4$, Kinetic energy ratio $= 1$',
          difficulty: 'Medium',
          sourcePage: 'BACII Concept Check',
          isOriginalFromPdf: false,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'phys-sn-1',
        headingKm: 'ការបម្លែងខ្នាតសំខាន់ៗក្នុងទ្រឹស្តីស៊ីនេទិចឧស្ម័ន',
        headingEn: 'Mandatory SI Unit Conversions for BACII Gas Problems',
        pointsKm: [
          'សម្ពាធ៖ $1\\;\\text{atm} = 1.013\\times 10^5\\;\\text{Pa}$; $1\\;\\text{bar} = 10^5\\;\\text{Pa}$; $1\\;\\text{mmHg} = 133.3\\;\\text{Pa}$។',
          'មាឌ៖ $1\\;\\text{L} = 1\\;\\text{dm}^3 = 10^{-3}\\;\\text{m}^3$; $1\\;\\text{cm}^3 = 10^{-6}\\;\\text{m}^3$។',
          'ម៉ាសម៉ូល $M$ ក្នុងរូបមន្ត $v_{\\text{rms}}$ ដាច់ខាតត្រូវគិតជា $\\text{kg/mol}$ (មិនមែន $\\text{g/mol}$ ទេ)! ឧ. $\\text{O}_2: 32\\;\\text{g/mol} = 32\\times 10^{-3}\\;\\text{kg/mol}$។',
        ],
        pointsEn: [
          'Pressure: $1\\;\\text{atm} = 1.013\\times 10^5\\;\\text{Pa}$; Volume: $1\\;\\text{L} = 10^{-3}\\;\\text{m}^3$.',
          'Always convert $M$ from $\\text{g/mol}$ to $\\text{kg/mol}$ ($\\times 10^{-3}$) inside $v_{\\text{rms}} = \\sqrt{3RT/M}$.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'វិធីចាំរហ័ស៖ $\\sqrt{3RT/M}$ ត្រូវគុណ $M$ នឹង $10^{-3}$ ជានិច្ច បើភ្លេចបម្លែងខ្នាត ល្បឿននឹងខុស $\\sqrt{1000} \\approx 31.6$ ដង។',
    ],
    tipsAndTricksEn: [
      'Unit trap alert: forgetting $10^{-3}\\;\\text{kg/g}$ in $M$ makes $v_{\\text{rms}}$ $31.6\\times$ too small; typical room-temperature gas speeds are $300\\text{–}1900\\;\\text{m/s}$.',
    ],
    examStrategiesKm: [
      'ប្រើសមីការ $P_1 V_1 / T_1 = P_2 V_2 / T_2$ សម្រាប់បរិមាណឧស្ម័នថេរ ($n$ ថេរ) ដើម្បីចំណេញពេលមិនបាច់រក $n$។',
    ],
    examStrategiesEn: [
      'Use combined gas law $\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$ whenever gas moles remain constant.',
    ],
  },
  {
    id: 'phys-first-law',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី១៖ ទែម៉ូឌីណាមិច · មេរៀនទី២',
    chapterEn: 'Unit 1: Thermodynamics · Lesson 2',
    titleKm: 'ច្បាប់ទី១ ទែម៉ូឌីណាមិច',
    titleEn: 'First Law of Thermodynamics',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 18–26',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Physics_8881d968.pdf (ទំព័រ ១៨–២៦)៖ ថាមពលក្នុង $\\Delta U = Q + W$, កម្មន្ត និងកម្តៅក្នុងលំនាំសម្ពាធថេរ មាឌថេរ សីតុណ្ហភាពថេរ និងអាដ្យាបាទិច។',
    overviewEn:
      'Verified from Physics_8881d968.pdf (pp. 18–26): Internal energy $\\Delta U = Q + W$ across isobaric, isochoric, isothermal, and adiabatic processes.',
    sourceAnomalies: [
      'Source PDF p.29 prints "W = -25 kJ" instead of "-2.5 kJ".',
    ],
    formulas: [
      {
        id: 'phys-f-th2',
        nameKm: 'ច្បាប់ទី១ ទែម៉ូឌីណាមិច និងលំនាំទាំង ៤',
        nameEn: 'First Law & Thermodynamic Processes',
        expression: '$$\\Delta U = Q + W, \\qquad W_{\\text{isobaric}} = -P\\Delta V, \\qquad W_{\\text{isothermal}} = -nRT\\ln\\left(\\frac{V_2}{V_1}\\right), \\qquad \\text{Isochoric: } W = 0,\\; Q = \\Delta U$$',
        explanationKm:
          'ចំពោះឧស្ម័នម៉ូណូអាតូម $\\Delta U = \\frac{3}{2}nR\\Delta T$ និងឌីអាតូម $\\Delta U = \\frac{5}{2}nR\\Delta T$។ លំនាំអាដ្យាបាទិច៖ $Q = 0$ និង $PV^\\gamma = \\text{const}$។',
        explanationEn:
          'Internal energy change depends solely on $\\Delta T$ for ideal gases ($\\Delta U = 0$ in isothermal transitions; $Q = 0$ in adiabatic).',
        sourcePage: 'Physics_8881d968.pdf pp. 5–7, 18–24',
        directExercise: {
          id: 'phys-f-th2-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ លំនាំសម្ពាធថេរ (Isobaric)',
          titleEn: 'Direct Application: Isobaric Expansion Work & Energy',
          promptKm: 'ឧស្ម័នមួយរីកមាឌពី $2\\;\\text{L}$ ទៅ $5\\;\\text{L}$ ក្រោមសម្ពាធថេរ $P = 2\\times 10^5\\;\\text{Pa}$ និងស្រូបកម្តៅ $Q = 1000\\;\\text{J}$។ រកកម្មន្ត $W$ និង $\\Delta U$។',
          promptEn: 'A gas expands from $2\\;\\text{L}$ to $5\\;\\text{L}$ at constant $P = 2\\times 10^5\\;\\text{Pa}$ absorbing $Q = 1000\\;\\text{J}$. Find $W_{\\text{on gas}}$ and $\\Delta U$.',
          stepsKm: [
            '$\\Delta V = (5 - 2)\\times 10^{-3} = 3\\times 10^{-3}\\;\\text{m}^3$។',
            'កម្មន្តដែលឧស្ម័នទទួល៖ $W = -P\\Delta V = -(2\\times 10^5)(3\\times 10^{-3}) = -600\\;\\text{J}$។',
            '$\\Delta U = Q + W = 1000 - 600 = 400\\;\\text{J}$។',
          ],
          stepsEn: [
            '$W = -P\\Delta V = -600\\;\\text{J}$.',
            '$\\Delta U = Q + W = 1000 - 600 = 400\\;\\text{J}$.',
          ],
          answerKm: '$W = -600\\;\\text{J},\\; \\Delta U = 400\\;\\text{J}$',
          answerEn: '$W = -600\\;\\text{J},\\; \\Delta U = 400\\;\\text{J}$',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf p. 19',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-th2-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ផលធៀបកម្តៅ $Q_P / Q_V$ នៃឧស្ម័នម៉ូណូអាតូម',
          titleEn: 'Critical Thinking: Heat Ratio $Q_P / Q_V$ for Monoatomic Gas',
          promptKm: 'ឧស្ម័នម៉ូណូអាតូម $n$ ម៉ូលត្រូវបានដុតកម្តៅឱ្យឡើងសីតុណ្ហភាព $\\Delta T$ ដូចគ្នា លើកទី១ នៅមាឌថេរ ($Q_V$) និងលើកទី២ នៅសម្ពាធថេរ ($Q_P$)។ គណនាផលធៀប $\\dfrac{Q_P}{Q_V}$។',
          promptEn: '$n$ moles of a monoatomic gas are heated by the same $\\Delta T$ first at constant volume ($Q_V$) and second at constant pressure ($Q_P$). Find $\\dfrac{Q_P}{Q_V}$.',
          stepsKm: [
            'មាឌថេរ៖ $W = 0 \\implies Q_V = \\Delta U = \\frac{3}{2}nR\\Delta T$។',
            'សម្ពាធថេរ៖ $Q_P = \\Delta U + P\\Delta V = \\frac{3}{2}nR\\Delta T + nR\\Delta T = \\frac{5}{2}nR\\Delta T$។',
            'ផលធៀប $\\gamma = \\dfrac{Q_P}{Q_V} = \\dfrac{5/2}{3/2} = \\dfrac{5}{3}$។',
          ],
          stepsEn: [
            'Isochoric: $Q_V = \\frac{3}{2}nR\\Delta T$. Isobaric: $Q_P = \\Delta U + nR\\Delta T = \\frac{5}{2}nR\\Delta T$.',
            'Ratio $Q_P / Q_V = 5/3$.',
          ],
          answerKm: '$\\dfrac{5}{3}$',
          answerEn: '$\\dfrac{5}{3}$',
          difficulty: 'Hard',
          sourcePage: 'BACII First Law Conceptual',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'phys-f-th2b',
        nameKm: 'លំនាំអាដ្យាបាទិច ទំនាក់ទំនង Mayer និងវដ្តបិទ ($\\Delta U_{\\text{cycle}}=0$)',
        nameEn: 'Adiabatic Law, Mayer Relation & Closed Cycles',
        expression: '$$PV^\\gamma = \\text{const}, \\qquad T V^{\\gamma - 1} = \\text{const}, \\qquad C_P - C_V = R, \\qquad \\Delta U_{\\text{cycle}} = 0 \\implies W_{\\text{by gas}} = \\text{Area}(P\\text{-}V)$$',
        explanationKm:
          'ចំពោះម៉ូណូអាតូម $\\gamma = \\frac{5}{3} \\approx 1.67$, ឌីអាតូម $\\gamma = \\frac{7}{5} = 1.4$។ ក្នុងដ្យាក្រាម $(P, V)$ វដ្តបង្វិលតាមទ្រនិចនាឡិកាផ្តល់កម្មន្ត $W_{\\text{by gas}} > 0$។',
        explanationEn:
          '$\\gamma = 5/3$ (monoatomic), $\\gamma = 1.4$ (diatomic). Clockwise closed loops on a $P\\text{-}V$ diagram perform positive net work.',
        sourcePage: 'BACII Physics Core Supplement',
        directExercise: {
          id: 'phys-f-th2b-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ សីតុណ្ហភាពក្រោយបង្ហាប់អាដ្យាបាទិច',
          titleEn: 'Direct Application: Adiabatic Compression Final Temperature',
          promptKm: 'ឧស្ម័នឌីអាតូម ($\\gamma = 1.4$) នៅ $T_1 = 300\\;\\text{K}$ ត្រូវបានបង្ហាប់អាដ្យាបាទិចពីមាឌ $V_1$ មក $V_2 = \\frac{V_1}{2}$។ គណនា $T_2$ ($2^{0.4} \\approx 1.32$)។',
          promptEn: 'A diatomic gas ($\\gamma=1.4$) at $300\\;\\text{K}$ is compressed adiabatically from $V_1$ to $V_1/2$. Find $T_2$ ($2^{0.4} \\approx 1.32$).',
          stepsKm: [
            '$T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1} \\implies T_2 = 300 \\cdot (2)^{1.4-1} = 300 \\times 1.32 = 396\\;\\text{K}$។',
          ],
          stepsEn: [
            '$T_2 = T_1 (V_1/V_2)^{\\gamma-1} = 300 \\times 2^{0.4} = 396\\;\\text{K}$.',
          ],
          answerKm: '$T_2 = 396\\;\\text{K}\\;(123^\\circ\\text{C})$',
          answerEn: '$396\\;\\text{K}$',
          difficulty: 'Medium',
          sourcePage: 'MoEYS BACII Supplement',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'phys-f-th2b-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ កម្មន្តសរុបក្នុងវដ្តចតុកោណ $(P,V)$',
          titleEn: 'Critical Thinking: Net Work in a Rectangular $P\\text{-}V$ Cycle',
          promptKm: 'ឧស្ម័នដើរតាមវដ្តបិទចតុកោណតាមទ្រនិចនាឡិកាចន្លោះ $P \\in [10^5, 3\\times 10^5]\\;\\text{Pa}$ និង $V \\in [2\\;\\text{L}, 6\\;\\text{L}]$។ រក $\\Delta U_{\\text{cycle}}$, កម្មន្តឧស្ម័នបញ្ចេញ និងកម្តៅសុទ្ធ $Q_{\\text{net}}$។',
          promptEn: 'A gas undergoes a clockwise rectangular $P\\text{-}V$ cycle between $10^5, 3\\times 10^5\\;\\text{Pa}$ and $2\\;\\text{L}, 6\\;\\text{L}$. Find $\\Delta U_{\\text{cycle}}$, net work done by gas, and $Q_{\\text{net}}$.',
          stepsKm: [
            'វដ្តបិទ $\\implies \\Delta U_{\\text{cycle}} = 0$។',
            'ក្រឡាផ្ទៃចតុកោណ៖ $W_{\\text{by gas}} = (3\\times 10^5 - 10^5)(6 - 2)\\times 10^{-3} = 2\\times 10^5 \\times 4\\times 10^{-3} = 800\\;\\text{J}$។',
            '$\\Delta U = Q_{\\text{net}} - W_{\\text{by gas}} = 0 \\implies Q_{\\text{net}} = 800\\;\\text{J}$។',
          ],
          stepsEn: [
            'Closed loop $\\implies \\Delta U = 0$. Work $=$ Area $= 800\\;\\text{J}$, so $Q_{\\text{net}} = 800\\;\\text{J}$.',
          ],
          answerKm: '$\\Delta U=0,\\; W_{\\text{by gas}}=800\\;\\text{J},\\; Q_{\\text{net}}=800\\;\\text{J}$',
          answerEn: '$\\Delta U=0,\\; W=800\\;\\text{J},\\; Q=800\\;\\text{J}$',
          difficulty: 'Hard',
          sourcePage: 'BACII P-V Diagram Standard',
          isOriginalFromPdf: false,
        },
      },
    ],
    tipsAndTricksKm: [
      'ប្រយ័ត្នសញ្ញា $W$៖ ក្នុងសៀវភៅពុម្ព MoEYS $\\Delta U = Q + W$ ដែល $W > 0$ ពេលបង្ហាប់ (ឧស្ម័នទទួលកម្មន្ត) និង $W < 0$ ពេលរីកមាឌ (ឧស្ម័នផ្តល់កម្មន្ត)។',
    ],
    tipsAndTricksEn: [
      'Sign convention: in MoEYS $\\Delta U = Q + W$, $W$ is work done ON the gas ($W = -P\\Delta V < 0$ during expansion).',
    ],
  },
  {
    id: 'phys-heat-engines',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី១៖ ទែម៉ូឌីណាមិច · មេរៀនទី៣',
    chapterEn: 'Unit 1: Thermodynamics · Lesson 3',
    titleKm: 'ម៉ាស៊ីនកម្តៅ និងម៉ាស៊ីន Carnot',
    titleEn: 'Heat Engines & Carnot Cycle',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 27–31',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Physics_8881d968.pdf (ទំព័រ ២៧–៣១)៖ វដ្តម៉ាស៊ីនកម្តៅ ទិន្នផលពិត $e = W/Q_H$, ម៉ាស៊ីន Carnot និងម៉ាស៊ីនត្រជាក់ (Refrigerator COP)។',
    overviewEn:
      'Verified from Physics_8881d968.pdf (pp. 27–31): Cyclic heat engines, work output $W = Q_H - |Q_C|$, maximum Carnot efficiency, and refrigerator COP.',
    formulas: [
      {
        id: 'phys-f-th3',
        nameKm: 'ទិន្នផលម៉ាស៊ីនកម្តៅ ម៉ាស៊ីន Carnot និងម៉ាស៊ីនត្រជាក់ (COP)',
        nameEn: 'Heat Engine, Carnot Efficiency & Refrigerator COP',
        expression: '$$e = \\frac{W}{Q_H} = 1 - \\frac{|Q_C|}{Q_H}, \\qquad e_{\\max}\\;(\\text{Carnot}) = 1 - \\frac{T_C}{T_H}, \\qquad \\text{COP}_{\\text{max}} = \\frac{T_C}{T_H - T_C}$$',
        explanationKm:
          '$T_H$ ជាសីតុណ្ហភាពប្រភពក្តៅ ($\\text{K}$) និង $T_C$ ជាសីតុណ្ហភាពប្រភពត្រជាក់ ($\\text{K}$)។ ទិន្នផលពិតមិនអាចលើស $e_{\\max}$ របស់ Carnot ឡើយ ($e \\le e_{\\max}$), និងអានុភាពម៉ាស៊ីន $P = W / t$។',
        explanationEn:
          'Carnot efficiency depends strictly on Kelvin temperatures and limits any real engine ($e_{\\text{real}} \\le e_{\\text{Carnot}}$).',
        sourcePage: 'Physics_8881d968.pdf pp. 7–8, 28–31',
        directExercise: {
          id: 'phys-f-th3-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ម៉ាស៊ីន Carnot (ទំព័រ ១៣)',
          titleEn: 'Direct Application: Carnot Engine Output (p. 13)',
          promptKm: 'ម៉ាស៊ីន Carnot ដំណើរការចន្លោះ $T_H = 500\\;\\text{K}$ និង $T_C = 300\\;\\text{K}$ ដោយស្រូប $Q_H = 2000\\;\\text{J}$។ រកទិន្នផល $e$ និងកម្មន្ត $W$។',
          promptEn: 'A Carnot engine operates between $500\\;\\text{K}$ and $300\\;\\text{K}$, absorbing $2000\\;\\text{J}$. Find $e$ and work $W$.',
          stepsKm: [
            '$e = 1 - \\frac{300}{500} = 0.40 = 40\\%$។',
            '$W = e\\cdot Q_H = 0.40 \\times 2000 = 800\\;\\text{J}$។',
          ],
          stepsEn: [
            '$e = 1 - 300/500 = 40\\%$.',
            '$W = 0.40 \\times 2000 = 800\\;\\text{J}$.',
          ],
          answerKm: '$e = 40\\%,\\; W = 800\\;\\text{J}$',
          answerEn: '$e = 40\\%,\\; W = 800\\;\\text{J}$',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf pp. 13, 30',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-th3-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ វិធីបង្កើនទិន្នផល Carnot ($\\Delta T_C$ vs $\\Delta T_H$)',
          titleEn: 'Critical Thinking: Lowering $T_C$ vs Raising $T_H$',
          promptKm: 'ម៉ាស៊ីន Carnot មួយមាន $T_H = 600\\;\\text{K}$ និង $T_C = 300\\;\\text{K}$ ($e = 50\\%$)។ ចង់បង្កើនទិន្នផលដល់ $60\\%$៖ តើត្រូវបញ្ចុះ $T_C$ ប៉ុន្មាន Kelvin ឬត្រូវដំឡើង $T_H$ ប៉ុន្មាន Kelvin?',
          promptEn: 'A Carnot engine operates between $600\\;\\text{K}$ and $300\\;\\text{K}$ ($e=50\\%$). To raise efficiency to $60\\%$, compare lowering $T_C$ alone vs raising $T_H$ alone.',
          stepsKm: [
            'ករណីបញ្ចុះ $T_C$ (រក្សា $T_H = 600$)៖ $0.6 = 1 - \\frac{T_C\'}{600} \\implies T_C\' = 240\\;\\text{K}$ (បញ្ចុះតែ $60\\;\\text{K}$)។',
            'ករណីដំឡើង $T_H$ (រក្សា $T_C = 300$)៖ $0.6 = 1 - \\frac{300}{T_H\'} \\implies T_H\' = 750\\;\\text{K}$ (ត្រូវដំឡើងដល់ $150\\;\\text{K}$)។',
            'សន្និដ្ឋាន៖ បញ្ចុះសីតុណ្ហភាពប្រភពត្រជាក់មានប្រសិទ្ធភាពខ្ពស់ជាង។',
          ],
          stepsEn: [
            'Lower $T_C$ with $T_H=600$: $T_C\' = 0.4(600) = 240\\;\\text{K}$ (drop of $60\\;\\text{K}$).',
            'Raise $T_H$ with $T_C=300$: $T_H\' = 300/0.4 = 750\\;\\text{K}$ (rise of $150\\;\\text{K}$).',
          ],
          answerKm: 'បញ្ចុះ $T_C$ ចុះ $60\\;\\text{K}$ ឬ ដំឡើង $T_H$ ឡើង $150\\;\\text{K}$',
          answerEn: 'Lower $T_C$ by $60\\;\\text{K}$ OR raise $T_H$ by $150\\;\\text{K}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Engine Analysis',
          isOriginalFromPdf: false,
        },
      },
    ],
    tipsAndTricksKm: [
      'ចាំជានិច្ច៖ កុំជំនួស $^\\circ\\text{C}$ ចូលរូបមន្ត Carnot ត្រូវបម្លែងជា $\\text{K} = t + 273$ ជាមុន! និង $Q_H = W + |Q_C|$។',
    ],
    tipsAndTricksEn: [
      'Always convert temperatures to Kelvin ($t + 273$) before applying $1 - T_C/T_H$.',
    ],
  },

  // ================= UNIT 2: WAVES (3 SEPARATE LESSONS) =================
  {
    id: 'phys-wave-superposition',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី២៖ រលក · មេរៀនទី១',
    chapterEn: 'Unit 2: Waves · Lesson 1',
    titleKm: 'គោលការណ៍រលកនិងរលកតម្រួត',
    titleEn: 'Wave Principle & Superposition',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 32–35',
    isStem: true,
    overviewKm:
      'មេរៀនទី១ នៃជំពូករលក៖ សមីការរលករត់ $y = A\\sin(\\omega t - kx)$, ជំហានរលក $\\lambda = vT$, គម្លាតផាស $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$, គោលការណ៍តម្រួតរលក $y = y_1 + y_2$ និងអាំភ្លីទុតរលកតម្រួត។',
    overviewEn:
      'Unit 2 Lesson 1: Progressive wave equation $y = A\\sin(\\omega t - kx)$, wavelength $\\lambda = vT$, phase difference $\\Delta\\varphi$, superposition principle $y = y_1 + y_2$, and resultant amplitude.',
    formulas: [
      {
        id: 'phys-f-wvs1',
        nameKm: 'សមីការរលករត់ ជំហានរលក និងគម្លាតផាស',
        nameEn: 'Progressive Wave Equation & Phase Difference',
        expression: '$$\\lambda = v T = \\frac{v}{f}, \\qquad y(x,t) = A\\sin\\left(2\\pi\\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right)\\right), \\qquad \\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$$',
        explanationKm:
          'ចំណុចពីរឃ្លាតគ្នា $d = k\\lambda$ រំញ័រស្របផាស ($\\Delta\\varphi = 2k\\pi$); $d = (k+\\frac{1}{2})\\lambda$ រំញ័រច្រាសផាស ($\\Delta\\varphi = (2k+1)\\pi$)។',
        explanationEn:
          'Points separated by $k\\lambda$ vibrate in phase; points separated by $(k+\\frac{1}{2})\\lambda$ vibrate in anti-phase.',
        sourcePage: 'Physics_8881d968.pdf pp. 32–34',
        directExercise: {
          id: 'phys-f-wvs1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ជំហានរលក និងគម្លាតផាស',
          titleEn: 'Direct Application: Wavelength & Phase Separation',
          promptKm: 'រលកមួយរត់ដោយល្បឿន $v = 40\\;\\text{m/s}$ និងប្រេកង់ $f = 50\\;\\text{Hz}$។ គណនាជំហានរលក $\\lambda$ និងគម្លាតផាសរវាងពីរចំណុចឃ្លាតគ្នា $d = 0.2\\;\\text{m}$។',
          promptEn: 'A wave travels at $v = 40\\;\\text{m/s}$ with frequency $f = 50\\;\\text{Hz}$. Find wavelength $\\lambda$ and phase difference across $d = 0.2\\;\\text{m}$.',
          stepsKm: [
            '$\\lambda = \\dfrac{v}{f} = \\dfrac{40}{50} = 0.8\\;\\text{m}$។',
            '$\\Delta\\varphi = \\dfrac{2\\pi d}{\\lambda} = \\dfrac{2\\pi (0.2)}{0.8} = \\dfrac{\\pi}{2}\\;\\text{rad}$។',
          ],
          stepsEn: [
            '$\\lambda = 40 / 50 = 0.8\\;\\text{m}$; $\\Delta\\varphi = \\frac{2\\pi(0.2)}{0.8} = \\frac{\\pi}{2}\\;\\text{rad}$.',
          ],
          answerKm: '$\\lambda = 0.8\\;\\text{m},\\; \\Delta\\varphi = \\frac{\\pi}{2}\\;\\text{rad}$',
          answerEn: '$\\lambda = 0.8\\;\\text{m},\\; \\Delta\\varphi = \\frac{\\pi}{2}\\;\\text{rad}$',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf p. 33',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-wvs1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ទាញរកទិសដៅ និងល្បឿនពីសមីការរលក',
          titleEn: 'Critical Thinking: Extracting Speed & Direction from Wave Equation',
          promptKm: 'សមីការរលកមួយគឺ $y(x,t) = 0.04\\sin(20\\pi t + 0.5\\pi x)$ ($x, y$ ជា $\\text{m}$, $t$ ជា $\\text{s}$)។ កំណត់ទិសដៅដំណាលរលក ជំហានរលក $\\lambda$ និងល្បឿនដំណាល $v$។',
          promptEn: 'A wave satisfies $y(x,t) = 0.04\\sin(20\\pi t + 0.5\\pi x)$ (SI units). Determine wave propagation direction, wavelength $\\lambda$, and speed $v$.',
          stepsKm: [
            'សញ្ញាបូករវាង $t$ និង $x$ បង្ហាញថារលករត់តាមទិសអវិជ្ជមាននៃអ័ក្ស $Ox$ (ទៅឆ្វេង)។',
            '$\\omega = 20\\pi \\implies f = \\frac{\\omega}{2\\pi} = 10\\;\\text{Hz}$; $k = 0.5\\pi = \\frac{2\\pi}{\\lambda} \\implies \\lambda = 4\\;\\text{m}$។',
            '$v = \\lambda f = \\frac{\\omega}{k} = \\frac{20\\pi}{0.5\\pi} = 40\\;\\text{m/s}$។',
          ],
          stepsEn: [
            'Plus sign between $\\omega t$ and $kx$ means wave travels in $-x$ direction.',
            '$\\lambda = 2\\pi / (0.5\\pi) = 4\\;\\text{m}$, $v = \\omega/k = 40\\;\\text{m/s}$.',
          ],
          answerKm: 'រត់តាម $-Ox$, $\\lambda = 4\\;\\text{m},\\; v = 40\\;\\text{m/s}$',
          answerEn: '$-x$ direction, $\\lambda = 4\\;\\text{m},\\; v = 40\\;\\text{m/s}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Wave Equation Drill',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'phys-f-wvs2',
        nameKm: 'គោលការណ៍រលកតម្រួត និងអាំភ្លីទុតរលកផ្គុំ',
        nameEn: 'Superposition Principle & Resultant Amplitude',
        expression: '$$y = y_1 + y_2, \\qquad A = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \\cos\\Delta\\varphi}, \\qquad \\tan\\varphi = \\frac{A_1\\sin\\varphi_1 + A_2\\sin\\varphi_2}{A_1\\cos\\varphi_1 + A_2\\cos\\varphi_2}$$',
        explanationKm:
          'ករណីពិសេស៖ ស្របផាស ($\\Delta\\varphi=0$): $A_{\\max} = A_1 + A_2$; ច្រាសផាស ($\\Delta\\varphi=\\pi$): $A_{\\min} = |A_1 - A_2|$; កែងផាស ($\\Delta\\varphi=\\frac{\\pi}{2}$): $A = \\sqrt{A_1^2 + A_2^2}$។',
        explanationEn:
          'Special cases: in-phase gives $A_1+A_2$; opposite phase gives $|A_1-A_2|$; quadrature gives $\\sqrt{A_1^2+A_2^2}$.',
        sourcePage: 'Physics_8881d968.pdf pp. 34–35',
        directExercise: {
          id: 'phys-f-wvs2-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ អាំភ្លីទុតតម្រួតពីររលក',
          titleEn: 'Direct Application: Resultant Amplitude at Phase $\\pi/3$',
          promptKm: 'រលកពីរមានប្រេកង់ដូចគ្នា អាំភ្លីទុត $A_1 = 3\\;\\text{cm}$, $A_2 = 5\\;\\text{cm}$ និងគម្លាតផាស $\\Delta\\varphi = \\frac{\\pi}{3}$។ គណនាអាំភ្លីទុតរួម $A$។',
          promptEn: 'Two waves have $A_1 = 3\\;\\text{cm}$, $A_2 = 5\\;\\text{cm}$, and phase difference $\\Delta\\varphi = \\frac{\\pi}{3}$. Compute resultant $A$.',
          stepsKm: [
            '$A = \\sqrt{3^2 + 5^2 + 2(3)(5)\\cos\\frac{\\pi}{3}} = \\sqrt{9 + 25 + 30(0.5)} = \\sqrt{49} = 7\\;\\text{cm}$។',
          ],
          stepsEn: [
            '$A = \\sqrt{9 + 25 + 2(3)(5)(0.5)} = \\sqrt{49} = 7\\;\\text{cm}$.',
          ],
          answerKm: '$7\\;\\text{cm}$',
          answerEn: '$7\\;\\text{cm}$',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf p. 35',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-wvs2-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រកគម្លាតផាសពេល $A = A_1 = A_2$',
          titleEn: 'Critical Thinking: Phase Difference for Unchanged Amplitude',
          promptKm: 'រលកពីរមានអាំភ្លីទុតស្មើគ្នា $A_1 = A_2 = A_0$។ រកគម្លាតផាស $\\Delta\\varphi \\in [0, \\pi]$ ដើម្បីឱ្យរលកតម្រួតមានអាំភ្លីទុតស្មើ $A_0$ ដដែល។',
          promptEn: 'Two identical-amplitude waves ($A_1 = A_2 = A_0$) superpose to yield resultant amplitude $A = A_0$. Find $\\Delta\\varphi \\in [0, \\pi]$.',
          stepsKm: [
            '$A_0^2 = A_0^2 + A_0^2 + 2A_0^2\\cos\\Delta\\varphi \\implies 1 = 2 + 2\\cos\\Delta\\varphi$។',
            '$\\cos\\Delta\\varphi = -\\frac{1}{2} \\implies \\Delta\\varphi = \\frac{2\\pi}{3}$។',
          ],
          stepsEn: [
            '$A_0^2 = 2A_0^2(1 + \\cos\\Delta\\varphi) \\implies \\cos\\Delta\\varphi = -\\frac{1}{2} \\implies \\Delta\\varphi = \\frac{2\\pi}{3}$.',
          ],
          answerKm: '$\\Delta\\varphi = \\dfrac{2\\pi}{3}$',
          answerEn: '$\\Delta\\varphi = \\dfrac{2\\pi}{3}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Wave Conceptual',
          isOriginalFromPdf: false,
        },
      },
    ],
    tipsAndTricksKm: [
      'ប្រើតំបន់កំណត់ $|A_1 - A_2| \\le A \\le A_1 + A_2$ ដើម្បីផ្ទៀងផ្ទាត់ចម្លើយអាំភ្លីទុតផ្គុំក្នុងប្រឡង។',
    ],
    tipsAndTricksEn: [
      'Quick sanity check: resultant amplitude always satisfies $|A_1 - A_2| \\le A \\le A_1 + A_2$.',
    ],
  },
  {
    id: 'phys-wave-interference',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី២៖ រលក · មេរៀនទី២',
    chapterEn: 'Unit 2: Waves · Lesson 2',
    titleKm: 'អាំងទែផេរ៉ង់',
    titleEn: 'Wave Interference',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 35–37',
    isStem: true,
    overviewKm:
      'មេរៀនទី២ នៃជំពូករលក៖ ប្រភពកូអេរ៉ង់ អាំងទែផេរ៉ង់មេកានិច (លើផ្ទៃទឹក $S_1, S_2$) លក្ខខណ្ឌប្រវែងផ្លូវស្ថាបនា-បំផ្លាញ ចំនួនខ្សែអតិបរមា-អប្បបរមា និងអាំងទែផេរ៉ង់ពន្លឺ Young។',
    overviewEn:
      'Unit 2 Lesson 2: Coherent sources, mechanical wave interference ($S_1, S_2$), constructive vs destructive path difference, fringe counting, and Young’s optical double-slit spacing.',
    formulas: [
      {
        id: 'phys-f-wv1',
        nameKm: 'លក្ខខណ្ឌអាំងទែផេរ៉ង់ស្ថាបនា បំផ្លាញ និងចំនួនខ្សែលើ $S_1 S_2$',
        nameEn: 'Interference Path Difference & Fringe Count Between Sources',
        expression: '$$d_2 - d_1 = k\\lambda \\;(\\text{Max}), \\qquad d_2 - d_1 = \\left(k+\\frac{1}{2}\\right)\\lambda \\;(\\text{Min}), \\qquad -\\frac{S_1 S_2}{\\lambda} < k < \\frac{S_1 S_2}{\\lambda}$$',
        explanationKm:
          'ចំពោះប្រភពកូអេរ៉ង់ស្របផាស $S_1, S_2$: អតិបរមា (អ៊ីពែបូលអតិបរមា) មាន $k$ ជាចំនួនគត់; ដើម្បីរាប់ចំនួនខ្សែអតិបរមាលើអង្កត់ $S_1 S_2$ យកចំនួនគត់ $k$ ដែល $-\\frac{S_1S_2}{\\lambda} < k < \\frac{S_1S_2}{\\lambda}$។',
        explanationEn:
          'For two identical in-phase sources, constructive maxima satisfy $d_2-d_1 = k\\lambda$; count integers $k$ strictly between $\\pm S_1S_2/\\lambda$ to get maxima lines.',
        sourcePage: 'Physics_8881d968.pdf pp. 35–37',
        directExercise: {
          id: 'phys-f-wv1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ប្រភពរលក $S_1, S_2$ លើផ្ទៃទឹក',
          titleEn: 'Direct Application: Maxima & Minima at Point $M$',
          promptKm: 'ប្រភពកូអេរ៉ង់ស្របផាសពីរ $S_1, S_2$ បង្កើតរលក $\\lambda = 4\\;\\text{cm}$។ ចំណុច $M$ ស្ថិតនៅចម្ងាយ $d_1 = 18\\;\\text{cm}$ និង $d_2 = 26\\;\\text{cm}$។ តើ $M$ ជាចំណុចអតិបរមា ឬអប្បបរមា? លំដាប់ទីប៉ុន្មាន?',
          promptEn: 'Two in-phase sources emit $\\lambda = 4\\;\\text{cm}$. Point $M$ is at $d_1 = 18\\;\\text{cm}$, $d_2 = 26\\;\\text{cm}$. Is $M$ constructive or destructive, and of what order?',
          stepsKm: [
            '$\\delta = d_2 - d_1 = 26 - 18 = 8\\;\\text{cm}$។',
            '$\\dfrac{\\delta}{\\lambda} = \\dfrac{8}{4} = 2$ (ចំនួនគត់ $k = 2$) ដូច្នេះ $M$ ជាចំណុចអតិបរមាលំដាប់ទី $2$។',
          ],
          stepsEn: [
            '$\\delta = 26 - 18 = 8\\;\\text{cm} = 2\\lambda \\implies$ constructive maximum of order $k = 2$.',
          ],
          answerKm: 'អតិបរមាលំដាប់ $k = 2$',
          answerEn: 'Constructive maximum ($k = 2$)',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf p. 36',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-wv1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រាប់ចំនួនខ្សែអតិបរមា និងអប្បបរមារវាង $S_1 S_2$',
          titleEn: 'Critical Thinking: Counting Interference Lines Between $S_1, S_2$',
          promptKm: 'ប្រភពកូអេរ៉ង់ស្របផាស $S_1, S_2$ ឃ្លាតគ្នា $S_1S_2 = 11\\;\\text{cm}$ ញ័រនៅប្រេកង់ $f = 20\\;\\text{Hz}$, ល្បឿនរលក $v = 60\\;\\text{cm/s}$។ រកចំនួនខ្សែអតិបរមា និងខ្សែអប្បបរមាសរុបរវាង $S_1$ និង $S_2$។',
          promptEn: 'Two in-phase sources $11\\;\\text{cm}$ apart emit at $f = 20\\;\\text{Hz}, v = 60\\;\\text{cm/s}$. Count total constructive and destructive curves between $S_1$ and $S_2$.',
          stepsKm: [
            '$\\lambda = \\dfrac{v}{f} = \\dfrac{60}{20} = 3\\;\\text{cm}$។',
            'ខ្សែអតិបរមា៖ $-\\frac{11}{3} < k < \\frac{11}{3} \\implies -3.67 < k < 3.67 \\implies k \\in \\{-3, -2, -1, 0, 1, 2, 3\\}$ មាន $7$ ខ្សែ។',
            'ខ្សែអប្បបរមា៖ $-3.67 < k + 0.5 < 3.67 \\implies -4.17 < k < 3.17 \\implies k \\in \\{-4,-3,-2,-1,0,1,2,3\\}$ មាន $8$ ខ្សែ។',
          ],
          stepsEn: [
            '$\\lambda = 60/20 = 3\\;\\text{cm}$, $S_1S_2/\\lambda \\approx 3.67$.',
            'Maxima: $k \\in [-3, 3] \\implies 7$ lines. Minima: $k \\in [-4, 3] \\implies 8$ lines.',
          ],
          answerKm: '$7$ ខ្សែអតិបរមា និង $8$ ខ្សែអប្បបរមា',
          answerEn: '$7$ maxima, $8$ minima',
          difficulty: 'Hard',
          sourcePage: 'BACII Ripple Tank Standard',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'phys-f-wv1-young',
        nameKm: 'អាំងទែផេរ៉ង់ពន្លឺ (ពិសោធន៍ Young Double-Slit)',
        nameEn: 'Young’s Double-Slit Optical Interference',
        expression: '$$i = \\frac{\\lambda D}{a}, \\qquad x_{\\text{bright}} = k i, \\qquad x_{\\text{dark}} = \\left(k + \\frac{1}{2}\\right) i$$',
        explanationKm:
          '$i$ ជាគម្លាតចន្លោះកាំ (Fringe spacing), $a$ ជាចម្ងាយរវាងប្រហោង $S_1 S_2$, $D$ ជាចម្ងាយពីប្រហោងទៅអេក្រង់, $\\lambda$ ជាជំហានរលកពន្លឺ។',
        explanationEn:
          '$i = \\lambda D / a$ is the distance between adjacent bright fringes ($a$ slit separation, $D$ slit-to-screen distance).',
        sourcePage: 'BACII Physics Core Supplement',
        directExercise: {
          id: 'phys-f-young-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ គណនាចន្លោះកាំ $i$ និងទីតាំងកាំភ្លឺទី ៣',
          titleEn: 'Direct Application: Young’s Fringe Spacing $i$',
          promptKm: 'ក្នុងពិសោធន៍ Young គេមាន $a = 1.2\\;\\text{mm},\\; D = 2.0\\;\\text{m},\\; \\lambda = 0.6\\;\\mu\\text{m}$។ រកចន្លោះកាំ $i$ និងទីតាំងកាំភ្លឺទី $3$។',
          promptEn: 'In a Young double-slit setup, $a = 1.2\\;\\text{mm}, D = 2.0\\;\\text{m}, \\lambda = 0.6\\;\\mu\\text{m}$. Find fringe spacing $i$ and 3rd bright fringe position.',
          stepsKm: [
            '$i = \\dfrac{\\lambda D}{a} = \\dfrac{0.6\\times 10^{-6} \\times 2.0}{1.2\\times 10^{-3}} = 1.0\\times 10^{-3}\\;\\text{m} = 1.0\\;\\text{mm}$។',
            'ទីតាំងកាំភ្លឺទី $3$: $x_3 = 3 i = 3.0\\;\\text{mm}$។',
          ],
          stepsEn: [
            '$i = (0.6\\times 10^{-6})(2)/(1.2\\times 10^{-3}) = 1.0\\;\\text{mm}$; $x_3 = 3i = 3.0\\;\\text{mm}$.',
          ],
          answerKm: '$i = 1.0\\;\\text{mm},\\; x_3 = 3.0\\;\\text{mm}$',
          answerEn: '$i = 1.0\\;\\text{mm},\\; x_3 = 3.0\\;\\text{mm}$',
          difficulty: 'Easy',
          sourcePage: 'MoEYS BACII Supplement',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'phys-f-young-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រកជំហានរលក $\\lambda$ ពីប្រវែង $L$ មានកាំភ្លឺ $N$',
          titleEn: 'Critical Thinking: Extracting $\\lambda$ from $N$ Bright Fringes',
          promptKm: 'លើអេក្រង់មានចម្ងាយរវាងកាំភ្លឺ $6$ ជាប់គ្នាស្មើ $7.5\\;\\text{mm}$ ដោយ $a = 0.8\\;\\text{mm},\\; D = 2.0\\;\\text{m}$។ គណនាជំហានរលកពន្លឺ $\\lambda$ ជា $\\mu\\text{m}$។',
          promptEn: 'On the screen, $6$ consecutive bright fringes span $7.5\\;\\text{mm}$ with $a = 0.8\\;\\text{mm}$ and $D = 2.0\\;\\text{m}$. Calculate $\\lambda$ in $\\mu\\text{m}$.',
          stepsKm: [
            'កាំភ្លឺ $6$ ជាប់គ្នាមានចន្លោះកាំ $6 - 1 = 5$ ចន្លោះ $\\implies 5i = 7.5\\;\\text{mm} \\implies i = 1.5\\;\\text{mm}$។',
            '$\\lambda = \\dfrac{a i}{D} = \\dfrac{(0.8\\times 10^{-3})(1.5\\times 10^{-3})}{2.0} = 0.60\\times 10^{-6}\\;\\text{m} = 0.60\\;\\mu\\text{m}$។',
          ],
          stepsEn: [
            '$6$ fringes give $5$ spacings: $i = 7.5/5 = 1.5\\;\\text{mm}$.',
            '$\\lambda = a i / D = 0.60\\;\\mu\\text{m}$.',
          ],
          answerKm: '$\\lambda = 0.60\\;\\mu\\text{m}$',
          answerEn: '$\\lambda = 0.60\\;\\mu\\text{m}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Optical Interference',
          isOriginalFromPdf: false,
        },
      },
    ],
    tipsAndTricksKm: [
      'ប្រភព $S_1, S_2$ ច្រាសផាស៖ លក្ខខណ្ឌត្រឡប់គ្នា អតិបរមា $= (k+\\frac{1}{2})\\lambda$ និងអប្បបរមា $= k\\lambda$! ប្រយ័ត្នអានប្រធានឱ្យច្បាស់ថា "ស្របផាស" ឬ "ច្រាសផាស"។',
    ],
    tipsAndTricksEn: [
      'Check if $S_1, S_2$ are in-phase or opposite-phase! Opposite-phase sources swap the maxima and minima path-difference rules.',
    ],
  },
  {
    id: 'phys-standing-waves',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី២៖ រលក · មេរៀនទី៣',
    chapterEn: 'Unit 2: Waves · Lesson 3',
    titleKm: 'រលកជញ្ជ្រំ (Standing Waves)',
    titleEn: 'Standing Waves & Harmonics',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 38–47',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Physics_8881d968.pdf (ទំព័រ ៣៨–៤៧)៖ សមីការរលកជញ្ជ្រំ ចំណុចថ្នាំង-ពោះ (Nodes/Antinodes) ប្រេកង់អាម៉ូនិចលើខ្សែតឹង និងបំពង់សូរ (បើកសងខាង និងបិទម្ខាង)។',
    overviewEn:
      'Verified from Physics_8881d968.pdf (pp. 38–47): Standing wave equation, nodes/antinodes spacing ($\\lambda/2$), string harmonics, and open/closed acoustic air columns.',
    formulas: [
      {
        id: 'phys-f-wv2',
        nameKm: 'ប្រេកង់អាម៉ូនិចលើខ្សែតឹង និងសមីការរលកជញ្ជ្រំ',
        nameEn: 'Harmonic Frequencies & Standing Wave Equation',
        expression: '$$y = 2A\\sin(kx)\\cos(\\omega t), \\qquad L = n\\frac{\\lambda}{2}, \\qquad f_n = \\frac{n v}{2L} = \\frac{n}{2L}\\sqrt{\\frac{T_{\\text{tension}}}{\\mu}} \\quad (n = 1, 2, 3, \\dots)$$',
        explanationKm:
          '$n$ ជាចំនួនពោះ (Antinodes), $n+1$ ជាចំនួនថ្នាំង (Nodes) ចំពោះខ្សែចងចុងទាំងពីរ; $\\mu = \\frac{m}{L}$ ជាម៉ាសក្នុងមួយឯកតាប្រវែង។ ចម្ងាយរវាងថ្នាំងពីរជាប់គ្នា $= \\frac{\\lambda}{2}$។',
        explanationEn:
          '$n = 1$ gives fundamental frequency; adjacent nodes or antinodes are separated by $\\lambda/2$.',
        sourcePage: 'Physics_8881d968.pdf pp. 38–45',
        directExercise: {
          id: 'phys-f-wv2-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ រលកជញ្ជ្រំលើខ្សែ (ទំព័រ ៤១)',
          titleEn: 'Direct Application: Standing Wave on String (p. 41)',
          promptKm: 'ខ្សែប្រវែង $L = 1.2\\;\\text{m}$ ញ័របង្កើតបានពោះ $3$ នៅប្រេកង់ $f = 150\\;\\text{Hz}$។ គណនា $\\lambda$ និងល្បឿនរលក $v$។',
          promptEn: 'A $1.2\\;\\text{m}$ string vibrates with $3$ antinodes at $f = 150\\;\\text{Hz}$. Find $\\lambda$ and speed $v$.',
          stepsKm: [
            '$n = 3 \\implies L = 3\\frac{\\lambda}{2} \\implies \\lambda = \\frac{2(1.2)}{3} = 0.8\\;\\text{m}$។',
            '$v = \\lambda f = 0.8 \\times 150 = 120\\;\\text{m/s}$។',
          ],
          stepsEn: [
            '$\\lambda = 2L/3 = 0.8\\;\\text{m}$; $v = \\lambda f = 120\\;\\text{m/s}$.',
          ],
          answerKm: '$\\lambda = 0.8\\;\\text{m},\\; v = 120\\;\\text{m/s}$',
          answerEn: '$\\lambda = 0.8\\;\\text{m},\\; v = 120\\;\\text{m/s}$',
          difficulty: 'Medium',
          sourcePage: 'Physics_8881d968.pdf pp. 41, 44',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-wv2-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ អាម៉ូនិចជាប់គ្នា',
          titleEn: 'Critical Thinking: Adjacent Harmonic Frequencies',
          promptKm: 'ខ្សែតឹងមួយបង្កើតរលកជញ្ជ្រំនៅប្រេកង់ជាប់គ្នាពីរគឺ $210\\;\\text{Hz}$ និង $280\\;\\text{Hz}$។ គណនាប្រេកង់មូលដ្ឋាន $f_1$ និងចំនួនពោះត្រង់ $280\\;\\text{Hz}$។',
          promptEn: 'Two consecutive standing-wave resonant frequencies on a string are $210\\;\\text{Hz}$ and $280\\;\\text{Hz}$. Find the fundamental frequency $f_1$ and mode $n$ at $280\\;\\text{Hz}$.',
          stepsKm: [
            'អាម៉ូនិចជាប់គ្នា $f_n = n f_1$ និង $f_{n+1} = (n+1)f_1 \\implies f_1 = f_{n+1} - f_n = 280 - 210 = 70\\;\\text{Hz}$។',
            'ត្រង់ $280\\;\\text{Hz}$៖ $n = \\frac{280}{70} = 4$ (មាន $4$ ពោះ និង $5$ ថ្នាំង)។',
          ],
          stepsEn: [
            'Consecutive harmonics differ by $f_1$: $f_1 = 280 - 210 = 70\\;\\text{Hz}$.',
            'At $280\\;\\text{Hz}$: $n = 280/70 = 4$ antinodes.',
          ],
          answerKm: '$f_1 = 70\\;\\text{Hz},\\; n = 4$',
          answerEn: '$f_1 = 70\\;\\text{Hz},\\; n = 4$',
          difficulty: 'Hard',
          sourcePage: 'BACII Harmonics Logic',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'phys-f-wv2-pipes',
        nameKm: 'បំពង់សូរ (បំពង់បើកសងខាង vs បិទម្ខាង)',
        nameEn: 'Acoustic Resonance in Open & Closed Organ Pipes',
        expression: '$$f_n(\\text{Open-Open}) = n\\frac{v}{2L}\\;(n=1,2,3,\\dots), \\qquad f_k(\\text{Closed One End}) = (2k-1)\\frac{v}{4L}\\;(k=1,2,3,\\dots)$$',
        explanationKm:
          'បំពង់បើកសងខាងមានគ្រប់អាម៉ូនិច ($f_1, 2f_1, 3f_1$); បំពង់បិទម្ខាងមានតែអាម៉ូនិចសេស ($f_1, 3f_1, 5f_1$ ព្រោះចុងបិទជាថ្នាំង និងចុងបើកជាពោះ)។',
        explanationEn:
          'Open-open pipes sustain all integer harmonics $n f_1$; closed-one-end pipes sustain only odd harmonics $(2k-1)f_1$.',
        sourcePage: 'Physics_8881d968.pdf pp. 45–47',
        directExercise: {
          id: 'phys-f-pipes-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ប្រេកង់មូលដ្ឋានបំពង់បិទម្ខាង',
          titleEn: 'Direct Application: Closed-End Organ Pipe Fundamental',
          promptKm: 'បំពង់សូរបិទម្ខាងប្រវែង $L = 0.50\\;\\text{m}$ បន្លឺសូរមូលដ្ឋានក្នុងខ្យល់ ($v = 340\\;\\text{m/s}$)។ រកប្រេកង់ $f_1$ និងប្រេកង់អាម៉ូនិចបន្ទាប់ $f_3$។',
          promptEn: 'A $0.50\\;\\text{m}$ pipe closed at one end resonates in air ($v=340\\;\\text{m/s}$). Find fundamental $f_1$ and next resonant harmonic.',
          stepsKm: [
            '$f_1 = \\dfrac{v}{4L} = \\dfrac{340}{4(0.50)} = 170\\;\\text{Hz}$។',
            'អាម៉ូនិចបន្ទាប់គឺអាម៉ូនិចទី $3$: $f_3 = 3 f_1 = 510\\;\\text{Hz}$។',
          ],
          stepsEn: [
            '$f_1 = 340 / (4\\times 0.5) = 170\\;\\text{Hz}$; next harmonic is $3f_1 = 510\\;\\text{Hz}$.',
          ],
          answerKm: '$f_1 = 170\\;\\text{Hz},\\; f_3 = 510\\;\\text{Hz}$',
          answerEn: '$f_1 = 170\\;\\text{Hz},\\; f_3 = 510\\;\\text{Hz}$',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf p. 46',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-pipes-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ កំណត់ប្រភេទបំពង់ពីប្រេកង់រ៉េសូណង់ជាប់គ្នា',
          titleEn: 'Critical Thinking: Identifying Open vs Closed Pipe from Frequencies',
          promptKm: 'បំពង់សូរមួយមានប្រេកង់រ៉េសូណង់ជាប់គ្នាពីរគឺ $300\\;\\text{Hz}$ និង $420\\;\\text{Hz}$ (ប្រេកង់ទាបបំផុត $f_1 = 60\\;\\text{Hz}$ ឬមិនមែន)។ ចូរកំណត់ប្រភេទបំពង់ (បើក ឬបិទម្ខាង) និងគណនាប្រវែងបំពង់ ($v=336\\;\\text{m/s}$)។',
          promptEn: 'An air column exhibits two consecutive resonant frequencies at $300\\;\\text{Hz}$ and $420\\;\\text{Hz}$. Determine whether it is open or closed at one end, and find its length ($v = 336\\;\\text{m/s}$).',
          stepsKm: [
            'ផលដកប្រេកង់ជាប់គ្នា $\\Delta f = 420 - 300 = 120\\;\\text{Hz}$។',
            'សាកល្បងបំពង់បើក ($\\Delta f = f_1 = 120\\;\\text{Hz}$): $\\frac{300}{120} = 2.5$ (មិនគត់!)។',
            'សាកល្បងបំពង់បិទម្ខាង ($\\Delta f = 2f_1 = 120\\;\\text{Hz} \\implies f_1 = 60\\;\\text{Hz}$): $\\frac{300}{60} = 5$ និង $\\frac{420}{60} = 7$ (គត់សេស!)។ ដូច្នេះជាបំពង់បិទម្ខាង។',
            '$L = \\frac{v}{4f_1} = \\frac{336}{4\\times 60} = 1.4\\;\\text{m}$។',
          ],
          stepsEn: [
            '$\\Delta f = 120\\;\\text{Hz}$. $300/120 = 2.5$ fails open pipe, while $f_1 = \\Delta f/2 = 60\\;\\text{Hz}$ gives odd harmonics $5$ and $7$ (closed pipe).',
            '$L = 336/(4\\times 60) = 1.4\\;\\text{m}$.',
          ],
          answerKm: 'បំពង់បិទម្ខាង, $L = 1.4\\;\\text{m}$',
          answerEn: 'Closed at one end, $L = 1.4\\;\\text{m}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Organ Pipe Trick',
          isOriginalFromPdf: false,
        },
      },
    ],
    tipsAndTricksKm: [
      'ប្រើវិធីសាកល្បងរហ័ស៖ បើ $\\frac{f_{\\text{next}}}{f_{\\text{curr}}}$ ចេញលេខសេសជាប់គ្នា ($1:3:5:7$) ជាបំពង់បិទម្ខាង; បើចេញ $1:2:3:4$ ជាបំពង់បើកសងខាង ឬខ្សែតឹង។',
    ],
    tipsAndTricksEn: [
      'Shortcut: if $f_{n+1} - f_n$ divides $f_n$ cleanly, it is an open pipe or string; if half of $\\Delta f$ divides $f_n$ as an odd integer, it is closed at one end.',
    ],
  },

  // ================= UNIT 3: ELECTRICITY & MAGNETISM (4 SEPARATE LESSONS) =================
  {
    id: 'phys-magnetic-field',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី៣៖ អគ្គិសនី និងម៉ាញេទិច · មេរៀនទី១',
    chapterEn: 'Unit 3: Electricity & Magnetism · Lesson 1',
    titleKm: 'ដែនម៉ាញេទិច និងកម្លាំង Laplace / Lorentz',
    titleEn: 'Magnetic Fields, Laplace & Lorentz Forces',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 48–60',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Physics_8881d968.pdf (ទំព័រ ៤៨–៦០)៖ ដែនម៉ាញេទិចនៃចរន្តត្រង់ រង្វង់ សូលេណូអ៊ីត កម្លាំងអេឡិចត្រូម៉ាញេទិច Laplace កម្លាំង Lorentz និងកម្លាំងអន្តរកម្មខ្សែស្រប។',
    overviewEn:
      'Verified from Physics_8881d968.pdf (pp. 48–60): Wire, circular loop & solenoid magnetic fields, Laplace force, Lorentz circular orbits, and parallel wire force.',
    formulas: [
      {
        id: 'phys-f-mag1',
        nameKm: 'កម្លាំង Laplace, Lorentz និងដែនសូលេណូអ៊ីត',
        nameEn: 'Laplace, Lorentz Forces & Solenoid Field',
        expression: '$$F_{\\text{Laplace}} = BIl\\sin\\theta, \\qquad F_{\\text{Lorentz}} = |q|vB\\sin\\theta, \\qquad B_{\\text{sol}} = \\mu_0\\frac{N}{l}I, \\qquad R = \\frac{mv}{|q|B}$$',
        explanationKm:
          '$\\mu_0 = 4\\pi\\times 10^{-7}\\;\\text{T}\\cdot\\text{m/A}$។ បន្ទុកផ្លាស់ទីកែងដែន $B$ មានគន្លងរង្វង់កាំ $R = \\frac{mv}{|q|B}$ និងខួបរង្វង់ $T = \\frac{2\\pi m}{|q|B}$ (មិនអាស្រ័យល្បឿន $v$ ឡើយ)។',
        explanationEn:
          'Particles entering perpendicular $B$ move in circular orbits of radius $R = mv/(|q|B)$ and cyclotron period $T = 2\\pi m/(|q|B)$.',
        sourcePage: 'Physics_8881d968.pdf pp. 50–59',
        directExercise: {
          id: 'phys-f-mag1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ដែនម៉ាញេទិចសូលេណូអ៊ីត',
          titleEn: 'Direct Application: Solenoid Field Strength',
          promptKm: 'សូលេណូអ៊ីតប្រវែង $l = 0.5\\;\\text{m}$ មាន $N = 1000$ ស្ពៀ ឆ្លងកាត់ដោយចរន្ត $I = 2\\;\\text{A}$។ គណនាដែនម៉ាញេទិច $B$។',
          promptEn: 'A $0.5\\;\\text{m}$ solenoid with $1000$ turns carries $I = 2\\;\\text{A}$. Find $B$.',
          stepsKm: [
            '$B = 4\\pi\\times 10^{-7} \\cdot \\dfrac{1000}{0.5} \\cdot 2 = 16\\pi\\times 10^{-4} \\approx 5.03\\times 10^{-3}\\;\\text{T}$។',
          ],
          stepsEn: [
            '$B = (4\\pi\\times 10^{-7})(1000/0.5)(2) \\approx 5.03\\;\\text{mT}$.',
          ],
          answerKm: '$5.03\\times 10^{-3}\\;\\text{T}$',
          answerEn: '$5.03\\;\\text{mT}$',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf p. 54',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-mag1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ប្រៀបធៀបកាំគន្លងប្រូតុង និងភាគល្អិត $\\alpha$',
          titleEn: 'Critical Thinking: Proton vs Alpha Particle Orbit Radius',
          promptKm: 'ប្រូតុង ($m_p, +e$) និងភាគល្អិតអាល់ហ្វា $\\alpha$ ($4m_p, +2e$) ចូលកែងដែនម៉ាញេទិច $B$ ដូចគ្នា ដោយថាមពលស៊ីនេទិច $E_c$ ស្មើគ្នា។ រកផលធៀបកាំគន្លង $\\dfrac{R_\\alpha}{R_p}$។',
          promptEn: 'A proton ($m_p, +e$) and alpha particle ($4m_p, +2e$) enter perpendicular uniform $B$ with equal kinetic energy $E_c$. Find $\\dfrac{R_\\alpha}{R_p}$.',
          stepsKm: [
            'ដោយ $mv = \\sqrt{2m E_c} \\implies R = \\dfrac{\\sqrt{2m E_c}}{|q|B}$។',
            '$\\dfrac{R_\\alpha}{R_p} = \\sqrt{\\dfrac{m_\\alpha}{m_p}} \\cdot \\dfrac{q_p}{q_\\alpha} = \\sqrt{4} \\cdot \\dfrac{1}{2} = 2 \\times \\frac{1}{2} = 1$។',
          ],
          stepsEn: [
            'Using $p = \\sqrt{2mE_c}$, $R \\propto \\frac{\\sqrt{m}}{|q|}$.',
            '$R_\\alpha / R_p = \\sqrt{4} \\cdot (1/2) = 1$ (identical radii!).',
          ],
          answerKm: '$\\dfrac{R_\\alpha}{R_p} = 1$',
          answerEn: '$1$',
          difficulty: 'Hard',
          sourcePage: 'BACII Lorentz Challenge',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'phys-f-mag2',
        nameKm: 'ដែនម៉ាញេទិចនៃចរន្តត្រង់ រង្វង់ និងកម្លាំងខ្សែស្រប',
        nameEn: 'Wire & Circular Loop Fields + Parallel Conductor Force',
        expression: '$$B_{\\text{wire}} = 2\\times 10^{-7}\\frac{I}{r}, \\qquad B_{\\text{loop}} = 2\\pi\\times 10^{-7}\\frac{NI}{R}, \\qquad F_{\\text{parallel}} = 2\\times 10^{-7}\\frac{I_1 I_2 L}{d}$$',
        explanationKm:
          'ខ្សែស្របពីរមានចរន្តទិសដូចគ្នាទាញគ្នាចូល (Attract); ចរន្តទិសផ្ទុយគ្នារុញគ្នាចេញ (Repel)។ ប្រើវិធានដៃស្តាំកំណត់ទិសដែន $\\vec{B}$ និងកម្លាំង។',
        explanationEn:
          'Same-direction parallel currents attract; opposite-direction currents repel. Always combine multiple $\\vec{B}$ vectors via vector addition ($B^2 = B_1^2 + B_2^2 + 2B_1B_2\\cos\\alpha$).',
        sourcePage: 'Physics_8881d968.pdf pp. 48–52',
        directExercise: {
          id: 'phys-f-mag2-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ កម្លាំងអន្តរកម្មរវាងខ្សែស្របពីរ',
          titleEn: 'Direct Application: Force Between Two Parallel Wires',
          promptKm: 'ខ្សែត្រង់វែងស្របគ្នាពីរឃ្លាតគ្នា $d = 10\\;\\text{cm}$ ឆ្លងកាត់ដោយចរន្ត $I_1 = 5\\;\\text{A},\\; I_2 = 10\\;\\text{A}$។ រកកម្លាំងអន្តរកម្មលើប្រវែង $L = 2\\;\\text{m}$។',
          promptEn: 'Two long parallel wires $10\\;\\text{cm}$ apart carry $I_1 = 5\\;\\text{A}$ and $I_2 = 10\\;\\text{A}$. Find the magnetic force on a $2\\;\\text{m}$ length.',
          stepsKm: [
            '$F = 2\\times 10^{-7}\\dfrac{5 \\times 10 \\times 2}{0.10} = 2\\times 10^{-4}\\;\\text{N}$។',
          ],
          stepsEn: [
            '$F = 2\\times 10^{-7} \\cdot \\frac{5\\cdot 10\\cdot 2}{0.10} = 2\\times 10^{-4}\\;\\text{N}$.',
          ],
          answerKm: '$2\\times 10^{-4}\\;\\text{N}$',
          answerEn: '$2\\times 10^{-4}\\;\\text{N}$',
          difficulty: 'Easy',
          sourcePage: 'MoEYS Grade 12 Physics',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'phys-f-mag2-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រកចំណុចដែលដែនម៉ាញេទិចសរុប $B = 0$',
          titleEn: 'Critical Thinking: Zero Net Magnetic Field Point Between Wires',
          promptKm: 'ខ្សែស្របពីរឃ្លាតគ្នា $12\\;\\text{cm}$ ឆ្លងកាត់ដោយចរន្តទិសដូចគ្នា $I_1 = 2\\;\\text{A}$ និង $I_2 = 6\\;\\text{A}$។ រកទីតាំងចំណុច $M$ ចន្លោះខ្សែទាំងពីរដែលដែនម៉ាញេទិចសរុប $\\vec{B}_1 + \\vec{B}_2 = \\vec{0}$។',
          promptEn: 'Two parallel wires $12\\;\\text{cm}$ apart carry $I_1 = 2\\;\\text{A}$ and $I_2 = 6\\;\\text{A}$ in the same direction. Find where net $B = 0$ between them.',
          stepsKm: [
            'នៅចន្លោះខ្សែទាំងពីរ $\\vec{B}_1$ និង $\\vec{B}_2$ ទិសផ្ទុយគ្នា។ តាង $x$ ជាចម្ងាយពី $I_1$: $\\frac{I_1}{x} = \\frac{I_2}{12 - x}$។',
            '$\\frac{2}{x} = \\frac{6}{12 - x} \\implies 24 - 2x = 6x \\implies x = 3\\;\\text{cm}$ ពីខ្សែ $I_1$។',
          ],
          stepsEn: [
            'Between same-direction currents, $\\vec{B}_1$ and $\\vec{B}_2$ oppose: $2/x = 6/(12-x) \\implies x = 3\\;\\text{cm}$ from $I_1$.',
          ],
          answerKm: '$3\\;\\text{cm}$ ពី $I_1$ ($9\\;\\text{cm}$ ពី $I_2$)',
          answerEn: '$3\\;\\text{cm}$ from $I_1$',
          difficulty: 'Medium',
          sourcePage: 'BACII Magnetic Superposition',
          isOriginalFromPdf: false,
        },
      },
    ],
    tipsAndTricksKm: [
      'កុំភ្លេចបម្លែងចម្ងាយ $r, d$ ពី $\\text{cm}$ ទៅ $\\text{m}$ និងប្រយ័ត្នទិសដៅបន្ទុកអេឡិចត្រុង ($q < 0$) កម្លាំង Lorentz បាញ់ផ្ទុយពីវិធានដៃស្តាំ។',
    ],
    tipsAndTricksEn: [
      'For negative charges like electrons ($q < 0$), reverse the right-hand force direction!',
    ],
  },
  {
    id: 'phys-induction',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី៣៖ អគ្គិសនី និងម៉ាញេទិច · មេរៀនទី២',
    chapterEn: 'Unit 3: Electricity & Magnetism · Lesson 2',
    titleKm: 'អាំងឌុចស្យុងអេឡិចត្រូម៉ាញេទិច (Faraday)',
    titleEn: 'Electromagnetic Induction (Faraday & Lenz Law)',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 61–74',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Physics_8881d968.pdf (ទំព័រ ៦១–៧៤)៖ ភ្លុចម៉ាញេទិច $\\Phi = NBS\\cos\\alpha$, ច្បាប់ Faraday, ច្បាប់ Lenz, កម្លាំងចលកររបារផ្លាស់ទី និងម៉ាស៊ីនភ្លើង AC។',
    overviewEn:
      'Verified from Physics_8881d968.pdf (pp. 61–74): Magnetic flux $\\Phi = NBS\\cos\\alpha$, Faraday’s law $e = -\\Delta\\Phi/\\Delta t$, Lenz’s law, motional EMF, and AC generators.',
    formulas: [
      {
        id: 'phys-f-ind1',
        nameKm: 'ភ្លុចម៉ាញេទិច ច្បាប់ Faraday និងកម្លាំងចលកររបារផ្លាស់ទី',
        nameEn: 'Magnetic Flux, Faraday EMF & Motional EMF',
        expression: '$$\\Phi = N B S \\cos\\alpha, \\qquad e = -\\frac{\\Delta\\Phi}{\\Delta t}, \\qquad |e_{\\text{rod}}| = B l v \\sin\\theta, \\qquad E_0 = N B S \\omega$$',
        explanationKm:
          'សញ្ញាដកបញ្ជាក់ពីច្បាប់ Lenz៖ ចរន្តអាំងឌ្វីប្រឆាំងនឹងបុព្វហេតុដែលបង្កើតវា។ ម៉ាស៊ីនភ្លើងឆ្លាស់៖ $e(t) = E_0\\sin(\\omega t)$ ដែល $E_0 = NBS\\omega$។',
        explanationEn:
          '$\\alpha$ is the angle between field $\\vec{B}$ and coil normal $\\vec{n}$ (careful: if given angle with coil plane, $\\alpha = 90^\\circ - \\beta$).',
        sourcePage: 'Physics_8881d968.pdf pp. 61–66',
        directExercise: {
          id: 'phys-f-ind1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ កម្លាំងអគ្គិសនីចលករអាំងឌ្វីមធ្យម',
          titleEn: 'Direct Application: Induced EMF in Coil',
          promptKm: 'បូប៊ីនមាន $N = 200$ ស្ពៀ ផ្ទៃមុខកាត់ $S = 20\\;\\text{cm}^2$ ស្ថិតកែងដែន $B$។ បើ $B$ កើនពី $0.1\\;\\text{T}$ ទៅ $0.5\\;\\text{T}$ ក្នុងរយៈពេល $0.2\\;\\text{s}$ រកកម្លាំងចលករអាំងឌ្វី $|e|$។',
          promptEn: 'A $200$-turn coil ($S = 20\\;\\text{cm}^2$, perpendicular to $B$) sees $B$ increase from $0.1\\;\\text{T}$ to $0.5\\;\\text{T}$ in $0.2\\;\\text{s}$. Find $|e|$.',
          stepsKm: [
            '$\\Delta\\Phi = N S \\Delta B \\cos 0^\\circ = 200 (20\\times 10^{-4})(0.5 - 0.1) = 0.16\\;\\text{Wb}$។',
            '$|e| = \\dfrac{0.16}{0.2} = 0.8\\;\\text{V}$។',
          ],
          stepsEn: [
            '$\\Delta\\Phi = 200(20\\times 10^{-4})(0.4) = 0.16\\;\\text{Wb}$.',
            '$|e| = 0.16 / 0.2 = 0.8\\;\\text{V}$.',
          ],
          answerKm: '$0.8\\;\\text{V}$',
          answerEn: '$0.8\\;\\text{V}$',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf p. 64',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-ind1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ បន្ទុកអគ្គិសនីអាំងឌ្វីមិនអាស្រ័យល្បឿនប្រែប្រួល',
          titleEn: 'Critical Thinking: Induced Charge Independence of Time',
          promptKm: 'បូប៊ីនមាន $N = 500$ ស្ពៀ ផ្ទៃ $S = 40\\;\\text{cm}^2$ រ៉េស៊ីស្តង់សរុប $R = 10\\;\\Omega$ ស្ថិតក្នុងដែន $B = 0.2\\;\\text{T}$ (កែងប្លង់ស្ពៀ)។ បើបង្វិលបូប៊ីនមុំ $180^\\circ$ រកបន្ទុកអគ្គិសនីសរុប $q$ ដែលឆ្លងកាត់សៀគ្វី។',
          promptEn: 'A $500$-turn coil ($S=40\\;\\text{cm}^2, R=10\\;\\Omega$) initially perpendicular to $B=0.2\\;\\text{T}$ is flipped $180^\\circ$. Find total induced charge $q$ flowing in the circuit.',
          stepsKm: [
            'ភ្លុចដើម $\\Phi_1 = NBS$; ភ្លុចក្រោយបង្វិល $180^\\circ$: $\\Phi_2 = -NBS \\implies |\\Delta\\Phi| = 2NBS$។',
            'បន្ទុកអគ្គិសនី $q = I\\Delta t = \\dfrac{|\\Delta\\Phi|}{R\\Delta t}\\Delta t = \\dfrac{2NBS}{R}$ (មិនអាស្រ័យលើ $\\Delta t$ ឡើយ)។',
            '$q = \\dfrac{2(500)(0.2)(40\\times 10^{-4})}{10} = 0.08\\;\\text{C}$។',
          ],
          stepsEn: [
            '$|\\Delta\\Phi| = 2NBS$ after a $180^\\circ$ flip.',
            '$q = |\\Delta\\Phi|/R = \\frac{2(500)(0.2)(4\\times 10^{-3})}{10} = 0.08\\;\\text{C}$.',
          ],
          answerKm: '$q = 0.08\\;\\text{C}$',
          answerEn: '$0.08\\;\\text{C}$',
          difficulty: 'Hard',
          sourcePage: 'BACII Faraday Charge Drill',
          isOriginalFromPdf: false,
        },
      },
    ],
    tipsAndTricksKm: [
      'អន្ទាក់មុំភ្លុច៖ $\\alpha$ ជាមុំរវាង $\\vec{B}$ និងវ៉ិចទ័រណរម៉ាល់ $\\vec{n}$។ បើប្រធានប្រាប់ "ដែនបង្កើតមុំ $30^\\circ$ នឹងប្លង់ស្ពៀ" ត្រូវយក $\\alpha = 90^\\circ - 30^\\circ = 60^\\circ$!',
    ],
    tipsAndTricksEn: [
      'Angle trap: $\\alpha$ is between $\\vec{B}$ and the normal $\\vec{n}$. If given angle $\\beta$ with the coil plane, use $\\alpha = 90^\\circ - \\beta$ (or $\\sin\\beta$).',
    ],
  },
  {
    id: 'phys-self-induction',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី៣៖ អគ្គិសនី និងម៉ាញេទិច · មេរៀនទី៣',
    chapterEn: 'Unit 3: Electricity & Magnetism · Lesson 3',
    titleKm: 'អូតូអាំងឌុចស្យុង និងថាមពលម៉ាញេទិច (RL/LC)',
    titleEn: 'Self-Induction & Magnetic Energy (RL/LC)',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 75–92',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Physics_8881d968.pdf (ទំព័រ ៧៥–៩២)៖ អាំងឌុចតង់នៃបូប៊ីនវែង $L$, កម្លាំងអគ្គិសនីចលករអូតូអាំងឌ្វី $e = -L\\frac{di}{dt}$, ថេរពេល $RL$ និងលំយោលអេឡិចត្រូម៉ាញេទិច $LC$។',
    overviewEn:
      'Verified from Physics_8881d968.pdf (pp. 75–92): Solenoid inductance $L$, self-induced EMF, RL time constant $\\tau = L/R$, and $LC$ electromagnetic oscillations.',
    sourceAnomalies: [
      'Source PDF p.102 prints self-inductance as "$431\\times 10^{-4}\\;\\text{H}$" where "$43\\times 10^{-4}\\;\\text{H}$" matches worked steps.',
    ],
    formulas: [
      {
        id: 'phys-f-self1',
        nameKm: 'អាំងឌុចតង់ $L$, កម្លាំងចលករអូតូអាំងឌ្វី និងថាមពលម៉ាញេទិច',
        nameEn: 'Self-Inductance, Back EMF & Magnetic Energy',
        expression: '$$L = \\mu_0 \\frac{N^2 S}{\\ell}, \\qquad e = -L\\frac{\\Delta i}{\\Delta t}, \\qquad W_L = \\frac{1}{2} L I^2, \\qquad T_0 = 2\\pi\\sqrt{LC}$$',
        explanationKm:
          'អាំងឌុចតង់ $L$ គិតជា Henry ($\\text{H}$) អាស្រ័យលើរាងបូប៊ីន។ សៀគ្វី RL មានថេរពេល $\\tau = L/R$; សៀគ្វី LC ល្អឥតខ្ចោះមានខួបរួម $T_0 = 2\\pi\\sqrt{LC}$។',
        explanationEn:
          'Inductance $L$ depends purely on coil geometry ($N, S, \\ell$); RL exponential constant is $\\tau = L/R$, and LC free oscillation period is $2\\pi\\sqrt{LC}$.',
        sourcePage: 'Physics_8881d968.pdf pp. 75–84',
        directExercise: {
          id: 'phys-f-self1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ កម្លាំងចលករអូតូអាំងឌ្វី និងថាមពល',
          titleEn: 'Direct Application: Self-Induced EMF & Energy',
          promptKm: 'បូប៊ីនមាន $L = 0.2\\;\\text{H}$ មានចរន្តថយចុះពី $4\\;\\text{A}$ មក $0\\;\\text{A}$ ក្នុង $0.05\\;\\text{s}$។ គណនា $|e|$ និងថាមពលដំបូង $W_L$។',
          promptEn: 'In a $0.2\\;\\text{H}$ inductor, current drops from $4\\;\\text{A}$ to $0$ in $0.05\\;\\text{s}$. Find $|e|$ and initial stored energy $W_L$.',
          stepsKm: [
            '$|e| = 0.2 \\times \\frac{4}{0.05} = 16\\;\\text{V}$។',
            '$W_L = \\frac{1}{2}(0.2)(4^2) = 1.6\\;\\text{J}$។',
          ],
          stepsEn: [
            '$|e| = 0.2(4)/0.05 = 16\\;\\text{V}$; $W_L = \\frac{1}{2}(0.2)(16) = 1.6\\;\\text{J}$.',
          ],
          answerKm: '$|e| = 16\\;\\text{V},\\; W_L = 1.6\\;\\text{J}$',
          answerEn: '$|e| = 16\\;\\text{V},\\; W_L = 1.6\\;\\text{J}$',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf p. 81',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-self1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ផ្ទេរថាមពល LC (ម៉ាញេទិច $\\leftrightarrow$ អគ្គិសនី)',
          titleEn: 'Critical Thinking: Peak Voltage in LC Energy Conservation',
          promptKm: 'សៀគ្វី LC ល្អឥតខ្ចោះមាន $L = 20\\;\\text{mH}$ និង $C = 5\\;\\mu\\text{F}$។ បើចរន្តអតិបរមា $I_{\\max} = 0.4\\;\\text{A}$ រកតង់ស្យុងអតិបរមា $U_{\\max}$ លើកុងដង់សាទ័រ។',
          promptEn: 'An ideal LC tank ($L=20\\;\\text{mH}, C=5\\;\\mu\\text{F}$) oscillates with peak current $I_{\\max} = 0.4\\;\\text{A}$. Find peak capacitor voltage $U_{\\max}$.',
          stepsKm: [
            'អភិរក្សថាមពលអេឡិចត្រូម៉ាញេទិច៖ $\\frac{1}{2}C U_{\\max}^2 = \\frac{1}{2}L I_{\\max}^2$។',
            '$U_{\\max} = I_{\\max}\\sqrt{\\dfrac{L}{C}} = 0.4\\sqrt{\\dfrac{20\\times 10^{-3}}{5\\times 10^{-6}}} = 0.4\\sqrt{4000} \\approx 25.3\\;\\text{V}$។',
          ],
          stepsEn: [
            'Equate peak energies: $\\frac{1}{2}CU_{\\max}^2 = \\frac{1}{2}LI_{\\max}^2$.',
            '$U_{\\max} = 0.4\\sqrt{20\\times 10^{-3} / (5\\times 10^{-6})} \\approx 25.3\\;\\text{V}$.',
          ],
          answerKm: '$U_{\\max} \\approx 25.3\\;\\text{V}$',
          answerEn: '$U_{\\max} \\approx 25.3\\;\\text{V}$',
          difficulty: 'Hard',
          sourcePage: 'BACII LC Conservation',
          isOriginalFromPdf: false,
        },
      },
    ],
  },
  {
    id: 'phys-rlc-circuits',
    subjectId: 'physics',
    chapterKm: 'ជំពូកទី៣៖ អគ្គិសនី និងម៉ាញេទិច · មេរៀនទី៤',
    chapterEn: 'Unit 3: Electricity & Magnetism · Lesson 4',
    titleKm: 'សៀគ្វីចរន្តឆ្លាស់ RLC និងរ៉េសូណង់',
    titleEn: 'AC RLC Circuits, Resonance & Transformers',
    sourceFileName: 'Physics_8881d968.pdf',
    sourceFileUrl: '/assets/aistudio/Physics_8881d968.pdf',
    sourcePages: 'pp. 93–111',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Physics_8881d968.pdf (ទំព័រ ៩៣–១១១)៖ អាំងប៉េដង់ $Z$, គម្លាតផាស $\\varphi$, អានុភាពមធ្យម $P = UI\\cos\\varphi$, រ៉េសូណង់ និងត្រង់ស្វូម៉ាទ័រ។',
    overviewEn:
      'Verified from Physics_8881d968.pdf (pp. 93–111): Series RLC impedance, phase angle, average AC power, resonance frequency, and transformer turns ratio.',
    formulas: [
      {
        id: 'phys-f-rlc',
        nameKm: 'សៀគ្វីចរន្តឆ្លាស់ RLC និងរ៉េសូណង់',
        nameEn: 'AC RLC Impedance, Power Factor & Resonance',
        expression: '$$Z = \\sqrt{R^2 + (Z_L - Z_C)^2}, \\qquad Z_L = L\\omega,\\quad Z_C = \\frac{1}{C\\omega}, \\qquad P = U I \\cos\\varphi, \\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}}$$',
        explanationKm:
          'ត្រង់រ៉េសូណង់ $Z_L = Z_C \\implies Z = R$, ចរន្តប្រសិទ្ធ $I$ អតិបរមា និង $\\cos\\varphi = 1$។ ចំពោះបូប៊ីនមានរ៉េស៊ីស្តង់ក្នុង $r$ ប្រើ $R_{\\text{total}} = R + r$។',
        explanationEn:
          'At resonance $\\omega_0 = 1/\\sqrt{LC}$, $Z_L = Z_C$ so impedance reaches minimum $Z=R$ and power factor $\\cos\\varphi = 1$.',
        sourcePage: 'Physics_8881d968.pdf pp. 67–72, 93–111',
        directExercise: {
          id: 'phys-f-rlc-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ សៀគ្វី RLC តជាស៊េរី (ទំព័រ ៨០)',
          titleEn: 'Direct Application: Series RLC Impedance & Power Factor (p. 80)',
          promptKm: 'សៀគ្វី RLC មាន $R = 40\\;\\Omega$, $Z_L = 80\\;\\Omega$, $Z_C = 50\\;\\Omega$ ភ្ជាប់នឹង $U = 100\\;\\text{V}$។ រក $Z$, $I$ និង $\\cos\\varphi$។',
          promptEn: 'Series RLC has $R = 40\\;\\Omega, Z_L = 80\\;\\Omega, Z_C = 50\\;\\Omega$ at $U = 100\\;\\text{V}$. Find $Z, I, \\cos\\varphi$.',
          stepsKm: [
            '$Z = \\sqrt{40^2 + (80-50)^2} = \\sqrt{1600+900} = 50\\;\\Omega$។',
            '$I = \\frac{100}{50} = 2\\;\\text{A}$ និង $\\cos\\varphi = \\frac{R}{Z} = \\frac{40}{50} = 0.8$។',
          ],
          stepsEn: [
            '$Z = 50\\;\\Omega$, $I = 2\\;\\text{A}$, $\\cos\\varphi = 0.8$.',
          ],
          answerKm: '$Z=50\\;\\Omega,\\; I=2\\;\\text{A},\\; \\cos\\varphi=0.8$',
          answerEn: '$Z=50\\;\\Omega,\\; I=2\\;\\text{A},\\; \\cos\\varphi=0.8$',
          difficulty: 'Medium',
          sourcePage: 'Physics_8881d968.pdf pp. 80, 105',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-rlc-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រកកុងដង់សាទ័រ $C$ ដើម្បីទទួលអានុភាពអតិបរមា',
          titleEn: 'Critical Thinking: Tuning Capacitance for Resonance Power',
          promptKm: 'បូប៊ីនសុទ្ធ $L = \\frac{0.4}{\\pi}\\;\\text{H}$ តជាស៊េរីនឹង $R = 20\\;\\Omega$ លើតង់ស្យុង $U = 120\\;\\text{V},\\; f = 50\\;\\text{Hz}$។ រក $C$ ដែលត្រូវតជាស៊េរីដើម្បីឱ្យអានុភាព $P$ អតិបរមា និងគណនា $P_{\\max}$។',
          promptEn: 'A coil $L = \\frac{0.4}{\\pi}\\;\\text{H}$ and $R = 20\\;\\Omega$ operate at $120\\;\\text{V}, 50\\;\\text{Hz}$. Find series $C$ for maximum power and compute $P_{\\max}$.',
          stepsKm: [
            '$\\omega = 2\\pi f = 100\\pi\\;\\text{rad/s} \\implies Z_L = L\\omega = 40\\;\\Omega$។',
            '$P$ អតិបរមាត្រង់រ៉េសូណង់ $Z_C = Z_L = 40\\;\\Omega \\implies C = \\dfrac{1}{Z_C\\omega} = \\dfrac{1}{4000\\pi} \\approx 79.6\\;\\mu\\text{F}$។',
            'ពេលនោះ $Z = R = 20\\;\\Omega \\implies P_{\\max} = \\dfrac{U^2}{R} = \\dfrac{120^2}{20} = 720\\;\\text{W}$។',
          ],
          stepsEn: [
            '$Z_L = 40\\;\\Omega$. Resonance requires $Z_C = 40\\;\\Omega \\implies C = \\frac{1}{4000\\pi}\\;\\text{F}$.',
            '$P_{\\max} = U^2 / R = 120^2 / 20 = 720\\;\\text{W}$.',
          ],
          answerKm: '$C = \\frac{1}{4000\\pi}\\;\\text{F},\\; P_{\\max} = 720\\;\\text{W}$',
          answerEn: '$C = \\frac{1}{4000\\pi}\\;\\text{F},\\; P_{\\max} = 720\\;\\text{W}$',
          difficulty: 'Hard',
          sourcePage: 'BACII RLC Resonance',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'phys-f-xfmr',
        nameKm: 'ត្រង់ស្វូម៉ាទ័រល្អឥតខ្ចោះ និងសមាមាត្ររង្វិលស្ពៀ',
        nameEn: 'Ideal Transformer Voltage, Current & Turns Ratio',
        expression: '$$\\frac{U_2}{U_1} = \\frac{N_2}{N_1} = \\frac{I_1}{I_2}, \\qquad \\eta = \\frac{P_2}{P_1}, \\qquad P_{\\text{loss}} = r_{\\text{line}} \\left(\\frac{P}{U}\\right)^2$$',
        explanationKm:
          'ត្រង់ស្វូម៉ាទ័រដំណើរការតែលើចរន្តឆ្លាស់ (AC)! បើ $N_2 > N_1$ ជាត្រង់ស្វូដំឡើងតង់ស្យុង (Step-up); ការដំឡើងតង់ស្យុងបញ្ជូន $k$ ដង បន្ថយថាមពលខាតលើខ្សែ $P_{\\text{loss}}$ បាន $k^2$ ដង។',
        explanationEn:
          'Transformers require AC. Raising transmission voltage $k\\times$ cuts transmission line $I^2 r$ power loss by $k^2$.',
        sourcePage: 'Physics_8881d968.pdf pp. 108–111',
        directExercise: {
          id: 'phys-f-xfmr-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ត្រង់ស្វូម៉ាទ័រ 220V ទៅ 11V',
          titleEn: 'Direct Application: Step-Down Transformer Turns Ratio',
          promptKm: 'ត្រង់ស្វូម៉ាទ័រល្អឥតខ្ចោះមានរបុំបឋម $N_1 = 2000$ ស្ពៀ ភ្ជាប់នឹង $U_1 = 220\\;\\text{V}$។ រកចំនួនស្ពៀរបុំមធ្យម $N_2$ ដើម្បីបាន $U_2 = 11\\;\\text{V}$។',
          promptEn: 'An ideal transformer has $N_1 = 2000$ turns at $U_1 = 220\\;\\text{V}$. Find $N_2$ for $U_2 = 11\\;\\text{V}$.',
          stepsKm: [
            '$N_2 = N_1 \\cdot \\dfrac{U_2}{U_1} = 2000 \\cdot \\dfrac{11}{220} = 100$ ស្ពៀ។',
          ],
          stepsEn: [
            '$N_2 = 2000 \\times (11/220) = 100$ turns.',
          ],
          answerKm: '$N_2 = 100$ ស្ពៀ',
          answerEn: '$N_2 = 100$ turns',
          difficulty: 'Easy',
          sourcePage: 'Physics_8881d968.pdf p. 110',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'phys-f-xfmr-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ កាត់បន្ថយថាមពលខាតលើខ្សែបញ្ជូន',
          titleEn: 'Critical Thinking: Transmission Power Loss Scaling',
          promptKm: 'ស្ថានីយ៍បញ្ជូនអានុភាពថេរ $P$ លើខ្សែមានរ៉េស៊ីស្តង់ $r$។ បើគេដំឡើងតង់ស្យុងបញ្ជូនពី $10\\;\\text{kV}$ ឡើងទៅ $50\\;\\text{kV}$ តើអានុភាពខាតបង់ជាកម្តៅលើខ្សែថយចុះប៉ុន្មានដង?',
          promptEn: 'A station transmits fixed power $P$ over line resistance $r$. If transmission voltage is raised from $10\\;\\text{kV}$ to $50\\;\\text{kV}$, by what factor do line losses drop?',
          stepsKm: [
            '$U_2 / U_1 = 50 / 10 = 5$ ដង។',
            'ដោយ $P_{\\text{loss}} = r\\left(\\frac{P}{U}\\right)^2 \\propto \\frac{1}{U^2}$ នោះ $P_{\\text{loss}}$ ថយចុះ $5^2 = 25$ ដង។',
          ],
          stepsEn: [
            'Voltage increases $5\\times$, so $P_{\\text{loss}} = r(P/U)^2$ drops by $5^2 = 25\\times$.',
          ],
          answerKm: 'ថយចុះ $25$ ដង',
          answerEn: 'Decreases by $25\\times$',
          difficulty: 'Medium',
          sourcePage: 'BACII Power Grid Application',
          isOriginalFromPdf: false,
        },
      },
    ],
    tipsAndTricksKm: [
      'ទំនាក់ទំនងតម្លៃអតិបរមា និងប្រសិទ្ធ៖ $U_0 = U\\sqrt{2}$ និង $I_0 = I\\sqrt{2}$! កុំច្រឡំយក $U_0$ ទៅជំនួសក្នុង $P = U I \\cos\\varphi$ ($P = \\frac{1}{2}U_0 I_0 \\cos\\varphi$)។',
    ],
    tipsAndTricksEn: [
      'Peak vs RMS: $U_0 = U\\sqrt{2}$ and $I_0 = I\\sqrt{2}$. Use RMS values inside $P = U I \\cos\\varphi$.',
    ],
  },
];

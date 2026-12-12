import { StudyLesson } from '../../types';

export const biologyExtractedLessons: StudyLesson[] = [
  {
    id: 'bio-dna-structure',
    subjectId: 'biology',
    chapterKm: 'ជំពូកទី១៖ ADN · មេរៀនទី១',
    chapterEn: 'DNA Genetics · Lesson 1',
    titleKm: 'ប្រវែង ជំហាន និងម៉ាសម៉ូលេគុល ADN',
    titleEn: 'DNA Length, Helical Turns & Molecular Mass',
    sourceFileName: 'Biology_558928dc.pdf',
    sourceFileUrl: '/assets/aistudio/Biology_558928dc.pdf',
    sourcePages: 'pp. 1–3',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Biology_558928dc.pdf (ទំព័រ ១–៣) ដោយលោកគ្រូ ភ័ណ គារ៉ូ៖ ទំនាក់ទំនងរវាងប្រវែង $l$, ចំនួននុយក្លេអូទីតសរុប $M$, ចំនួនជំហាន (Turns) និងម៉ាសម៉ូលេគុល $M_{\\text{ADN}}$។',
    overviewEn:
      'Verified from Biology_558928dc.pdf (pp. 1–3) by Kru Phoan Kearo: DNA length $l$, total nucleotides $M$, helical turns, and molecular mass $M_{\\text{ADN}}$.',
    formulas: [
      {
        id: 'bio-f-dna1',
        nameKm: 'ប្រវែង ($l$) ចំនួនជំហាន និងម៉ាសម៉ូលេគុល ADN',
        nameEn: 'DNA Length, Helical Turns & Molecular Mass',
        expression: '$$l = \\frac{M}{2}\\times 0.34\\;\\text{nm}, \\qquad \\text{Turns} = \\frac{M}{20}, \\qquad M_{\\text{ADN}} = M \\times 300\\;\\text{u}, \\qquad M = A + T + C + G = 2A + 2C$$',
        explanationKm:
          'នុយក្លេអូទីត $1$ គូប្រវែង $0.34\\;\\text{nm}$; $1$ ជំហានមាន $10$ គូ ($20$ នុយក្លេអូទីត); ម៉ាសមធ្យម $1$ នុយក្លេអូទីត = $300\\;\\text{u}$។',
        explanationEn:
          'Each base pair spans $0.34\\;\\text{nm}$; one helical turn holds $20$ nucleotides ($10$ bp); average mass $= 300\\;\\text{Da/nt}$.',
        sourcePage: 'Biology_558928dc.pdf pp. 2–3',
        directExercise: {
          id: 'bio-f-dna1-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ ប្រវែង និងម៉ាស ADN',
          titleEn: 'Direct Application: DNA Length to Nucleotides & Mass',
          promptKm: 'ADN មួយមានប្រវែង $l = 510\\;\\text{nm}$។ គណនាចំនួននុយក្លេអូទីតសរុប $M$, ចំនួនជំហាន (Turns) និងម៉ាស $M_{\\text{ADN}}$។',
          promptEn: 'A DNA segment is $510\\;\\text{nm}$ long. Find total nucleotides $M$, helical turns, and molecular mass $M_{\\text{ADN}}$.',
          stepsKm: [
            '$M = \\frac{2\\times 510}{0.34} = 3000$ នុយក្លេអូទីត។',
            '$\\text{Turns} = \\frac{3000}{20} = 150$ ជំហាន; $M_{\\text{ADN}} = 3000 \\times 300 = 9\\times 10^5\\;\\text{u}$។',
          ],
          stepsEn: [
            '$M = 2(510)/0.34 = 3000$ nt; $\\text{Turns} = 150$; Mass $= 9\\times 10^5\\;\\text{Da}$.',
          ],
          answerKm: '$M=3000,\\; \\text{Turns}=150,\\; M_{\\text{ADN}}=9\\times 10^5\\;\\text{u}$',
          answerEn: '$M=3000,\\; \\text{Turns}=150,\\; 9\\times 10^5\\;\\text{Da}$',
          difficulty: 'Easy',
          sourcePage: 'Biology_558928dc.pdf p. 6',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'bio-f-dna1-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ផ្គូផ្គងម៉ាស ADN និងសមីការភាគរយ',
          titleEn: 'Critical Thinking: Inferring Base Composition from Mass & Ratio',
          promptKm: 'ADN មួយមានម៉ាស $M_{\\text{ADN}} = 7.2\\times 10^5\\;\\text{u}$ និងផលបូកប្រភេទពីរគឺ $A + T = 960$។ គណនា $\\%C$ និងប្រវែង $l$។',
          promptEn: 'A DNA molecule has mass $7.2\\times 10^5\\;\\text{Da}$ with $A + T = 960$. Determine $\\%C$ and length $l$.',
          stepsKm: [
            '$M = \\frac{7.2\\times 10^5}{300} = 2400$ នុយក្លេអូទីត។ ប្រវែង $l = \\frac{2400}{2}(0.34) = 408\\;\\text{nm}$។',
            'ដោយ $A = T \\implies 2A = 960 \\implies A = 480$។',
            '$2A + 2C = 2400 \\implies C = 720 \\implies \\%C = \\frac{720}{2400}\\times 100\\% = 30\\%$។',
          ],
          stepsEn: [
            '$M = 2400$ nt ($l = 408\\;\\text{nm}$).',
            '$A = 480 \\implies C = 720 \\implies \\%C = 30\\%$.',
          ],
          answerKm: '$\\%C = 30\\%,\\; l = 408\\;\\text{nm}$',
          answerEn: '$\\%C = 30\\%,\\; l = 408\\;\\text{nm}$',
          difficulty: 'Hard',
          sourcePage: 'Biology_558928dc.pdf p. 18',
          isOriginalFromPdf: true,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'bio-sn-1',
        headingKm: 'ក្រុមរូបមន្តស្នូល ADN & ច្បាប់ Chargaff (បាក់ឌុប)',
        headingEn: 'Core DNA Quantities & Chargaff Rules',
        pointsKm: [
          'ប្រវែង $1\\;\\text{nm} = 10\\;\\text{\\AA}$ ($1\\;\\mu\\text{m} = 10^3\\;\\text{nm} = 10^4\\;\\text{\\AA}$); ដូច្នេះ $l(\\text{\\AA}) = \\frac{M}{2}\\times 3.4\\;\\text{\\AA}$។',
          'គោលការណ៍បំពេញបាស Chargaff៖ $A = T$ និង $C = G$ ($A+G = T+C = \\frac{M}{2}$, $\\%A+\\%C = 50\\%$)។',
          'រយៈពេលកូនកោសិកា ឬកូដុងពាក់ព័ន្ធ DNA៖ មេរៀន ADN នេះជាមូលដ្ឋានគ្រឹះសម្រាប់សំណួរ $15\\text{–}25$ ពិន្ទុក្នុងវិញ្ញាសាបាក់ឌុប។',
        ],
        pointsEn: [
          'Unit conversion: $1\\;\\text{nm} = 10\\;\\text{\\AA}$, so $l(\\text{\\AA}) = (M/2)\\times 3.4$.',
          'Chargaff pairing: $A=T$, $C=G$, always giving $A+G = C+T = M/2$ and $\\%A + \\%C = 50\\%$.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'ល្បិចរហ័ស៖ រក $\\text{Turns}$ គឺយក $M \\div 20$ ឬ $l(\\text{nm}) \\div 3.4$ ដោយផ្ទាល់! ប្រយ័ត្នខ្នាត $\\text{nm}$ vs $\\text{\\AA}$ ។',
    ],
    tipsAndTricksEn: [
      'Shortcut: $\\text{Turns} = l(\\text{nm}) / 3.4 = M / 20$. Double-check whether length is given in $\\text{nm}$, $\\text{\\AA}$, or $\\mu\\text{m}$.',
    ],
    examStrategiesKm: [
      'បើប្រធានឱ្យម៉ាស ADN ត្រូវចែក $300\\;\\text{u}$ មុនគេដើម្បីទាញរកនុយក្លេអូទីតសរុប $M$ រួចទើបបន្តរកប្រវែង $l$ និងជំហាន។',
    ],
    examStrategiesEn: [
      'Always convert molecular mass ($\\div 300$) or length ($2l / 0.34$) to total nucleotides $M$ as Step 1.',
    ],
  },
  {
    id: 'bio-dna-bonds-ratios',
    subjectId: 'biology',
    chapterKm: 'ជំពូកទី១៖ ADN · មេរៀនទី២',
    chapterEn: 'DNA Genetics · Lesson 2',
    titleKm: 'សម្ព័ន្ធអ៊ីដ្រូសែន សម្ព័ន្ធគីមី និងភាគរយបាស',
    titleEn: 'DNA Hydrogen Bonds, Covalent Bonds & Strand Ratios',
    sourceFileName: 'Biology_558928dc.pdf',
    sourceFileUrl: '/assets/aistudio/Biology_558928dc.pdf',
    sourcePages: 'pp. 3–4 & 7–28',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Biology_558928dc.pdf (ទំព័រ ៣–៤ & ៧–២៨)៖ សម្ព័ន្ធអ៊ីដ្រូសែន $L_H = 2A + 3C$, សម្ព័ន្ធគីមីផូស្វូឌីអេស្ទែ $M-2$, និងទំនាក់ទំនងច្រវាក់ទី១ នឹងច្រវាក់ទី២។',
    overviewEn:
      'Verified from Biology_558928dc.pdf (pp. 3–4 & 7–28): Hydrogen bonds $2A+3C$, phosphodiester bonds $M-2$, and complementary single-strand percentages.',
    formulas: [
      {
        id: 'bio-f-dna2',
        nameKm: 'សម្ព័ន្ធអ៊ីដ្រូសែន សម្ព័ន្ធគីមី និងភាគរយបាស',
        nameEn: 'Hydrogen Bonds, Phosphodiester Bonds & Base Ratios',
        expression: '$$L_H = 2A + 3C = M + C, \\qquad L_{\\text{chem}} = M - 2, \\qquad \\%A + \\%C = 50\\%, \\qquad \\%A = \\frac{\\%A_1 + \\%T_1}{2}$$',
        explanationKm:
          '$A=T$ ភ្ជាប់ដោយ $2$ សម្ព័ន្ធ $H$; $C\\equiv G$ ភ្ជាប់ដោយ $3$ សម្ព័ន្ធ $H$។ លើច្រវាក់ទោល៖ $A_1 = T_2, C_1 = G_2$។',
        explanationEn:
          '$A=T$ forms $2$ H-bonds and $C\\equiv G$ forms $3$ H-bonds; total covalent phosphodiester bonds $= M - 2$.',
        sourcePage: 'Biology_558928dc.pdf pp. 3–4',
        directExercise: {
          id: 'bio-f-dna2-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ សម្ព័ន្ធអ៊ីដ្រូសែន (ទំព័រ ៧)',
          titleEn: 'Direct Application: Hydrogen Bond Count (p. 7)',
          promptKm: 'ADN មួយមាន $M = 3000$ និង $A = 600$។ គណនាចំនួនសម្ព័ន្ធអ៊ីដ្រូសែន $L_H$ និងសម្ព័ន្ធគីមី $L_{\\text{chem}}$។',
          promptEn: 'A DNA molecule has $M = 3000$ and $A = 600$. Find $L_H$ and phosphodiester covalent bonds $L_{\\text{chem}}$.',
          stepsKm: [
            '$C = \\frac{M}{2} - A = 1500 - 600 = 900$។',
            '$L_H = 2(600) + 3(900) = 3900$; $L_{\\text{chem}} = 3000 - 2 = 2998$។',
          ],
          stepsEn: [
            '$C = 1500 - 600 = 900 \\implies L_H = 3900$, $L_{\\text{chem}} = 2998$.',
          ],
          answerKm: '$L_H = 3900,\\; L_{\\text{chem}} = 2998$',
          answerEn: '$L_H = 3900,\\; L_{\\text{chem}} = 2998$',
          difficulty: 'Easy',
          sourcePage: 'Biology_558928dc.pdf p. 7',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'bio-f-dna2-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រក $A, C$ ពេលដឹង $L_H$ និង $M$',
          titleEn: 'Critical Thinking: Solving $A, C$ from H-Bonds & Total Nucleotides',
          promptKm: 'ADN មួយមានសម្ព័ន្ធអ៊ីដ្រូសែន $L_H = 2800$ និងចំនួននុយក្លេអូទីត $M = 2000$។ គណនាប្រវែង $l$ និង $\\%A$ នៃ ADN នេះ។',
          promptEn: 'A DNA segment has $L_H = 2800$ hydrogen bonds and $M = 2000$ nucleotides. Find $l$ and $\\%A$.',
          stepsKm: [
            'ប្រើរូបមន្តលឿន $L_H = M + C \\implies C = L_H - M = 2800 - 2000 = 800$។',
            '$A = \\frac{M}{2} - C = 1000 - 800 = 200 \\implies \\%A = \\frac{200}{2000}\\times 100\\% = 10\\%$។',
            '$l = \\frac{2000}{2}\\times 0.34 = 340\\;\\text{nm}$។',
          ],
          stepsEn: [
            'Use shortcut $L_H = M + C \\implies C = 800$, so $A = 200$ ($\\%A = 10\\%$), $l = 340\\;\\text{nm}$.',
          ],
          answerKm: '$\\%A = 10\\%,\\; l = 340\\;\\text{nm}$',
          answerEn: '$\\%A = 10\\%,\\; l = 340\\;\\text{nm}$',
          difficulty: 'Hard',
          sourcePage: 'Biology_558928dc.pdf p. 25',
          isOriginalFromPdf: true,
        },
      },
      {
        id: 'bio-f-dna2-strands',
        nameKm: 'ទំនាក់ទំនងច្រវាក់ទោលទី១ និងទី២ ($A_1=T_2, C_1=G_2$)',
        nameEn: 'Single-Strand Base Relationships & Chargaff Ratios',
        expression: '$$A = A_1 + A_2 = A_1 + T_1, \\qquad C = C_1 + C_2 = C_1 + G_1, \\qquad \\frac{A_1 + T_1}{C_1 + G_1} = \\frac{A}{C}$$',
        explanationKm:
          'លើច្រវាក់មួយ $A_1$ ភ្ជាប់នឹង $T_2$ និង $C_1$ ភ្ជាប់នឹង $G_2$។ ផលធៀប $\\frac{A+T}{C+G}$ លើច្រវាក់ទោលស្មើនឹងផលធៀបលើ ADN ទ្វេទាំងមូល។',
        explanationEn:
          'By complementary pairing $A_1=T_2, T_1=A_2, C_1=G_2, G_1=C_2$, the ratio $(A_1+T_1)/(C_1+G_1)$ equals $(A+T)/(C+G)$ on the double helix.',
        sourcePage: 'Biology_558928dc.pdf pp. 26–28',
        directExercise: {
          id: 'bio-f-dna2-s-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ គណនាភាគរយបាសច្រវាក់ទោល',
          titleEn: 'Direct Application: Double-Strand Base Percentage from Strand 1',
          promptKm: 'ច្រវាក់ទី១ នៃ ADN មាន $\\%A_1 = 15\\%,\\; \\%T_1 = 25\\%,\\; \\%C_1 = 20\\%$។ គណនា $\\%G_1$ និងភាគរយនុយក្លេអូទីតប្រភេទនីមួយៗនៃ ADN។',
          promptEn: 'Strand 1 of a DNA molecule has $\\%A_1=15\\%, \\%T_1=25\\%, \\%C_1=20\\%$. Find $\\%G_1$ and overall DNA base percentages.',
          stepsKm: [
            'លើច្រវាក់ទី១៖ $\\%G_1 = 100\\% - (15\\% + 25\\% + 20\\%) = 40\\%$។',
            'ADN ទាំងមូល៖ $\\%A = \\%T = \\frac{15\\%+25\\%}{2} = 20\\%$ និង $\\%C = \\%G = \\frac{20\\%+40\\%}{2} = 30\\%$។',
          ],
          stepsEn: [
            '$\\%G_1 = 100 - 60 = 40\\%$. Overall $\\%A = \\%T = 20\\%$, $\\%C = \\%G = 30\\%$.',
          ],
          answerKm: '$\\%G_1 = 40\\%,\\; \\%A=\\%T=20\\%,\\; \\%C=\\%G=30\\%$',
          answerEn: '$\\%G_1 = 40\\%,\\; \\%A=\\%T=20\\%,\\; \\%C=\\%G=30\\%$',
          difficulty: 'Easy',
          sourcePage: 'Biology_558928dc.pdf p. 27',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'bio-f-dna2-s-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រកបាសនីមួយៗលើច្រវាក់ទី១ ពីផលធៀបប្រវែងនិងសម្ព័ន្ធ $H$',
          titleEn: 'Critical Thinking: Strand 1 Base Counts from Helical Turns & H-Bonds',
          promptKm: 'ADN មួយមាន $100$ ជំហាន និង $L_H = 2600$ សម្ព័ន្ធ $H$។ ច្រវាក់ទី១ មាន $A_1 = 150$ និង $G_1 = 350$។ រក $T_1$ និង $C_1$។',
          promptEn: 'DNA has $100$ helical turns and $L_H = 2600$. Strand 1 has $A_1 = 150$ and $G_1 = 350$. Find $T_1$ and $C_1$.',
          stepsKm: [
            '$M = 100 \\times 20 = 2000 \\implies C = L_H - M = 2600 - 2000 = 600$ និង $A = 1000 - 600 = 400$។',
            'តាម $A = A_1 + T_1 \\implies T_1 = 400 - 150 = 250$។',
            'តាម $C = C_1 + G_1 \\implies C_1 = 600 - 350 = 250$ (ផ្ទៀងផ្ទាត់ $A_1+T_1+C_1+G_1 = 1000 = M/2$)។',
          ],
          stepsEn: [
            '$M = 2000 \\implies C = 600, A = 400$.',
            '$T_1 = A - A_1 = 250$ and $C_1 = C - G_1 = 250$.',
          ],
          answerKm: '$T_1 = 250,\\; C_1 = 250$',
          answerEn: '$T_1 = 250,\\; C_1 = 250$',
          difficulty: 'Hard',
          sourcePage: 'BACII Strand Composition Drill',
          isOriginalFromPdf: false,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'bio-sn-2',
        headingKm: 'សង្ខេបរូបមន្តសម្ព័ន្ធគីមី & ច្រវាក់ទោល',
        headingEn: 'Bonds & Complementary Strand Rules',
        pointsKm: [
          'ល្បិចមហាអស្ចារ្យ៖ $L_H = 2A + 3C = M + C$ ព្រោះ $2A + 2C = M$។ រក $C = L_H - M$ ភ្លាមៗដោយគ្មានប្រព័ន្ធសមីការ!',
          'ចំនួនសម្ព័ន្ធគីមីរវាងនុយក្លេអូទីតគឺ $M - 2$; ចំនួនសម្ព័ន្ធគីមីក្នុងនុយក្លេអូទីតនីមួយៗបូកសរុបគឺ $2M - 2$។',
        ],
        pointsEn: [
          'Instant BACII trick: $L_H = M + C \\implies C = L_H - M$ without solving simultaneous equations.',
          'Phosphodiester covalent bonds connecting nucleotides across 2 strands equal $M - 2$.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'ទន្ទេញ៖ $L_H = M + C$ និង $\\%A_{\\text{ADN}} = \\frac{\\%A_1 + \\%T_1}{2}$។ កុំច្រឡំយក $\\%A_1$ បូក $\\%A_2$ ចែក ២ ឱ្យសោះ!',
    ],
    tipsAndTricksEn: [
      'Remember $\\%A_{\\text{DNA}} = (\\%A_1 + \\%T_1)/2$ and $C = L_H - M$.',
    ],
  },
  {
    id: 'bio-dna-replication',
    subjectId: 'biology',
    chapterKm: 'ជំពូកទី១៖ ADN · មេរៀនទី៣',
    chapterEn: 'DNA Genetics · Lesson 3',
    titleKm: 'ស្វ័យតម្រូវ ADN ចំនួន $n$ លើក ($2^n - 1$)',
    titleEn: 'DNA Replication Cycles & Free Nucleotides',
    sourceFileName: 'Biology_558928dc.pdf',
    sourceFileUrl: '/assets/aistudio/Biology_558928dc.pdf',
    sourcePages: 'pp. 4–5 & 38–83',
    isStem: true,
    overviewKm:
      'ដកស្រង់ពី Biology_558928dc.pdf (ទំព័រ ៤–៥ & ៣៨–៨៣)៖ ចំនួន ADN កូន $2^n$, នុយក្លេអូទីតសេរីត្រូវការពីមជ្ឈដ្ឋាន $M(2^n-1)$ និងសម្ព័ន្ធអ៊ីដ្រូសែនផ្តាច់-កកើតថ្មី។',
    overviewEn:
      'Verified from Biology_558928dc.pdf (pp. 4–5 & 38–83): Semi-conservative DNA replication $2^n$ daughter helices, free nucleotides $M(2^n-1)$, and H-bond turnover.',
    sourceAnomalies: [
      'Source PDF p.3 OCR printed "n/2" where image screenshot clearly shows $2^n$ for daughter hydrogen bonds.',
      'Source PDF p.4 prints "$A\'=T\'=2^n-1$" omitting parent multiplier "$A\\times$"; clarified as $A\' = A(2^n - 1)$.',
    ],
    formulas: [
      {
        id: 'bio-f-dna3',
        nameKm: 'ស្វ័យតម្រូវ ADN ចំនួន $n$ លើក (នុយក្លេអូទីតសេរី)',
        nameEn: 'DNA Replication ($n$ Cycles) & Free Nucleotides',
        expression: '$$\\text{Daughter DNA} = 2^n, \\qquad \\text{New Strands Factor} = 2^n - 1, \\qquad M\' = M(2^n - 1), \\qquad A\' = A(2^n - 1), \\qquad C\' = C(2^n - 1)$$',
        explanationKm:
          'សម្ព័ន្ធអ៊ីដ្រូសែនសរុបកូន $= L_H \\times 2^n$; សម្ព័ន្ធអ៊ីដ្រូសែនបង្កើតថ្មី $= L_H(2^n - 1)$។',
        explanationEn:
          'After $n$ semi-conservative cycles, daughter helices $= 2^n$ and free nucleotides consumed scale by $(2^n - 1)$.',
        sourcePage: 'Biology_558928dc.pdf pp. 3–4',
        directExercise: {
          id: 'bio-f-dna3-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ នុយក្លេអូទីតសេរីក្រោយស្វ័យតម្រូវ $n$ ដង',
          titleEn: 'Direct Application: Free Nucleotides Needed in 3 Cycles',
          promptKm: 'ADN មួយមាន $A = 480,\\; C = 720$ ធ្វើស្វ័យតម្រូវ $n = 3$ ដង។ គណនា $A\'$ និង $C\'$ ដែលត្រូវការពីមជ្ឈដ្ឋាន។',
          promptEn: 'A DNA molecule with $A=480, C=720$ replicates $n=3$ times. Compute free $A\'$ and $C\'$ consumed.',
          stepsKm: [
            '$2^3 - 1 = 7$។',
            '$A\' = 480\\times 7 = 3360$; $C\' = 720\\times 7 = 5040$។',
          ],
          stepsEn: [
            '$A\' = 480(2^3-1) = 3360$; $C\' = 720(7) = 5040$.',
          ],
          answerKm: '$A\' = 3360,\\; C\' = 5040$',
          answerEn: '$A\' = 3360,\\; C\' = 5040$',
          difficulty: 'Easy',
          sourcePage: 'Biology_558928dc.pdf p. 42',
          isOriginalFromPdf: true,
        },
        criticalExercise: {
          id: 'bio-f-dna3-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ រកចំនួនដង $n$ ពីសម្ព័ន្ធអ៊ីដ្រូសែនសរុបកើតថ្មី',
          titleEn: 'Critical Thinking: Solving $n$ via Newly Formed H-Bonds',
          promptKm: 'ADN មួយមាន $M = 2000$ និង $A = 400$ ស្វ័យតម្រូវ $n$ លើកជាប់ៗគ្នា ដោយត្រូវការសម្ព័ន្ធអ៊ីដ្រូសែនបង្កើតថ្មីសរុប $39\\,000$ សម្ព័ន្ធ។ រកចំនួនដង $n$។',
          promptEn: 'A DNA molecule with $M = 2000$ and $A = 400$ replicates $n$ times, forming $39\\,000$ new hydrogen bonds in daughter helices. Find $n$.',
          stepsKm: [
            'រក $C = 1000 - 400 = 600 \\implies L_H = 2(400) + 3(600) = 2600$ សម្ព័ន្ធ។',
            'សម្ព័ន្ធអ៊ីដ្រូសែនបង្កើតថ្មី $= L_H(2^n - 1) = 39000 \\implies 2^n - 1 = \\frac{39000}{2600} = 15$។',
            '$2^n = 16 \\implies n = 4$ លើក។',
          ],
          stepsEn: [
            '$C = 600 \\implies L_H = 2600$.',
            '$2^n - 1 = 39000 / 2600 = 15 \\implies 2^n = 16 \\implies n = 4$.',
          ],
          answerKm: '$n = 4$',
          answerEn: '$n = 4$',
          difficulty: 'Hard',
          sourcePage: 'BACII Replication Twist',
          isOriginalFromPdf: false,
        },
      },
      {
        id: 'bio-f-arnm-protein',
        nameKm: 'ការចម្លងក្រម ARNm និងការបកប្រែក្រមប្រូតេអ៊ីន (Supplementary BACII)',
        nameEn: 'Transcription (mRNA) & Translation (Polypeptide Chain)',
        expression: '$$N_{\\text{ARNm}} = \\frac{M}{2}, \\qquad N_{\\text{codon}} = \\frac{N_{\\text{ARNm}}}{3} = \\frac{M}{6}, \\qquad N_{\\text{AA}} = \\frac{M}{6} - 1, \\qquad L_{\\text{peptide}} = \\frac{M}{6} - 2$$',
        explanationKm:
          'លើ ARNm មាន $rA, rU, rC, rG$ ($A_1=rU,\\; T_1=rA,\\; C_1=rG,\\; G_1=rC$ បើច្រវាក់ទី១ ជាច្រវាក់ពុម្ព)។ កូដុងបញ្ចប់ (UAA, UAG, UGA) មិនបកប្រែជាអាស៊ីតអាមីណេទេ ទើបដក $1$ (ឬដក $2$ បើដកទាំងកូដុងផ្ដើម AUG ក្នុងខ្សែប៉ូលីប៉ិបទីតចាស់)។',
        explanationEn:
          'In mRNA synthesis from the DNA template strand: $A=rU+rA,\\; C=rG+rC$. Total stop-free amino acids $= M/6 - 1$; peptide bonds formed $= N_{\\text{AA}} - 1$.',
        sourcePage: 'MoEYS Grade 12 Biology Curriculum Supplement',
        directExercise: {
          id: 'bio-f-arnm-dir',
          titleKm: 'លំហាត់អនុវត្តផ្ទាល់៖ គណនាចំនួនអាស៊ីតអាមីណេពី ADN',
          titleEn: 'Direct Application: DNA Length to Polypeptide Amino Acids',
          promptKm: 'សែនមួយមានប្រវែង $l = 510\\;\\text{nm}$ ចម្លងក្រមបង្កើត ARNm $1$ ម៉ូលេគុល។ គណនាចំនួនរីបូនុយក្លេអូទីត ARNm, ចំនួនកូដុង និងចំនួនអាស៊ីតអាមីណេក្នុងខ្សែប៉ូលីប៉ិបទីត។',
          promptEn: 'A gene of length $510\\;\\text{nm}$ is transcribed into mRNA. Find mRNA nucleotides, total codons, and amino acids synthesized.',
          stepsKm: [
            '$M = \\frac{2\\times 510}{0.34} = 3000$ នុយក្លេអូទីត $\\implies N_{\\text{ARNm}} = \\frac{3000}{2} = 1500$។',
            'ចំនួនកូដុង $= \\frac{1500}{3} = 500$ កូដុង។',
            'ចំនួនអាស៊ីតអាមីណេ (ដកកូដុងបញ្ចប់ ១) $= 500 - 1 = 499$ អាស៊ីតអាមីណេ (សម្ព័ន្ធប៉ិបទីត $= 498$)។',
          ],
          stepsEn: [
            '$M = 3000 \\implies N_{\\text{mRNA}} = 1500 \\implies 500$ codons $\\implies 499$ amino acids.',
          ],
          answerKm: '$N_{\\text{ARNm}} = 1500$, $500$ កូដុង, $499$ អាស៊ីតអាមីណេ',
          answerEn: '$1500$ nt, $500$ codons, $499$ amino acids',
          difficulty: 'Medium',
          sourcePage: 'MoEYS BACII Genetics Standard',
          isOriginalFromPdf: false,
        },
        criticalExercise: {
          id: 'bio-f-arnm-crit',
          titleKm: 'លំហាត់ត្រិះរិះវិភាគ៖ ស្វ័យតម្រូវ ADN + ចម្លងក្រម ARNm $k$ ដង',
          titleEn: 'Critical Thinking: Free Ribonucleotides Across $k$ Transcriptions',
          promptKm: 'ADN មួយមាន $A=600, C=900$។ ច្រវាក់ទី១ មាន $T_1 = 250, G_1 = 400$ ដើរតួជាច្រវាក់ពុម្ពចម្លងក្រមបង្កើត ARNm ចំនួន $k = 5$ ម៉ូលេគុល។ គណនាចំនួន $rA, rU, rC, rG$ សរុបដែលត្រូវការ។',
          promptEn: 'A DNA ($A=600, C=900$) uses Strand 1 ($T_1=250, G_1=400$) as template for $5$ rounds of transcription. Find total free $rA, rU, rC, rG$ needed.',
          stepsKm: [
            'រកបាសសេសលើច្រវាក់ទី១៖ $A_1 = 600 - 250 = 350$, $C_1 = 900 - 400 = 500$។',
            '១ ម៉ូលេគុល ARNm: $rA = T_1 = 250,\\; rU = A_1 = 350,\\; rC = G_1 = 400,\\; rG = C_1 = 500$។',
            'សម្រាប់ $k = 5$ ម៉ូលេគុល៖ $rA_{\\text{total}} = 1250,\\; rU_{\\text{total}} = 1750,\\; rC_{\\text{total}} = 2000,\\; rG_{\\text{total}} = 2500$។',
          ],
          stepsEn: [
            'Strand 1 has $A_1=350, C_1=500$. One mRNA has $rA=250, rU=350, rC=400, rG=500$. Multiply by $5$.',
          ],
          answerKm: '$rA=1250,\\; rU=1750,\\; rC=2000,\\; rG=2500$',
          answerEn: '$rA=1250,\\; rU=1750,\\; rC=2000,\\; rG=2500$',
          difficulty: 'Hard',
          sourcePage: 'BACII Transcription Calculation',
          isOriginalFromPdf: false,
        },
      },
    ],
    summaryNotes: [
      {
        id: 'bio-sn-3',
        headingKm: 'បន្ថែមក្រៅ PDF៖ ច្បាប់ Mendel & មីតូស/មេយ៉ូស (បាក់ឌុប MoEYS)',
        headingEn: 'Supplementary Grade 12 BACII: Mendel Ratios & Cell Division',
        pointsKm: [
          'បង្កាត់ឯកលក្ខណៈ ($Aa \\times Aa$)៖ សមាមាត្រសេណូទីប $1:2:1$, ផេណូទីប $3:1$; បង្កាត់តេស្ត ($Aa \\times aa$) បាន $1:1$។',
          'បង្កាត់ទ្វេលក្ខណៈ ($AaBb \\times AaBb$)៖ សមាមាត្រផេណូទីប $9:3:3:1$។',
          'មីតូស ($1$ ដង) បង្កើតកោសិកាកូន $2^k$ រក្សា $2n$; មេយ៉ូសបង្កើតកាម៉ែត $n$ ($4$ កាម៉ែតក្នុងកោសិកាបន្តពូជឈ្មោល, $1$ អូវុល + $3$ គ្លោប៊ុលប៉ូលែក្នុងញី)។',
        ],
        pointsEn: [
          'Monohybrid $Aa \\times Aa$: $3:1$ phenotype; Dihybrid $AaBb \\times AaBb$: $9:3:3:1$.',
          'Mitosis preserves $2n$ across $2^k$ daughter cells; Meiosis halves chromosome number to $n$.',
        ],
      },
    ],
    tipsAndTricksKm: [
      'ប្រយ័ត្នសំណួរស្វ័យតម្រូវ ADN៖ "បង្កើតថ្មីសុទ្ធសាធ" ($2^n - 2$) ខុសពី "ត្រូវការពីមជ្ឈដ្ឋាន" ($2^n - 1$)! មើលពាក្យបច្ចេកទេសឱ្យច្បាស់។',
    ],
    tipsAndTricksEn: [
      'Careful wording: daughter helices built ONLY of new strands $= 2^n - 2$, whereas total free nucleotides consumed $= M(2^n - 1)$.',
    ],
  },
];

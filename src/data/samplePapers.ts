import { PaperMetadata } from '../types';

export const SAMPLE_PAPERS: PaperMetadata[] = [
  {
    id: 'paper-ssc-cgl-2024',
    fileName: 'SSC_CGL_Tier1_2024_Shift1_Solved.pdf',
    examName: 'SSC CGL Tier-1 2024',
    year: '2024',
    shiftSet: 'Shift 1 / Set A',
    totalQuestionsDetected: 12,
    extractedCount: 12,
    uploadDate: '2026-08-08',
    status: 'In Review',
    questions: [
      // --- SECTION 1: General Intelligence & Reasoning ---
      {
        id: 'q1',
        qNo: 1,
        section: 'General Intelligence & Reasoning',
        sectionHindi: 'सामान्य बुद्धि एवं तर्कशक्ति',
        topic: 'Analogy',
        topicHindi: 'सादृश्यता',
        hasImage: false,
        imageTag: '',
        questionEng: 'Select the option that is related to the third word in the same way as the second word is related to the first word.\nThermometer : Temperature :: Hygrometer : ?',
        questionHin: 'उस विकल्प का चयन करें जो तीसरे शब्द से उसी प्रकार संबंधित है जैसे दूसरा शब्द पहले शब्द से संबंधित है।\nथर्मामीटर : तापमान :: हाइग्रोमीटर : ?',
        optionsEng: {
          a: 'Atmospheric Pressure',
          b: 'Humidity',
          c: 'Wind Velocity',
          d: 'Density'
        },
        optionsHin: {
          a: 'वायुमंडलीय दबाव',
          b: 'आर्द्रता',
          c: 'वायु वेग',
          d: 'घनत्व'
        },
        solutionEng: 'Step 1: Identify relationship: Thermometer is an instrument used to measure Temperature.\nStep 2: Apply logic: Similarly, Hygrometer is an instrument used to measure Humidity in the air.\nStep 3: Therefore, the missing term is Humidity.',
        solutionHin: 'चरण 1: संबंध पहचानें: थर्मामीटर का उपयोग तापमान मापने के लिए किया जाता है।\nचरण 2: तर्क लागू करें: इसी प्रकार, हाइग्रोमीटर का उपयोग हवा में आर्द्रता मापने के लिए किया जाता है।\nचरण 3: इसलिए, लुप्त पद आर्द्रता है।',
        correctOption: 'b',
        correctOptionValueEng: 'Humidity',
        correctOptionValueHin: 'आर्द्रता',
        hasDiscrepancy: false,
        isApproved: true
      },
      {
        id: 'q2',
        qNo: 2,
        section: 'General Intelligence & Reasoning',
        sectionHindi: 'सामान्य बुद्धि एवं तर्कशक्ति',
        topic: 'Series & Pattern',
        topicHindi: 'श्रृंखला एवं पैटर्न',
        hasImage: true,
        imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=60',
        extractedImageSource: 'Extracted PDF Embedded Image (Page 1)',
        svgContent: `<svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto font-sans"><rect width="240" height="120" fill="#f8fafc" rx="8"/><g stroke="#4338ca" stroke-width="2" fill="none"><rect x="15" y="20" width="55" height="55" rx="4"/><polygon points="20,25 65,25 42.5,70" fill="#6366f1" opacity="0.8"/><text x="42.5" y="95" font-size="11" text-anchor="middle" fill="#1e293b" font-weight="bold">Step 1</text><rect x="92" y="20" width="55" height="55" rx="4"/><polygon points="142,25 142,70 97,47.5" fill="#6366f1" opacity="0.8"/><text x="119.5" y="95" font-size="11" text-anchor="middle" fill="#1e293b" font-weight="bold">Step 2</text><rect x="170" y="20" width="55" height="55" rx="4"/><text x="197.5" y="52" font-size="20" font-weight="bold" text-anchor="middle" fill="#4338ca">?</text><text x="197.5" y="95" font-size="11" text-anchor="middle" fill="#1e293b" font-weight="bold">Step 3</text></g></svg>`,
        imageDescription: '3x3 grid rotation figure showing clockwise 90 degree rotation of a shaded triangle in a square box across consecutive steps Q1 -> Q2 -> Q3.',
        imageTag: '[Image/Figure from Source PDF — See Question Q02 in original document]',
        questionEng: 'Select the figure from among the given options that can replace the question mark (?) in the following series.\n[Image/Figure from Source PDF — See Question Q02 in original document]',
        questionHin: 'निम्नलिखित श्रृंखला में प्रश्न चिह्न (?) को प्रतिस्थापित कर सकने वाली आकृति का चयन दिए गए विकल्पों में से करें।\n[Image/Figure from Source PDF — See Question Q02 in original document]',
        optionsEng: {
          a: 'Figure A (Shaded triangle pointing North-East)',
          b: 'Figure B (Shaded triangle pointing South-East)',
          c: 'Figure C (Shaded triangle pointing South-West)',
          d: 'Figure D (Shaded triangle pointing North-West)'
        },
        optionsHin: {
          a: 'आकृति A (उत्तर-पूर्व की ओर इशारा करता हुआ छायांकित त्रिभुज)',
          b: 'आकृति B (दक्षिण-पूर्व की ओर इशारा करता हुआ छायांकित त्रिभुज)',
          c: 'आकृति C (दक्षिण-पश्चिम की ओर इशारा करता हुआ छायांकित त्रिभुज)',
          d: 'आकृति D (उत्तर-पश्चिम की ओर इशारा करता हुआ छायांकित त्रिभुज)'
        },
        solutionEng: 'Step 1: Observe visual rotation: The shaded triangle inside the box rotates 90 degrees clockwise in each step.\nStep 2: Step 1 (North) -> Step 2 (East) -> Step 3 (South) -> Step 4 must point West/South-West.\nStep 3: Option C correctly matches the 270 degree / 90 degree clockwise progression.',
        solutionHin: 'चरण 1: दृश्य घूर्णन का निरीक्षण करें: बॉक्स के अंदर छायांकित त्रिभुज प्रत्येक चरण में 90 डिग्री दक्षिणावर्त घूमता है।\nचरण 2: चरण 1 (उत्तर) -> चरण 2 (पूर्व) -> चरण 3 (दक्षिण) -> चरण 4 पश्चिम/दक्षिण-पश्चिम की ओर होना चाहिए।\nचरण 3: विकल्प C 90 डिग्री दक्षिणावर्त प्रगति से पूरी तरह मेल खाता है।',
        correctOption: 'c',
        correctOptionValueEng: 'Figure C',
        correctOptionValueHin: 'आकृति C',
        hasDiscrepancy: false,
        isApproved: false
      },
      {
        id: 'q3',
        qNo: 3,
        section: 'General Intelligence & Reasoning',
        sectionHindi: 'सामान्य बुद्धि एवं तर्कशक्ति',
        topic: 'Coding-Decoding',
        topicHindi: 'कोडिंग-डिकोडिंग',
        hasImage: false,
        imageTag: '',
        questionEng: 'In a certain code language, "STATION" is coded as "UVCVKQP". How will "TRAIN" be written in that code language?',
        questionHin: 'एक निश्चित कूट भाषा में, "STATION" को "UVCVKQP" के रूप में कोडित किया जाता है। उसी कूट भाषा में "TRAIN" को कैसे लिखा जाएगा?',
        optionsEng: {
          a: 'VTCKP',
          b: 'VTCKR',
          c: 'WUDKP',
          d: 'VUCKQ'
        },
        optionsHin: {
          a: 'VTCKP',
          b: 'VTCKR',
          c: 'WUDKP',
          d: 'VUCKQ'
        },
        solutionEng: 'Step 1: Identify pattern: S (+2) -> U, T (+2) -> V, A (+2) -> C, T (+2) -> V, I (+2) -> K, O (+2) -> Q, N (+2) -> P.\nStep 2: Apply (+2) to TRAIN:\n  T + 2 = V\n  R + 2 = T\n  A + 2 = C\n  I + 2 = K\n  N + 2 = P\nStep 3: Resulting word = VTCKP.',
        solutionHin: 'चरण 1: पैटर्न पहचानें: प्रत्येक अक्षर में +2 जोड़ा गया है।\n  S + 2 = U, T + 2 = V, A + 2 = C, T + 2 = V, I + 2 = K, O + 2 = Q, N + 2 = P.\nचरण 2: TRAIN पर लागू करें:\n  T (+2) = V, R (+2) = T, A (+2) = C, I (+2) = K, N (+2) = P.\nचरण 3: परिणामी शब्द = VTCKP।',
        correctOption: 'a',
        correctOptionValueEng: 'VTCKP',
        correctOptionValueHin: 'VTCKP',
        hasDiscrepancy: false,
        isApproved: true
      },

      // --- SECTION 2: General Awareness ---
      {
        id: 'q4',
        qNo: 4,
        section: 'General Awareness',
        sectionHindi: 'सामान्य जागरूकता',
        topic: 'Indian Constitution',
        topicHindi: 'भारतीय संविधान',
        hasImage: false,
        imageTag: '',
        questionEng: 'Which Article of the Constitution of India guarantees the Right to Equality before Law to all citizens?',
        questionHin: 'भारत के संविधान का कौन सा अनुच्छेद सभी नागरिकों को कानून के समक्ष समानता के अधिकार की गारंटी देता है?',
        optionsEng: {
          a: 'Article 14',
          b: 'Article 19',
          c: 'Article 21',
          d: 'Article 32'
        },
        optionsHin: {
          a: 'अनुच्छेद 14',
          b: 'अनुच्छेद 19',
          c: 'अनुच्छेद 21',
          d: 'अनुच्छेद 32'
        },
        solutionEng: 'Step 1: Fact check: Fundamental Rights are enshrined in Part III of the Indian Constitution.\nStep 2: Article 14 states that the State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.\nStep 3: Article 19 deals with Freedom of Speech, Article 21 with Protection of Life and Personal Liberty, and Article 32 with Constitutional Remedies.',
        solutionHin: 'चरण 1: तथ्य जाँच: मौलिक अधिकार भारतीय संविधान के भाग III में निहित हैं।\nचरण 2: अनुच्छेद 14 यह प्रावधान करता है कि राज्य भारत के राज्यक्षेत्र में किसी व्यक्ति को विधि के समक्ष समता से या विधियों के समान संरक्षण से वंचित नहीं करेगा।\nचरण 3: अनुच्छेद 19 वाक् स्वतंत्रता, अनुच्छेद 21 प्राण एवं दैहिक स्वतंत्रता, और अनुच्छेद 32 संवैधानिक उपचारों से संबंधित है।',
        correctOption: 'a',
        correctOptionValueEng: 'Article 14',
        correctOptionValueHin: 'अनुच्छेद 14',
        hasDiscrepancy: false,
        isApproved: true
      },
      {
        id: 'q5',
        qNo: 5,
        section: 'General Awareness',
        sectionHindi: 'सामान्य जागरूकता',
        topic: 'Indian History',
        topicHindi: 'भारतीय इतिहास',
        hasImage: false,
        imageTag: '',
        questionEng: 'Who among the following founded the Brahmo Samaj in 1828 at Kolkata?',
        questionHin: 'निम्नलिखित में से किसने 1828 में कोलकाता में ब्रह्म समाज की स्थापना की थी?',
        optionsEng: {
          a: 'Swami Dayananda Saraswati',
          b: 'Raja Ram Mohan Roy',
          c: 'Swami Vivekananda',
          d: 'Ishwar Chandra Vidyasagar'
        },
        optionsHin: {
          a: 'स्वामी दयानंद सरस्वती',
          b: 'राजा राम मोहन राय',
          c: 'स्वामी विवेकानंद',
          d: 'ईश्वर चंद्र विद्यासागर'
        },
        solutionEng: 'Step 1: Brahmo Samaj was a monotheistic reformist movement of Hindu religion founded in 1828 in Kolkata.\nStep 2: It was established by Raja Ram Mohan Roy along with Debendranath Tagore.\nStep 3: Hence, option (b) is the correct answer.',
        solutionHin: 'चरण 1: ब्रह्म समाज 1828 में कोलकाता में स्थापित हिंदू धर्म का एक एकेश्वरवादी सुधारवादी आंदोलन था।\nचरण 2: इसकी स्थापना राजा राम मोहन राय ने देबेंद्रनाथ टैगोर के साथ मिलकर की थी।\nचरण 3: अतः विकल्प (b) सही उत्तर है।',
        correctOption: 'b',
        correctOptionValueEng: 'Raja Ram Mohan Roy',
        correctOptionValueHin: 'राजा राम मोहन राय',
        hasDiscrepancy: false,
        isApproved: true
      },
      {
        id: 'q6',
        qNo: 6,
        section: 'General Awareness',
        sectionHindi: 'सामान्य जागरूकता',
        topic: 'General Science',
        topicHindi: 'सामान्य विज्ञान',
        hasImage: false,
        imageTag: '',
        questionEng: 'What is the SI unit of Electrical Resistance?',
        questionHin: 'विद्युत प्रतिरोध का SI मात्रक क्या है?',
        optionsEng: {
          a: 'Volt',
          b: 'Ampere',
          c: 'Ohm',
          d: 'Watt'
        },
        optionsHin: {
          a: 'वोल्ट',
          b: 'एम्पीयर',
          c: 'ओम',
          d: 'वाट'
        },
        solutionEng: 'Step 1: According to Ohm\'s law, V = I * R, so R = V / I.\nStep 2: The SI unit of electrical resistance is Ohm (represented by Greek letter Ω).\nStep 3: Volt is unit of potential difference, Ampere is electric current, Watt is power.',
        solutionHin: 'चरण 1: ओम के नियम के अनुसार, V = I * R, अतः R = V / I।\nचरण 2: विद्युत प्रतिरोध का SI मात्रक ओम (ग्रीक अक्षर Ω द्वारा दर्शाया गया) है।\nचरण 3: वोल्ट विभवांतर का, एम्पीयर विद्युत धारा का, और वाट शक्ति का मात्रक है।',
        correctOption: 'c',
        correctOptionValueEng: 'Ohm',
        correctOptionValueHin: 'ओम',
        hasDiscrepancy: false,
        isApproved: true
      },

      // --- SECTION 3: Quantitative Aptitude ---
      {
        id: 'q7',
        qNo: 7,
        section: 'Quantitative Aptitude',
        sectionHindi: 'संख्यात्मक अभियोग्यता',
        topic: 'Percentage & Profit Loss',
        topicHindi: 'प्रतिशतता एवं लाभ-हानि',
        hasImage: false,
        imageTag: '',
        questionEng: 'A trader buys an article for ₹800 and marks its price 25% above the cost price. If he allows a discount of 10% on the marked price, find his net profit percentage.',
        questionHin: 'एक व्यापारी एक वस्तु को ₹800 में खरीदता है और उसका मूल्य क्रय मूल्य से 25% अधिक अंकित करता है। यदि वह अंकित मूल्य पर 10% की छूट देता है, तो उसका शुद्ध लाभ प्रतिशत ज्ञात कीजिए।',
        optionsEng: {
          a: '12.5%',
          b: '15%',
          c: '10%',
          d: '18%'
        },
        optionsHin: {
          a: '12.5%',
          b: '15%',
          c: '10%',
          d: '18%'
        },
        solutionEng: 'Step 1: Cost Price (CP) = ₹800.\nStep 2: Marked Price (MP) = 800 + (25% of 800) = 800 + 200 = ₹1000.\nStep 3: Selling Price (SP) = MP - (10% discount on MP) = 1000 - 100 = ₹900.\nStep 4: Net Profit = SP - CP = 900 - 800 = ₹100.\nStep 5: Net Profit % = (Profit / CP) * 100 = (100 / 800) * 100 = 12.5%.\nCorrect Option: (a) 12.5%',
        solutionHin: 'चरण 1: क्रय मूल्य (CP) = ₹800।\nचरण 2: अंकित मूल्य (MP) = 800 + (800 का 25%) = 800 + 200 = ₹1000।\nचरण 3: विक्रय मूल्य (SP) = MP - (MP पर 10% छूट) = 1000 - 100 = ₹900।\nचरण 4: शुद्ध लाभ = SP - CP = 900 - 800 = ₹100।\nचरण 5: लाभ % = (लाभ / CP) * 100 = (100 / 800) * 100 = 12.5%।\nसही विकल्प: (a) 12.5%',
        correctOption: 'a',
        correctOptionValueEng: '12.5%',
        correctOptionValueHin: '12.5%',
        hasDiscrepancy: false,
        isApproved: true
      },
      {
        id: 'q8',
        qNo: 8,
        section: 'Quantitative Aptitude',
        sectionHindi: 'संख्यात्मक अभियोग्यता',
        topic: 'Geometry',
        topicHindi: 'ज्यामिति',
        hasImage: true,
        imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&auto=format&fit=crop&q=60',
        imageDescription: 'Circle geometry diagram showing triangle ABC inscribed inside a circle with center O, where chord BC passes through center O and angle BAC is measured.',
        imageTag: '[Image/Figure from Source PDF — See Question Q08 in original document]',
        questionEng: 'In the given figure, a triangle ABC is inscribed in a circle with center O. If BC is the diameter of the circle and angle ABC = 35°, find the measure of angle ACB.\n[Image/Figure from Source PDF — See Question Q08 in original document]',
        questionHin: 'दी गई आकृति में, केंद्र O वाले एक वृत्त में त्रिभुज ABC उत्कीर्ण है। यदि BC वृत्त का व्यास है तथा कोण ABC = 35° है, तो कोण ACB का मान ज्ञात कीजिए।\n[Image/Figure from Source PDF — See Question Q08 in original document]',
        optionsEng: {
          a: '45°',
          b: '55°',
          c: '65°',
          d: '50°'
        },
        optionsHin: {
          a: '45°',
          b: '55°',
          c: '65°',
          d: '50°'
        },
        solutionEng: 'Step 1: Theorem: Angle subtended by a diameter in a semicircle is a right angle (90°).\nStep 2: Since BC is diameter, angle BAC = 90°.\nStep 3: In ΔABC, sum of angles = 180°.\n  ∠BAC + ∠ABC + ∠ACB = 180°\n  90° + 35° + ∠ACB = 180°\n  125° + ∠ACB = 180°\n  ∠ACB = 180° - 125° = 55°.\nCorrect Option: (b) 55°',
        solutionHin: 'चरण 1: प्रमेय: अर्धवृत्त में व्यास द्वारा अंतरित कोण समकोण (90°) होता है।\nचरण 2: चूंकि BC व्यास है, अतः कोण BAC = 90°।\nचरण 3: ΔABC में, कोणों का योग = 180°।\n  ∠BAC + ∠ABC + ∠ACB = 180°\n  90° + 35° + ∠ACB = 180°\n  125° + ∠ACB = 180°\n  ∠ACB = 180° - 125° = 55°।\nसही विकल्प: (b) 55°',
        correctOption: 'b',
        correctOptionValueEng: '55°',
        correctOptionValueHin: '55°',
        hasDiscrepancy: false,
        isApproved: false
      },
      {
        id: 'q9',
        qNo: 9,
        section: 'Quantitative Aptitude',
        sectionHindi: 'संख्यात्मक अभियोग्यता',
        topic: 'Time & Work',
        topicHindi: 'समय और कार्य',
        hasImage: false,
        imageTag: '',
        questionEng: 'A can complete a piece of work in 12 days and B can complete the same work in 18 days. If they work together for 4 days, what fraction of the work is left?',
        questionHin: 'A किसी कार्य को 12 दिनों में पूरा कर सकता है तथा B उसी कार्य को 18 दिनों में पूरा कर सकता है। यदि वे 4 दिनों तक एक साथ कार्य करते हैं, तो कार्य का कितना भाग शेष रह जाएगा?',
        optionsEng: {
          a: '4/9',
          b: '5/9',
          c: '1/3',
          d: '2/9'
        },
        optionsHin: {
          a: '4/9',
          b: '5/9',
          c: '1/3',
          d: '2/9'
        },
        solutionEng: 'Step 1: Total work = LCM(12, 18) = 36 units.\nStep 2: Efficiency of A = 36 / 12 = 3 units/day.\nStep 3: Efficiency of B = 36 / 18 = 2 units/day.\nStep 4: Combined efficiency (A + B) = 3 + 2 = 5 units/day.\nStep 5: Work done in 4 days = 4 * 5 = 20 units.\nStep 6: Remaining work = 36 - 20 = 16 units.\nStep 7: Fraction of work left = 16 / 36 = 4/9.\n\n[DISCREPANCY ALERT: Source paper marks (b) 5/9, but correct mathematical answer is (a) 4/9. Reason: Source paper calculated work done fraction (20/36 = 5/9) instead of remaining work fraction (16/36 = 4/9).]',
        solutionHin: 'चरण 1: कुल कार्य = एलसीएम(12, 18) = 36 इकाई।\nचरण 2: A की कार्यक्षमता = 36 / 12 = 3 इकाई/दिन।\nचरण 3: B की कार्यक्षमता = 36 / 18 = 2 इकाई/दिन।\nचरण 4: संयुक्त क्षमता (A + B) = 3 + 2 = 5 इकाई/दिन।\nचरण 5: 4 दिनों में किया गया कार्य = 4 * 5 = 20 इकाई।\nचरण 6: शेष कार्य = 36 - 20 = 16 इकाई।\nचरण 7: शेष कार्य का भाग = 16 / 36 = 4/9।\n\n[DISCREPANCY ALERT: Source paper marks (b) 5/9, but correct mathematical answer is (a) 4/9. Reason: Source paper calculated work done fraction (20/36 = 5/9) instead of remaining work fraction (16/36 = 4/9).]',
        correctOption: 'a',
        correctOptionValueEng: '4/9',
        correctOptionValueHin: '4/9',
        hasDiscrepancy: true,
        discrepancyAlert: '[DISCREPANCY ALERT: Source paper marks (b) 5/9, but correct mathematical answer is (a) 4/9. Reason: Source paper mistakenly calculated work done fraction (20/36 = 5/9) instead of remaining work fraction (16/36 = 4/9).]',
        isApproved: false
      },

      // --- SECTION 4: English Comprehension ---
      {
        id: 'q10',
        qNo: 10,
        section: 'English Comprehension',
        sectionHindi: 'अंग्रेजी भाषा / समझ',
        topic: 'Vocabulary',
        topicHindi: 'शब्दावली',
        hasImage: false,
        imageTag: '',
        questionEng: 'Select the most appropriate ANTONYM of the given word.\nMANDATORY',
        questionHin: 'दिए गए शब्द का सबसे उपयुक्त विलोम शब्द (ANTONYM) चुनें।\nMANDATORY',
        optionsEng: {
          a: 'Compulsory',
          b: 'Optional',
          c: 'Imperative',
          d: 'Binding'
        },
        optionsHin: {
          a: 'अनिवार्य (Compulsory)',
          b: 'वैकल्पिक (Optional)',
          c: 'अत्यावश्यक (Imperative)',
          d: 'बाध्यकारी (Binding)'
        },
        solutionEng: 'Step 1: Word meaning: "MANDATORY" means required by law or rules; compulsory.\nStep 2: Antonym definition: Opposite of required is available by choice.\nStep 3: "Optional" means left to choice; not required.\nStep 4: Options (a), (c), and (d) are synonyms of Mandatory.',
        solutionHin: 'चरण 1: शब्द का अर्थ: "MANDATORY" का अर्थ है नियम या कानून द्वारा अनिवार्य।\nचरण 2: विलोम शब्द परिभाषा: अनिवार्य का विपरीत स्वेच्छा या विकल्प है।\nचरण 3: "Optional" का अर्थ है ऐच्छिक या वैकल्पिक।\nचरण 4: विकल्प (a), (c) तथा (d) Mandatory के पर्यायवाची हैं।',
        correctOption: 'b',
        correctOptionValueEng: 'Optional',
        correctOptionValueHin: 'वैकल्पिक (Optional)',
        hasDiscrepancy: false,
        isApproved: true
      },
      {
        id: 'q11',
        qNo: 11,
        section: 'English Comprehension',
        sectionHindi: 'अंग्रेजी भाषा / समझ',
        topic: 'Grammar & Error Spotting',
        topicHindi: 'व्याकरण और त्रुटि पहचान',
        hasImage: false,
        imageTag: '',
        questionEng: 'Identify the segment in the sentence which contains a grammatical error.\n"Neither Ramesh nor his friends was present at the annual celebration function yesterday."',
        questionHin: 'वाक्य के उस भाग की पहचान करें जिसमें व्याकरण संबंधी त्रुटि है।\n"Neither Ramesh nor his friends was present at the annual celebration function yesterday."',
        optionsEng: {
          a: 'Neither Ramesh nor',
          b: 'his friends was present',
          c: 'at the annual celebration',
          d: 'function yesterday'
        },
        optionsHin: {
          a: 'Neither Ramesh nor',
          b: 'his friends was present',
          c: 'at the annual celebration',
          d: 'function yesterday'
        },
        solutionEng: 'Step 1: Rule: When two subjects are connected by "Neither... nor", the verb agrees with the subject closest to it.\nStep 2: Here, the closer subject is "his friends" (plural).\nStep 3: Plural subject requires plural verb "were" instead of singular verb "was".\nStep 4: Correct sentence: "Neither Ramesh nor his friends were present..."',
        solutionHin: 'चरण 1: नियम: जब दो विषयों को "Neither... nor" से जोड़ा जाता है, तो क्रिया उसके निकटतम विषय (Subject) के अनुसार होती है।\nचरण 2: यहाँ, निकटतम विषय "his friends" (बहुवचन) है।\nचरण 3: बहुवचन विषय के लिए एकवचन क्रिया "was" के स्थान पर बहुवचन क्रिया "were" का प्रयोग होना चाहिए।\nचरण 4: शुद्ध वाक्य: "Neither Ramesh nor his friends were present..."',
        correctOption: 'b',
        correctOptionValueEng: 'his friends was present (Correction: were present)',
        correctOptionValueHin: 'his friends was present (सुधार: were present)',
        hasDiscrepancy: false,
        isApproved: true
      },
      {
        id: 'q12',
        qNo: 12,
        section: 'English Comprehension',
        sectionHindi: 'अंग्रेजी भाषा / समझ',
        topic: 'Reading Comprehension',
        topicHindi: 'अपठित गद्यांश',
        hasImage: false,
        imageTag: '',
        questionEng: 'Read the passage below and answer the question:\n"Renewable energy sources like solar and wind power are rapidly reshaping the global energy grid. Unlike fossil fuels, they produce zero direct carbon emissions during operation. However, grid integration requires advanced energy storage solutions such as lithium-ion battery banks to manage intermittency during cloudy or windless days."\n\nQuestion: According to the passage, what is the key requirement for integrating intermittent renewable energy into the power grid?',
        questionHin: 'निम्नलिखित गद्यांश को पढ़ें और प्रश्न का उत्तर दें:\n"सौर और पवन ऊर्जा जैसे नवीकरणीय ऊर्जा स्रोत वैश्विक ऊर्जा ग्रिड को तेजी से नया आकार दे रहे हैं। जीवाश्म ईंधन के विपरीत, वे संचालन के दौरान शून्य प्रत्यक्ष कार्बन उत्सर्जन उत्पन्न करते हैं। हालांकि, बादल वाले या बिना हवा वाले दिनों में रुक-रुक कर होने वाली ऊर्जा को प्रबंधित करने के लिए ग्रिड एकीकरण के लिए लिथियम-आयन बैटरी बैंक जैसे उन्नत ऊर्जा भंडारण समाधानों की आवश्यकता होती है।"\n\nप्रश्न: गद्यांश के अनुसार, ग्रिड में नवीकरणीय ऊर्जा के निर्बाध एकीकरण के लिए मुख्य आवश्यकता क्या है?',
        optionsEng: {
          a: 'Increasing fossil fuel consumption',
          b: 'Advanced energy storage solutions',
          c: 'Direct carbon emission scrubbers',
          d: 'Shutting down power grids on windless days'
        },
        optionsHin: {
          a: 'जीवाश्म ईंधन की खपत बढ़ाना',
          b: 'उन्नत ऊर्जा भंडारण समाधान (Advanced energy storage solutions)',
          c: 'प्रत्यक्ष कार्बन उत्सर्जन स्क्रबर',
          d: 'बिना हवा वाले दिनों में बिजली ग्रिड बंद करना'
        },
        solutionEng: 'Step 1: Locate key phrase in text: "However, grid integration requires advanced energy storage solutions...".\nStep 2: Match with options: Option (b) explicitly states "Advanced energy storage solutions".\nStep 3: Hence, option (b) is directly supported by the text.',
        solutionHin: 'चरण 1: गद्यांश में मुख्य वाक्यांश खोजें: "grid integration requires advanced energy storage solutions..."।\nचरण 2: विकल्पों का मिलान करें: विकल्प (b) स्पष्ट रूप से "उन्नत ऊर्जा भंडारण समाधान" बताता है।\nचरण 3: अतः विकल्प (b) सीधे गद्यांश द्वारा समर्थित है।',
        correctOption: 'b',
        correctOptionValueEng: 'Advanced energy storage solutions',
        correctOptionValueHin: 'उन्नत ऊर्जा भंडारण समाधान',
        hasDiscrepancy: false,
        isApproved: true
      }
    ]
  },
  {
    id: 'paper-rrb-ntpc-2024',
    fileName: 'Railway_NTPC_CBT1_2024_Solved.pdf',
    examName: 'Railway NTPC CBT-1 2024',
    year: '2024',
    shiftSet: 'Shift 2 / Set C',
    totalQuestionsDetected: 8,
    extractedCount: 8,
    uploadDate: '2026-08-07',
    status: 'Verified',
    questions: [
      {
        id: 'r1',
        qNo: 1,
        section: 'General Intelligence & Reasoning',
        sectionHindi: 'सामान्य बुद्धि एवं तर्कशक्ति',
        topic: 'Blood Relations',
        topicHindi: 'रक्त संबंध',
        hasImage: false,
        imageTag: '',
        questionEng: 'Pointing to a photograph, Sunita said, "He is the son of the only son of my grandfather." How is the man in the photograph related to Sunita?',
        questionHin: 'एक तस्वीर की ओर इशारा करते हुए सुनीता ने कहा, "वह मेरे दादाजी के इकलौते बेटे का बेटा है।" तस्वीर वाला व्यक्ति सुनीता से किस प्रकार संबंधित है?',
        optionsEng: {
          a: 'Father',
          b: 'Brother',
          c: 'Uncle',
          d: 'Cousin'
        },
        optionsHin: {
          a: 'पिता',
          b: 'भाई',
          c: 'चाचा',
          d: 'चचेरा भाई'
        },
        solutionEng: 'Step 1: Break down the relation: "Sunita\'s grandfather\'s only son" = Sunita\'s father.\nStep 2: "The son of Sunita\'s father" = Sunita\'s brother.\nStep 3: Hence, the man in the photograph is Sunita\'s brother.',
        solutionHin: 'चरण 1: संबंध को तोड़ें: "सुनीता के दादाजी का इकलौता बेटा" = सुनीता के पिता।\nचरण 2: "सुनीता के पिता का बेटा" = सुनीता का भाई।\nचरण 3: अतः तस्वीर वाला व्यक्ति सुनीता का भाई है।',
        correctOption: 'b',
        correctOptionValueEng: 'Brother',
        correctOptionValueHin: 'भाई',
        hasDiscrepancy: false,
        isApproved: true
      },
      {
        id: 'r2',
        qNo: 2,
        section: 'General Awareness',
        sectionHindi: 'सामान्य जागरूकता',
        topic: 'Geography & Environment',
        topicHindi: 'भूगोल एवं पर्यावरण',
        hasImage: false,
        imageTag: '',
        questionEng: 'Which river is known as the "Sorrow of Bengal"?',
        questionHin: 'किस नदी को "बंगाल का शोक" के नाम से जाना जाता है?',
        optionsEng: {
          a: 'Kosi River',
          b: 'Damodar River',
          c: 'Hooghly River',
          d: 'Brahmaputra River'
        },
        optionsHin: {
          a: 'कोसी नदी',
          b: 'दामोदर नदी',
          c: 'हुगली नदी',
          d: 'ब्रह्मपुत्र नदी'
        },
        solutionEng: 'Step 1: Fact check: Damodar River was formerly known as the "Sorrow of Bengal" due to its ravaging floods in the plains of West Bengal.\nStep 2: Kosi River is known as the "Sorrow of Bihar".\nStep 3: Correct answer is Damodar River.',
        solutionHin: 'चरण 1: तथ्य जाँच: पश्चिम बंगाल के मैदानों में विनाशकारी बाढ़ के कारण दामोदर नदी को पहले "बंगाल का शोक" कहा जाता था।\nचरण 2: कोसी नदी को "बिहार का शोक" कहा जाता है।\nचरण 3: सही उत्तर दामोदर नदी है।',
        correctOption: 'b',
        correctOptionValueEng: 'Damodar River',
        correctOptionValueHin: 'दामोदर नदी',
        hasDiscrepancy: false,
        isApproved: true
      }
    ]
  }
];

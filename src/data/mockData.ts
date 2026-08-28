import { Course, ResourceItem, SkillDetail, TimelineMilestone } from '../types';

export const BRAND_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwAu35hssU-ZLCF61wP-a6H5Jbty2u5zf9iDAQQYGlVAIIVdfZ_wCYY2iTO_9pYWWVBiX3zgVXiyrSH-AW8T6-fbj9ICWRMyeQE2IBRjO-OZ_UtbOaE-FL9FsJW6c0gMypycgIq83dMbgToejXSteabUj4nG0Idmp7qZ4-1ChdZcpEpurAJu8OOUbydv-u5zQSTNUcJE4aCSrt0uSh__hJSRuTDpbUdcue-HPYdGwYgEs89Uzxj8EjIw';

export const FOUNDER_IMAGE_MAIN = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhB_L44NtAKZllcwXzsiXRRBGaJ902gBOIkZMRHflb_1TTbBxFMpKwJ87TGF8BkWyZzK1ATGDic5NNdKQUzDwWPcCg6t4451H0xiKWAu8qDyNrIZZbqrn2xsEQg8MZcM5-qETF8EtsYQYZhwcwPrpzc7VejxqhH8-wZI2jY-QNZT6MPbWalXqRqIQpeRoafeGBPpIDwRivaT_Az6qhxfPQJS4Qyav_rpdp6Mhw70J1Sb8JgvmLmy_02w';

export const FOUNDER_IMAGE_HERO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCr_1ebXIwg8HYK_MAZqc1zLKfob0BE_hcF7sLVkk25Rltko4ylJn1ZSh6DHBXFCShXAwNS31Jfe8-E_bYrBUg6KlTx88nRHjXN2xugqLP-A3YHr0Gkx5l7BR2Xp72NhgvS_TOiDSVHQec9Ikj2I3tv1HbjlLIogH_RkV0hEfddqL13ey9L2_x60na7bFcrq2hZ0NaZkCxBSgVQ010y_ZFblyq3Qm8hWDqgiiPEe4jq7xzVEVlAyFY4Gg';

export const FOUNDER_IMAGE_CALLIGRAPHY = 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5JjLp1iuZ_ftvcEBWe_lU3J1p_d0JwHryAxPulTyKsOuQTvCAPYM6T1FtjXgyFNED_KeCAgaUlnmunjTDGfB_l_c9j3pdHrHKBExUy5Ungpc_iscXRPKjBdnxZEShvpU41tDxUR8HQ60BfywX_lq25x7Rs0hiMY18j3tgURuHgyQqeDmNxMEYqLBSSIRhu8fRln8RI1K7fghZYo9RKpeMXjUXdQRY7tFsA6KST2B0ICaqLM0LrLxG-Q';

export const COURSES: Course[] = [
  {
    id: 'ielts-mastery-elite',
    title: 'IELTS Mastery Elite',
    badge: 'PREMIUM',
    badgeColor: 'gold',
    description: 'The definitive blueprint for securing a Band 8.0+. Cinema-quality video lessons paired with rigorous assignments.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZotHBRKrQv344WmnByYlhZNtCRzjBMS5GcYODcxlBuaB5dMu-n7BqiduNGzLzqBK8_9pFNvf-in9Hk64Rhfyf3OrCcqXebzs01U9svVzM1pw_2anf-exncctWB9R3XBJi5ABBH6k7o5ghT1OGTq0FBabz7qJctCNKNaMjL72NgbSMGsLxE4JAkjhxOS27usV-5PyQU0HuOwDItuM9dSMHjzNxnKKF1xlF4lcKh54ZFryI-hQIAzuj6A',
    altText: 'A cinematic, high-contrast shot of a sleek modern classroom setup, slightly underexposed, emphasizing a glowing laptop screen with academic charts, deep blue and emerald color grading.',
    iconName: 'workspace_premium',
    iconColor: '#e9c400',
    accentColor: '#e9c400',
    duration: '8 Weeks',
    modulesCount: 24,
    level: 'Advanced (Target 8.0 - 9.0)',
    rating: 4.98,
    syllabus: [
      {
        week: 'Week 1-2',
        title: 'Cognitive Architecture & Acoustic Decoding',
        description: 'Phonetic parsing of rapid native speech and Task 1 dynamic graphic synthesis.',
        lessons: ['Deconstructing Complex Accents & Distractors', 'Precision Data Synthesis for Line & Bar Trends', 'Lexical Resource for Task 1 Academic Reports']
      },
      {
        week: 'Week 3-4',
        title: 'High-Stakes Writing & Rhetorical Cohesion',
        description: 'Architecting Band 9 essays with sophisticated topic sentence hierarchies.',
        lessons: ['Impregnable Essay Frameworks (Agree/Disagree & Discussion)', 'Collocational Density & Less Common Lexical Items', 'Grammatical Range: Inversion & Cleft Sentences']
      },
      {
        week: 'Week 5-6',
        title: 'Advanced Reading Speed & Analytic Skimming',
        description: 'Decoding dense academic journals and targeting elusive True/False/Not Given traps.',
        lessons: ['Speed-Mapping Paragraph Functions in 45 Seconds', 'Eliminating Semantic Ambiguity in Matching Headings', 'Summary Completion High-Speed Precision']
      },
      {
        week: 'Week 7-8',
        title: 'Spontaneous Speaking Mastery & Mock Simulations',
        description: 'Fluency under interrogation pressure for Parts 2 and 3.',
        lessons: ['Part 2 Monologue Structuring (The PEEL System)', 'Part 3 Abstract Dialectic Debate & Extended Discourse', 'Full AI Mock Exam & Band Calibration Review']
      }
    ]
  },
  {
    id: 'business-english-elite',
    title: 'Business English Elite',
    badge: 'NEW',
    badgeColor: 'emerald',
    description: 'Command the boardroom. Advanced phrasing, negotiation linguistics, and high-stakes communication.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9u2wes6rmUBiN9vJ62O3X6Sjy7X_lS8cl6PGvWqkMR5ybyH5csdFaLsVmDIHz2Pt3qY2vjkpTbpc6Lu5iWuYMrBddsxlOACeXr41KfyphyF25CkOU3TFh1fawGObeA4_NJTzDHeCPtZs8MeyO3BTWNJLZiRdRFnxDX1Hbi2lG_tbxOytf6WsMRbo1Xsz586AA5sAMj7Ddd99O8VRWwilVtavH_AJyIi7DUj2gQex0VxWCc8Xm41Tmog',
    altText: 'A sharp, focused image of an executive meeting room desk, featuring a high-end pen resting on leather-bound notes, moody corporate lighting with teal and gold accents.',
    iconName: 'business_center',
    iconColor: '#41e4c0',
    accentColor: '#41e4c0',
    duration: '6 Weeks',
    modulesCount: 18,
    level: 'Executive / Corporate',
    rating: 4.95,
    syllabus: [
      {
        week: 'Week 1-2',
        title: 'Executive Phrasing & Tactical Diplomacy',
        description: 'Refining tone to convey authority without aggression.',
        lessons: ['High-Stakes Diplomatic Framing', 'Navigating Resistance & Objection Handling', 'Nuanced Tone in High-Level Written Briefings']
      },
      {
        week: 'Week 3-4',
        title: 'Cross-Border Negotiation Linguistics',
        description: 'Strategic language structures used in multibillion-dollar M&A and international deals.',
        lessons: ['Anchoring & Counter-Proposing with Precision', 'De-escalation Strategies in Tense Impasses', 'Linguistic Psychology of Closing Deals']
      },
      {
        week: 'Week 5-6',
        title: 'Keynote Delivery & Boardroom Presentations',
        description: 'Captivating sophisticated stakeholders with clarity and persuasive presence.',
        lessons: ['Structuring Data Stories for C-Suite Audiences', 'Voice Modulation, Cadence, & Silent Pauses', 'Impromptu Q&A Defense Under Pressure']
      }
    ]
  },
  {
    id: 'the-art-of-fluency',
    title: 'The Art of Fluency',
    badge: 'CORE',
    badgeColor: 'primary',
    description: 'Transcend grammar rules. Discover the phonetic secrets of native-level articulation and conversational flow.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsxD93mBdC6p4CUSzvQdnKWzj5JFE2xlUPi79O3U2CgedqRkywzS4cvrmwwvVX9IZ6COs-RCTQvQ6Q5bcamDLqIg8vEZcAC44u_Qnbg1c_Qb6vuUb9tuxK3hHb05SK5NkzK_T0qcA7PnF9V7eIV0bwMet9jgF2DgnaGbsuscUOapea2bqSVL5tvnCgV4Quh-Z9UytK5txz19_buiUMkYkuxfwYC4xsTztjgtsdh4b8OLOvPjyuisZ4eA',
    altText: 'An abstract, evocative shot of soundwaves or dynamic light trails in deep blue and cyan tones, representing fluid articulation.',
    iconName: 'record_voice_over',
    iconColor: '#b9c7e4',
    accentColor: '#b9c7e4',
    duration: '4 Weeks',
    modulesCount: 14,
    level: 'Intermediate to Mastery',
    rating: 4.97,
    syllabus: [
      {
        week: 'Week 1',
        title: 'Phonology & Connected Speech Mechanics',
        description: 'Understanding elision, assimilation, and linking sounds.',
        lessons: ['The Rhythm of English: Stress-Timed Syllables', 'Mastering Intonation Contours for Emotion & Emphasis', 'Overcoming Tongue Fatigue in Rapid Speech']
      },
      {
        week: 'Week 2',
        title: 'Overcoming Cognitive Hesitation',
        description: 'Eliminating mental translation and thinking directly in English.',
        lessons: ['Neuroplasticity Conditioning for Real-Time Lexical Access', 'Strategic Filler Patterns of Native Academics', 'Speed Associative Drills']
      },
      {
        week: 'Week 3-4',
        title: 'Unscripted Articulation & Intellectual Banter',
        description: 'Spontaneously discussing complex multidisciplinary topics with flair.',
        lessons: ['Humor, Irony, & Subtextual Communication', 'Debating Cultural, Philosophical, & Technological Trends', 'Final Fluency Showcase with Expert Critique']
      }
    ]
  }
];

export const SKILLS_PILLARS: SkillDetail[] = [
  {
    id: 'speaking',
    num: '01',
    name: 'Speaking',
    nameAr: 'المحادثة والطلاقة',
    colorName: 'Primary Cyan',
    accentColor: '#b9c7e4',
    percentage: 85,
    icon: 'record_voice_over',
    description: 'Achieve unhesitating fluency, lexical range, and grammatical accuracy.',
    expandedDetails: 'Master high-level lexical resource and unhesitating fluency for Parts 2 and 3. Learn to structure complex arguments on the fly with natural rhythm, stress, and intonation.',
    subSkills: ['Part 2 Monologue Architecture', 'Part 3 Dialectic Reasoning', 'Phonetic Accuracy & Connected Speech', 'Idiomatic & Academic Collocations'],
    avgBandImprovement: '+1.5 Bands in 6 weeks'
  },
  {
    id: 'writing',
    num: '02',
    name: 'Writing',
    nameAr: 'الكتابة الأكاديمية',
    colorName: 'Secondary Emerald',
    accentColor: '#41e4c0',
    percentage: 70,
    icon: 'edit_document',
    description: 'Structure high-band essays with academic lexical resource and cohesion.',
    expandedDetails: 'Deconstruct Task 1 data visualizers seamlessly and build impregnable Task 2 essays using our proprietary frameworks that guarantee band 8.0+ coherence and lexical precision.',
    subSkills: ['Task 1 Overview Master System', 'Task 2 Deductive Argument Models', 'Clefting & Inversion Syntax', 'Elimination of Stylistic Redundancy'],
    avgBandImprovement: '+1.0 - 1.5 Bands'
  },
  {
    id: 'reading',
    num: '03',
    name: 'Reading',
    nameAr: 'القراءة والتحليل السريع',
    colorName: 'Tertiary Gold',
    accentColor: '#e9c400',
    percentage: 90,
    icon: 'menu_book',
    description: 'Develop rapid skimming, scanning, and deep analytical reading techniques.',
    expandedDetails: 'Develop elite skimming and scanning techniques to navigate complex academic texts under extreme time pressure, decoding subtle linguistic nuances and eliminating distractor traps.',
    subSkills: ['True/False/Not Given Elimination', 'Paragraph Function Speed-Mapping', 'Complex Academic Lexicon Decoding', 'Micro-Time Management System'],
    avgBandImprovement: '+1.5 Bands'
  },
  {
    id: 'listening',
    num: '04',
    name: 'Listening',
    nameAr: 'الاستماع والفهم الصوتي',
    colorName: 'Primary Soft Blue',
    accentColor: '#5ffbd6',
    percentage: 80,
    icon: 'headphones',
    description: 'Master native-speed comprehension and nuanced phonetic decoding.',
    expandedDetails: 'Anticipate answers before they are spoken. Train your ear to decode fast accents, connected speech, and distill rapid streams of academic lecture material with zero lag.',
    subSkills: ['Predictive Gap Analysis', 'Multi-Accent Acoustic Training (UK/Aus/US/NZ)', 'Map & Diagram Navigation', 'Spelling & Numeral Accuracy Drills'],
    avgBandImprovement: '+1.0 - 1.5 Bands'
  }
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    period: '2014 - 2017',
    title: 'Academic Foundations',
    description: 'Oxford University, Applied Linguistics. Developing the structural understanding of how elite communicators construct arguments and linguistic models.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHZdcksjjsjnM_h4VSomjAV7owRk6zNFhpPN284X2NrPmxSMP7Q0WwhM8O5XiEasluaSezXgvI3vkImBzdFvuzgqkMe7mS2apVbyyIuyGkGqI0s-nmBKvib5HHGrZeamalCWtBDX4YAsuqERDFnkuXM3hZxWhY2L1nOccXRjbwHLlQoPVni7q6L4FzqqGojRCGFnuVrC96QRn1a7JooOS1dnEpjqEJpO84tSMxeGZ12LzPx4CqaiRvwQ',
    accentColor: '#e9c400',
    highlightText: 'First Class Honours in Cognitive Linguistics'
  },
  {
    period: '2018 - 2021',
    title: 'Global Consulting',
    description: 'Advising C-suite executives across Tokyo, London, and New York on high-stakes cross-cultural negotiation, corporate rhetoric, and dialectical precision.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0U86bPFRo82GvCNxqFsW-tGrXZqJTU-1MAqlmtvpxQenuQOj0GZKpTWqTxThBId2C8f-RkzTqj2gLMPijATmOVhTt4AprA686enpNFiS5_TAj1pcX_U5YkxFNWhrpelP5XTIcTLfcHdWht-5XI-YW2il0l5hIesRI4KVp5I0rZFgWxmXfafIAXMcmCjck9uwOzzffXf9CWLt6lp0NYnYKcidAeTwMAjftf-hTMpoGhi1xxOLOm_8EOw',
    accentColor: '#41e4c0',
    highlightText: 'Trained 1,200+ Executives at Fortune 500 Companies'
  },
  {
    period: '2022 - Present',
    title: 'The Mr. Fluency Method',
    description: 'Synthesizing years of academic theory and corporate practice into a singular, high-performance IELTS curriculum that has produced over 10,000 top scores.',
    accentColor: '#b9c7e4',
    highlightText: '10,000+ Students Mentored • 8.0+ Average Band Score'
  }
];

export const ARSENAL_MATERIALS = [
  {
    id: 'mock-exams',
    badge: 'MOCK EXAMS',
    title: 'Simulated Testing Environment',
    description: 'Experience the exact pressure and timing of the real IELTS with our meticulously calibrated mock exams and instant AI band evaluation.',
    meta: '4 FULL TESTS',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrTAQADS73iNJXCty0YG5B_sTZzicgpHkpcoqCNnzi76EI9NGTm3MubnK1mUeb1S50ayrQqNjt42RNNbyHf1BB4mYUiaUcWuapPCN34yx5aeYo8GKBOtpgYg_vR4bvS7dyFR5N1chcy3AHn25Jgzc-vNgjEV0w-DHNWk7XxSj1bX4f7OZgBUi6hrbqNyHjAs_H49Q7ZNoLTvxkAtpcoBNqxVI7on6CRT9aRolZqCwREOZBW-docBpjiQ',
    category: 'Testing'
  },
  {
    id: 'lexicon-vault',
    badge: 'LEXICON',
    title: 'High-Yield Academic Vocabulary',
    description: 'Curated lists of Band 8+ vocabulary specifically chosen for Task 2 writing and Part 3 speaking topics with collocations and contextual examples.',
    meta: '500+ WORDS',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhugnYYkFmsoNOjGBYBhIT_DK6jHku18UR5iC-0Owz1PUt5Zb6wpfaI_i9v1dzyKO-Mz0vVfCkazhW8Ye5YYWaVGRF85zKpWuEMu8_xh0dWMbL9SG9ciRMqexAKD9EZUK7g5NkjxWPx5ikTh4cOhWYgzGfoYy9ItsGZVi_OJ5Xoi9MJ9gKZpIQtQw2OSt_jqp3HOdY2IyQYrih3SoRYbcVR8PSnEW7MjBdQfo0R45gHCX3KoOnyguP2Q',
    category: 'Vocabulary'
  },
  {
    id: 'audio-clinic',
    badge: 'AUDIO LAB',
    title: 'Fluency & Pronunciation Clinic',
    description: 'Deconstruct native speaker rhythms, intonation patterns, and connected speech to maximize your pronunciation score under real examination scenarios.',
    meta: '12 MODULES',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe0JVofpKzPPfsQM-4-5DatgP6d0cLP-aVnti6PZUNnnCgDQv72mSpP4ZKWBB30kfKhBAOfIJSmLBUegs77vylKP3H8SMwgQYvaPSKQiFxVmV5dKCBnABd7fGWv_DZ0PA1cxPkRQ_tLa0NfDU49x2N9LF9mH3WQDay6zxOlTCYdDcmzhg1BLX8PeWpSRDo6k6RVLyfbgD7BTVzHmyrhgzzcxA_YPcw2SwQxJL_VZXgUaf5SiuADU23rw',
    category: 'Audio'
  }
];

export const VAULT_RESOURCES: ResourceItem[] = [
  {
    id: 'architecture-of-persuasion',
    type: 'video',
    title: 'The Architecture of Persuasion: Advanced Vocabulary Frameworks',
    description: 'Deconstruct high-level rhetoric to build compelling arguments in professional and academic settings.',
    meta: '18 MIN WATCH',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4o25JavsXXJlHE9sOiiiLUPqT-Mf-Nxj1j0Wg2-Rkj1Wfc915atHN4Hnog3YkwhfdVFB1KBsEE62FsFpiuqPCPABcfPV5TMmQENr2Rmw6pfuDH4zdXoSZPQ9x7iKdkT-2YKYzKsMJjHeMoM5GGhH94MqD0YG2wTrackqvUFRwEwd9EUZAGevmuH2ZDvkSc6ap8RRGkyfbiL0ofUxe6i8B1FhTZMuK8TaZUuhrJnyAZvWT3jZG6eNa8Q',
    icon: 'play_circle',
    iconColor: '#e9c400',
    actionIcon: 'arrow_forward',
    contentSnippet: 'In this masterclass lesson, Alexander Reed deconstructs the three pillars of persuasive academic discourse: Aristotelian ethos, lexical density, and syntactic rhythm.'
  },
  {
    id: 'band-9-writing-templates',
    type: 'pdf',
    badge: 'ELITE',
    title: 'IELTS Band 9 Writing Templates: The Executive Suite',
    description: 'Plug-and-play structural blueprints for achieving maximum cohesion and coherence in Task 2 essays.',
    meta: '1.2 MB • 24 PAGES',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV1zJ-_knZbzWF-11fVvip_9dIID8EnxEb0Wegdnuwi86HcTazEZwUSgAcH2co8nMtGue_JvS-sPj-TO-XOaFzg3F_XJbWZB8ZCoV8FY7P2i3iWp79sD_jrDQSih89csQVbaCGq9tgBYmjyXjah6M57iHkHOzrHrdZTVOo3gXrS6P91WGixMyiH_MEYdCQZdfvYv68TZzXEe5mse6yhcL6uDhRHXwfLvhWG5zaa_3y6V4PK5_PSWhi4Q',
    icon: 'picture_as_pdf',
    iconColor: '#41e4c0',
    actionIcon: 'download',
    contentSnippet: 'Contains 12 complete Band 9 essay structural frameworks with high-band grammatical structures (conditional inversions, fronted adverbials, concessive clauses).'
  },
  {
    id: 'psychology-of-fluency',
    type: 'article',
    title: 'The Psychology of Fluency: Overcoming Cognitive Friction',
    description: 'A deep dive into the neuroscience of language acquisition, mental translation blocks, and spontaneous speech production.',
    meta: '8 MIN READ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDp-lX_gl3_btPHIypqxXIP9aJP5H-lZlfBKWFeKvyIsOGt5WRmSXtQ0-5bu-4MP5JBLdTW2CpQRXGsIN3WJDKJT11Gy2_t5iqg4LjixIvcdq9nuksf3XKftlDpgG-Pvqjqt0rWDxVpMoFvuos7k1qqlV_0K9TMsNRtec3r_FABtP5NfflGSN0ABCkztW0S_K8Df4eXqaMAyqeiuELUbv18jXdAWMDRcOg1xGGS66s3WzDftJY6nQ3s_A',
    icon: 'article',
    iconColor: '#b9c7e4',
    actionIcon: 'arrow_forward',
    contentSnippet: 'Why do high-level candidates freeze during IELTS Part 3? Discover the cognitive bottleneck phenomenon and how to bypass the native-language translation loop.'
  }
];

export const DIAGNOSTIC_QUESTIONS = [
  {
    id: 1,
    skill: 'Speaking & Fluency',
    question: 'How comfortable are you constructing spontaneous abstract arguments without pausing to translate from your native language?',
    options: [
      { text: 'I frequently translate word-by-word and hesitate often.', score: 5.5 },
      { text: 'I can speak comfortably on familiar topics, but complex topics cause pauses.', score: 6.5 },
      { text: 'I express ideas smoothly with occasional search for specific vocabulary.', score: 7.5 },
      { text: 'I articulate complex, abstract viewpoints effortlessly with native-like fluidity.', score: 8.5 }
    ]
  },
  {
    id: 2,
    skill: 'Academic Writing',
    question: 'When writing Task 2 essays, what is your standard approach to paragraph structure?',
    options: [
      { text: 'I write ideas as they come to mind without a strict structure.', score: 5.5 },
      { text: 'I use standard 4-paragraph structure with basic transition words.', score: 6.5 },
      { text: 'I use clear topic sentences, well-developed explanations, and complex clauses.', score: 7.5 },
      { text: 'I construct tight deductive reasoning models with seamless lexical cohesion and inverted syntax.', score: 9.0 }
    ]
  },
  {
    id: 3,
    skill: 'Analytical Reading',
    question: 'How do you handle ambiguous "True / False / Not Given" questions under time limits?',
    options: [
      { text: 'I often guess between False and Not Given.', score: 5.5 },
      { text: 'I reread the whole paragraph multiple times to be sure.', score: 6.5 },
      { text: 'I scan for keywords and verify semantic equivalence.', score: 7.5 },
      { text: 'I instantly isolate the claim vs fact boundary in seconds using logic-mapping.', score: 8.5 }
    ]
  },
  {
    id: 4,
    skill: 'Speed Listening',
    question: 'When listening to fast lectures with multiple native accents and conversational distractors:',
    options: [
      { text: 'I miss words if the speaker talks fast or changes their thought.', score: 5.5 },
      { text: 'I catch main ideas but lose specific details like spelling or numbers.', score: 6.5 },
      { text: 'I track conversation shifts accurately and anticipate questions.', score: 7.5 },
      { text: 'I decode rapid phonetic contractions with 100% precision.', score: 9.0 }
    ]
  }
];

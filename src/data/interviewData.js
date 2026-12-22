export const STORAGE_KEY = 'ix-demo-v1';

export const cats = [
  'Software Engineering',
  'Marketing',
  'Business & Management',
  'General Interview',
];

export const colors = ['#538cff', '#aa75ff', '#22bda7', '#f49959'];

export const scores = [88, 76, 85, 79];

export const categoryIcons = ['code', 'market', 'chart', 'bag'];

export const orbBars = [14, 30, 50, 36, 22, 39, 17];

export const iconPaths = {
  Home: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  Practice: 'M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4v-4q-1 0-1-2V6q0-2 2-2 M7 9h10m-10 4h6',
  History: 'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l3 2',
  Account: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon: 'M21 14A9 9 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z',
  go: 'M4 12h16m-7-7 7 7-7 7',
  up: 'M5 19 19 5M6 5h13v13',
  code: 'M7 6 1 12l6 6m10-12 6 6-6 6M14 3l-4 18',
  market: 'M3 9h5l12-5v16L8 15H3ZM8 9v6m-4 0 2 6h4l-2-6',
  chart: 'M3 3v18h18M8 16v-4m5 4V8m5 8V4',
  bag: 'M3 7h18v13H3zM9 7V4h6v3M3 12q9 4 18 0m-9 1v3',
  star: 'M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10ZM19 2v6m-3-3h6',
  check: 'M4 12l5 5L20 6',
};

const baseMessages = {
  en: {
    title: 'InterviewX · Practice studio',
    Home: 'Home',
    Practice: 'Practice',
    History: 'History',
    Account: 'Account',
    language: 'Language',
    theme: 'Switch theme',
    exit: 'Exit interview',
    session: 'Interview session',
    welcome: 'Welcome back, {name}!',
    completed: '{n} completed sessions · Demo',
    ai: 'AI interview practice',
    hero: 'Confidence starts',
    hero2: 'with practice.',
    intro: 'Practice interview questions and review sample feedback.',
    start: 'Start interview practice',
    text: 'Text interview',
    explore: 'Explore categories',
    recent: 'Recent interviews',
    history: 'View history',
    resume: 'Resume interview',
    question: 'Question {n} of {total}',
    choose: 'Choose your interview category',
    chooseHelp: 'Select a field to tailor the questions to your goals.',
    yourInterview: 'Your interview',
    format: 'Format',
    length: 'Length',
    two: '2 questions',
    feedback: 'Feedback',
    rubric: 'Sample rubric',
    reviewInterview: 'Review interview',
    cancel: 'Cancel',
    startHelp:
      'Type your own answers or use the samples. You can edit both responses before submitting. No camera or microphone is needed.',
    replaceDraftHelp: 'Starting again will replace your current draft.',
    replaceDraft: 'Replace draft',
    startInterview: 'Start interview',
    leaveTitle: 'Exit interview?',
    leaveHelp: 'Your draft will be available from Home.',
    leaveTab: 'Your draft will stay available in this tab.',
    saveExit: 'Save and exit',
    interviewer: 'AI Interviewer',
    sample: 'Use sample answer',
    answer: 'Your answer',
    placeholder: 'Type your answer here…',
    review: 'Review answers',
    send: 'Send answer',
    previous: '← Previous question',
    shortcut: 'Press Ctrl / ⌘ + Enter to send',
    saved: 'Saved',
    inTab: 'In tab',
    replaceTitle: 'Replace your answer?',
    replaceHelp: 'This will insert a sample response.',
    replace: 'Replace',
    preparing: 'Preparing your next question…',
    analyzing: 'Analyzing your answers…',
    processing: 'Simulated AI processing',
    edit: 'Edit',
    reviewTitle: 'Review your responses',
    reviewHelp: 'Edit either answer before submitting.',
    back: 'Back to answers',
    submit: 'Submit interview',
    result: 'Interview feedback',
    sampleResult: 'Sample result',
    overall: 'Overall score',
    outOf: 'out of 100',
    resultTitle: 'Clear ideas, with room for more detail.',
    resultHelp:
      'Try ending your project story with a measurable outcome. Explain what changed because of your decision.',
    disclaimer: 'Example feedback only. This demo does not evaluate your answers.',
    breakdown: 'Performance breakdown',
    breakdownHelp: 'Open a criterion to see a practice tip.',
    responses: 'Your responses',
    again: 'Practice again',
    deleteSession: 'Delete session',
    deleteTitle: 'Delete this session?',
    deleteHelp: 'The answers and sample result will be removed from this browser.',
    delete: 'Delete',
    historyTitle: 'Interview history',
    search: 'Search interviews',
    searchPlaceholder: 'Search interviews…',
    category: 'Category',
    all: 'All categories',
    empty: 'No interviews yet.',
    noMatch: 'No matching interviews.',
    done: 'Completed',
    name: 'Display name',
    profileHelp:
      'Profile and practice data are kept in this browser. Use sample details for the demo.',
    saveProfile: 'Save profile',
    appearance: 'Appearance',
    footer: 'InterviewX · Demo v1.0 · Simulated AI feedback',
  },
  th: {
    title: 'InterviewX · ฝึกสัมภาษณ์',
    Home: 'หน้าหลัก',
    Practice: 'ฝึกสัมภาษณ์',
    History: 'ประวัติ',
    Account: 'บัญชี',
    language: 'ภาษา',
    theme: 'สลับธีม',
    exit: 'ออกจากการฝึก',
    session: 'ฝึกสัมภาษณ์',
    welcome: 'ยินดีต้อนรับ {name}!',
    completed: 'ฝึกแล้ว {n} ครั้ง · เดโม',
    ai: 'ฝึกสัมภาษณ์กับ AI',
    hero: 'สร้างความมั่นใจ',
    hero2: 'เริ่มได้จากการฝึก',
    intro: 'ฝึกตอบคำถามสัมภาษณ์ พร้อมดูตัวอย่างคำแนะนำเพื่อพัฒนาคำตอบ',
    start: 'เริ่มฝึกสัมภาษณ์',
    text: 'สัมภาษณ์ผ่านข้อความ',
    explore: 'เลือกสายงานที่สนใจ',
    recent: 'การฝึกล่าสุด',
    history: 'ดูประวัติ',
    resume: 'ฝึกต่อจากเดิม',
    question: 'คำถามข้อที่ {n} จาก {total}',
    choose: 'เลือกหมวดสัมภาษณ์',
    chooseHelp: 'เลือกสายงานเพื่อฝึกคำถามที่ตรงกับเป้าหมายของคุณ',
    yourInterview: 'การฝึกของคุณ',
    format: 'รูปแบบ',
    length: 'จำนวนคำถาม',
    two: '2 ข้อ',
    feedback: 'คำแนะนำ',
    rubric: 'ตัวอย่างเกณฑ์ประเมิน',
    reviewInterview: 'ดูรายละเอียดการฝึก',
    cancel: 'ยกเลิก',
    startHelp:
      'พิมพ์คำตอบเองหรือใช้คำตอบตัวอย่าง คุณแก้ไขคำตอบทั้งสองข้อก่อนส่งได้ โดยไม่ต้องใช้กล้องหรือไมโครโฟน',
    replaceDraftHelp: 'การเริ่มใหม่จะแทนที่ร่างคำตอบปัจจุบัน',
    replaceDraft: 'แทนที่ร่าง',
    startInterview: 'เริ่มสัมภาษณ์',
    leaveTitle: 'ออกจากการฝึก?',
    leaveHelp: 'คุณกลับมาฝึกต่อจากหน้าหลักได้',
    leaveTab: 'ร่างคำตอบจะยังอยู่ในแท็บนี้',
    saveExit: 'บันทึกและออก',
    interviewer: 'ผู้สัมภาษณ์ AI',
    sample: 'ใช้คำตอบตัวอย่าง',
    answer: 'คำตอบของคุณ',
    placeholder: 'พิมพ์คำตอบที่นี่…',
    review: 'ตรวจทานคำตอบ',
    send: 'ส่งคำตอบ',
    previous: '← คำถามก่อนหน้า',
    shortcut: 'กด Ctrl / ⌘ + Enter เพื่อส่ง',
    saved: 'บันทึกแล้ว',
    inTab: 'เก็บไว้ในแท็บนี้',
    replaceTitle: 'แทนที่คำตอบของคุณ?',
    replaceHelp: 'ระบบจะใส่คำตอบตัวอย่างแทนคำตอบปัจจุบัน',
    replace: 'แทนที่',
    preparing: 'กำลังเตรียมคำถามถัดไป…',
    analyzing: 'กำลังประมวลผลคำตอบ…',
    processing: 'จำลองการประมวลผลของ AI',
    edit: 'แก้ไข',
    reviewTitle: 'ตรวจทานคำตอบของคุณ',
    reviewHelp: 'แก้ไขคำตอบแต่ละข้อได้ก่อนส่ง',
    back: 'กลับไปตอบคำถาม',
    submit: 'ส่งการสัมภาษณ์',
    result: 'ผลการฝึกสัมภาษณ์',
    sampleResult: 'ผลตัวอย่าง',
    overall: 'คะแนนรวม',
    outOf: 'จาก 100 คะแนน',
    resultTitle: 'สื่อสารได้ชัดเจน เพิ่มรายละเอียดได้อีก',
    resultHelp:
      'ลองจบเรื่องเล่าเกี่ยวกับโครงการด้วยผลลัพธ์ที่วัดได้ และอธิบายว่าการตัดสินใจของคุณทำให้เกิดอะไรขึ้น',
    disclaimer:
      'คะแนนและคำแนะนำเป็นตัวอย่างสำหรับเดโมเท่านั้น ระบบไม่ได้ประเมินคำตอบของคุณจริง',
    breakdown: 'คะแนนตามเกณฑ์',
    breakdownHelp: 'เปิดแต่ละเกณฑ์เพื่อดูคำแนะนำในการฝึก',
    responses: 'คำตอบของคุณ',
    again: 'ฝึกอีกครั้ง',
    deleteSession: 'ลบการฝึกนี้',
    deleteTitle: 'ลบการฝึกนี้?',
    deleteHelp: 'คำตอบและผลตัวอย่างจะถูกลบออกจากเบราว์เซอร์นี้',
    delete: 'ลบ',
    historyTitle: 'ประวัติการฝึกสัมภาษณ์',
    search: 'ค้นหาการฝึก',
    searchPlaceholder: 'ค้นหาการฝึก…',
    category: 'หมวดหมู่',
    all: 'ทุกหมวดหมู่',
    empty: 'ยังไม่มีประวัติการฝึก',
    noMatch: 'ไม่พบการฝึกที่ตรงกับการค้นหา',
    done: 'เสร็จสิ้น',
    name: 'ชื่อที่แสดง',
    profileHelp:
      'โปรไฟล์และข้อมูลการฝึกเก็บไว้ในเบราว์เซอร์นี้ แนะนำให้ใช้ข้อมูลตัวอย่างสำหรับเดโม',
    saveProfile: 'บันทึกโปรไฟล์',
    appearance: 'การแสดงผล',
    footer: 'InterviewX · เดโม v1.0 · คะแนนและคำแนะนำจาก AI เป็นตัวอย่าง',
  },
};

export const content = {
  en: {
    sub: [
      'Technical problem-solving',
      'Campaigns and strategy',
      'Decisions and leadership',
      'Experience and teamwork',
    ],
    aliases: [
      'Software Engineering',
      'Marketing',
      'Business & Management',
      'General Interview',
    ],
    criteria: ['Relevance', 'Structure', 'Problem-solving', 'Communication'],
    tips: [
      'Connect one skill directly to a responsibility in the role.',
      'Use STAR: situation, task, action and result.',
      'Explain the alternatives you considered and why you chose one.',
      'Use “I” for your contribution and “we” for the team outcome.',
    ],
    questions: [
      'Tell me about yourself and the skills you would bring to this role.',
      [
        'Describe a challenging project you worked on. How did you approach the problem?',
        'Tell me about a campaign that underperformed. What did you change?',
        'How did you help a team make a decision under time pressure?',
        'Tell me about a time you resolved a disagreement with a teammate.',
      ],
    ],
    samples: [
      [
        'I’m a software engineering student focused on front-end development. I turn Figma prototypes into accessible interfaces and work with teammates to test them on mobile.',
        'I study marketing and use audience research and analytics to shape campaigns. I recently planned a student recruitment campaign.',
        'I study international business. I enjoy comparing options, coordinating people and turning research into practical decisions.',
        'I’m a recent graduate who enjoys organizing group projects. I bring curiosity, active listening and clear communication.',
      ],
      [
        'Our team had one week to finish an interview app. I prioritized the core flow, built reusable components and flagged integration issues in daily check-ins. We delivered the demo on time.',
        'A launch campaign attracted clicks but few sign-ups. I compared two landing pages and simplified the form. Sign-ups rose by 15%.',
        'We had two days to select a supplier. I compared cost and delivery risks, then led a short review. We agreed on a vendor and met our deadline.',
        'A teammate wanted more features while I wanted to test first. I suggested we test the core flow with five students. Their feedback helped us agree on two changes.',
      ],
    ],
  },
  th: {
    sub: [
      'ฝึกแก้ปัญหาทางเทคนิค',
      'วางแผนแคมเปญและกลยุทธ์',
      'ตัดสินใจและนำทีม',
      'เล่าประสบการณ์และทำงานเป็นทีม',
    ],
    aliases: [
      'วิศวกรรมซอฟต์แวร์',
      'การตลาด',
      'ธุรกิจและการจัดการ',
      'สัมภาษณ์ทั่วไป',
    ],
    criteria: ['ความตรงประเด็น', 'การเรียบเรียงคำตอบ', 'การแก้ปัญหา', 'การสื่อสาร'],
    tips: [
      'เชื่อมโยงทักษะของคุณกับหน้าที่ในตำแหน่งที่สมัครให้ชัดเจน',
      'ใช้ STAR เล่าสถานการณ์ หน้าที่ สิ่งที่ลงมือทำ และผลลัพธ์ตามลำดับ',
      'อธิบายทางเลือกที่พิจารณาและเหตุผลที่เลือกวิธีนั้น',
      'ใช้ “ฉัน” เมื่อเล่าสิ่งที่คุณทำ และ “พวกเรา” เมื่อเล่าผลลัพธ์ของทีม',
    ],
    questions: [
      'ช่วยแนะนำตัวและเล่าทักษะที่คุณจะนำมาใช้ในตำแหน่งนี้',
      [
        'เล่าโครงการที่ท้าทายที่คุณเคยทำ คุณรับมือกับปัญหาอย่างไร?',
        'เล่าแคมเปญที่ได้ผลต่ำกว่าเป้าหมาย คุณปรับปรุงอะไรบ้าง?',
        'คุณช่วยทีมตัดสินใจภายใต้เวลาจำกัดอย่างไร?',
        'เล่าเหตุการณ์ที่คุณแก้ไขความเห็นไม่ตรงกันกับเพื่อนร่วมทีม',
      ],
    ],
    samples: [
      [
        'ฉันเป็นนักศึกษาวิศวกรรมซอฟต์แวร์ที่สนใจงาน Front-end ฉันนำต้นแบบจาก Figma มาพัฒนาเป็นหน้าจอที่เข้าถึงได้ และร่วมกับทีมทดสอบการใช้งานบนมือถือ',
        'ฉันเรียนการตลาดและใช้ข้อมูลกลุ่มเป้าหมายกับการวิเคราะห์ผลมาวางแผนแคมเปญ ล่าสุดได้วางแผนแคมเปญรับสมัครนักศึกษา',
        'ฉันเรียนธุรกิจระหว่างประเทศ ชอบเปรียบเทียบทางเลือก ประสานงานกับผู้คน และนำข้อมูลวิจัยมาช่วยตัดสินใจ',
        'ฉันเพิ่งจบการศึกษาและชอบจัดการโครงการกลุ่ม จุดเด่นของฉันคือความใฝ่รู้ การฟังอย่างตั้งใจ และการสื่อสารที่ชัดเจน',
      ],
      [
        'ทีมของเรามีเวลาหนึ่งสัปดาห์ในการทำแอปสัมภาษณ์ ฉันจัดลำดับงานหลัก สร้างส่วนประกอบที่ใช้ซ้ำได้ และแจ้งปัญหาการเชื่อมต่อในการประชุมประจำวัน ทำให้ส่งเดโมได้ทันเวลา',
        'แคมเปญเปิดตัวมีคนคลิกมากแต่สมัครน้อย ฉันเปรียบเทียบหน้าแนะนำสองแบบและลดขั้นตอนในแบบฟอร์ม ทำให้ยอดสมัครเพิ่มขึ้น 15%',
        'เรามีเวลาสองวันในการเลือกผู้จัดหา ฉันเปรียบเทียบต้นทุนและความเสี่ยงในการส่งมอบ แล้วจัดประชุมสั้น ๆ ทีมจึงเลือกผู้จัดหาและทำงานได้ทันกำหนด',
        'เพื่อนร่วมทีมต้องการเพิ่มฟีเจอร์ แต่ฉันอยากทดสอบก่อน ฉันเสนอให้ทดลองขั้นตอนหลักกับนักศึกษาห้าคน ความเห็นที่ได้ช่วยให้ทีมตกลงปรับปรุงสองจุด',
      ],
    ],
  },
};

export const messages = {
  en: { ...baseMessages.en, ...content.en },
  th: { ...baseMessages.th, ...content.th },
};

export function createDefaultDb() {
  return {
    name: 'Jamie Davis',
    light: false,
    locale: 'th',
    records: [0, 1, 3, 2].map((c, i) => ({
      c,
      date: `${[29, 26, 23, 20][i]} Nov 2026`,
      a: content.en.samples.map((a) => a[c]),
      questionLocales: ['en', 'en'],
    })),
  };
}

export function loadDb() {
  let db = createDefaultDb();
  try {
    const old = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (old && typeof old === 'object') {
      db = { ...db, ...old };
    }
  } catch {
    // Ignore storage read errors
  }
  db.locale = ['th', 'en'].includes(db.locale) ? db.locale : 'th';
  const records = Array.isArray(db.records)
    ? db.records.map((r) => ({ ...r, questionLocales: r.questionLocales ?? ['en', 'en'] }))
    : [];
  const draft = db.draft
    ? { ...db.draft, questionLocales: db.draft.questionLocales ?? ['en', 'en'] }
    : undefined;
  return { ...db, records, ...(draft ? { draft } : {}) };
}

export function saveDb(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    return true;
  } catch {
    return false;
  }
}

export function translate(locale, key, params = {}) {
  return String(messages[locale]?.[key] ?? key).replace(
    /\{(\w+)\}/g,
    (_, k) => params[k] ?? ''
  );
}

export function getQuestion(c, i, locale) {
  const l = ['th', 'en'].includes(locale) ? locale : 'en';
  return i ? content[l].questions[1][c] : content[l].questions[0];
}

export function getSample(c, i, locale) {
  const l = ['th', 'en'].includes(locale) ? locale : 'en';
  return content[l].samples[i][c];
}

export function formatDate(value, locale) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return new Intl.DateTimeFormat(
    locale === 'th'
      ? 'th-TH-u-ca-gregory-nu-latn'
      : 'en-GB-u-ca-gregory-nu-latn',
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }
  ).format(parsed);
}

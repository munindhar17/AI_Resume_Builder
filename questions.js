export const QUESTION_FLOW = [
  { key: 'name', q: 'What is your full name?' },
  { key: 'phone', q: 'What is your phone number?' },
  { key: 'city', q: 'Which city do you live in?' },
  { key: 'job_title', q: 'What was your exact job title?' },
  { key: 'years', q: 'How many years did you work there?' },
  { key: 'employer', q: 'Name of your company or place of work?' },
  { key: 'tools', q: 'What tools or machines did you use?' },
  { key: 'tasks', q: 'List 2–3 main tasks you did.' },
  { key: 'skills', q: 'List some skills (e.g., teamwork, driving).' },
  { key: 'education', q: 'Highest education or any training/certification?' },
  { key: 'languages', q: 'Languages you can speak?' }
];

export const getNextKey = (answers) => {
  for (const item of QUESTION_FLOW) {
    if (!answers[item.key]) return item.key;
  }
  return null;
};

export const getQuestionByKey = (key) => QUESTION_FLOW.find(i => i.key === key)?.q;

export const needsClarification = (key, text) => {
  if (key === 'job_title') {
    const words = (text || '').trim().split(/\s+/);
    if (words.length <= 1 || /work(ed)?/i.test(text)) return 'Please tell me your exact job title (e.g., Electrician, Delivery Associate).';
  }
  if (key === 'tasks') {
    if ((text || '').length < 8) return 'Please add 1–2 more short tasks you did.';
  }
  return null;
};

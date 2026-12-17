/**
 * ============================================================
 *  PORTFOLIO DATA — EDIT THIS FILE TO UPDATE YOUR WEBSITE
 * ============================================================
 * Every piece of personal content on the site comes from here.
 * You never need to touch the React components to change text,
 * links, projects, skills or certifications.
 *
 * Anything marked "PLACEHOLDER" still needs your real details.
 * An empty link ("") is handled gracefully — e.g. a project with
 * githubUrl: "" shows "Link coming soon" instead of a broken link.
 */

// ---------- 1. Personal information ----------
export const personal = {
  name: 'Nikita Patidar',
  initials: 'NP',
  roles: ['Java Full Stack Developer', 'Python', 'AI/ML Enthusiast'],
  headline: 'Building Intelligent Solutions Through Code.',
  intro:
    'I build full stack web applications with Java, Spring Boot and React, and explore how Python, Machine Learning and Generative AI can make software smarter and more useful.',
  education: 'B.Tech in Computer Science Engineering',
  location: 'India',
  objective:
    'To build scalable software applications and intelligent AI-powered solutions.',

  // Put your photo in /public (e.g. public/profile.jpg) and set: profileImage: './profile.jpg'
  // Leave empty to show an initials avatar.
  profileImage: './profile.jpg',

  // Replace public/resume.pdf with your real resume (keep the same file name).
  resumeUrl: './resume.pdf',
  resumeFileName: 'Nikita_Patidar_Resume.pdf',
};

// ---------- 2. Social / contact links ----------
export const socials = {
  github: 'https://github.com/Nikita-p11',
  linkedin: 'https://www.linkedin.com/in/nikita-patidar-67254a285/',
  email: 'your.email@example.com', // PLACEHOLDER — add your real email address
};

// ---------- 3. About section ----------
export const about = {
  paragraphs: [
    'I am a Computer Science Engineering graduate (B.Tech, 2025) with a strong foundation in data structures and algorithms, object-oriented programming, DBMS, operating systems and computer networks.',
    'My focus is Java Full Stack Development — building REST APIs with Spring Boot, Spring Data JPA and Hibernate on MySQL, and responsive interfaces with React. I also work with Python for AI and Machine Learning, with a particular interest in Generative AI, Large Language Models and Retrieval-Augmented Generation (RAG).',
    'I enjoy turning real-world problems into clean, scalable and user-friendly applications.',
  ],
  highlights: [
    { label: 'Focus', value: 'Java Full Stack' },
    { label: 'Exploring', value: 'AI / ML & GenAI' },
    { label: 'Education', value: 'B.Tech CSE · 2025' },
    { label: 'Based in', value: 'India' },
  ],
};

// ---------- 4. Technical skills ----------
// `icon` must be one of the names defined in src/components/Icon.jsx
export const skillCategories = [
  { id: 'languages', title: 'Programming', icon: 'code', skills: ['Java', 'Python', 'C', 'C++'] },
  { id: 'frontend', title: 'Frontend', icon: 'layout', skills: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    skills: ['Core Java', 'Advanced Java', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'REST APIs'],
  },
  { id: 'database', title: 'Database', icon: 'database', skills: ['MySQL', 'SQL', 'JDBC'] },
  {
    id: 'ai',
    title: 'AI / ML',
    icon: 'cpu',
    skills: ['Python', 'Machine Learning', 'Generative AI', 'RAG', 'LLM'],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    icon: 'book',
    skills: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'tool',
    skills: ['Git', 'GitHub', 'Maven', 'VS Code', 'IntelliJ IDEA', 'Postman'],
  },
];

// ---------- 5. Projects ----------
// Only the name is shown; the whole card links to the GitHub repository.
// To add a project, copy a line. Leave githubUrl as '' until the repo exists.
export const projects = [
  { name: 'WorkCanvas', githubUrl: 'https://github.com/Nikkita-patidar/WorkCanvas' },
  { name: 'PDF Answer Assistant', githubUrl: 'https://github.com/Nikkita-patidar/PDF-Answer-Assistant' },
  { name: 'Email Application', githubUrl: 'https://github.com/Nikita-p11/EmailApplication' },
  { name: 'Google Drive Clone', githubUrl: '' }, // PLACEHOLDER — add the GitHub link later
];

// ---------- 6. Education (newest first) ----------
export const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Sushila Devi Bansal College of Technology',
    place: 'Indore, M.P.',
    period: '2021 – 2025',
    score: 'CGPA: 7.81',
  },
  {
    degree: '12th Grade — CBSE Board',
    institution: 'Shree Shankar School',
    place: 'Dhamnod, M.P.',
    period: '2020 – 2021',
    score: 'Percentage: 75.20%',
  },
  {
    degree: '10th Grade',
    institution: 'Shree Shankar School',
    place: 'Dhamnod, M.P.',
    period: '2018 – 2019',
    score: '',
  },
];

// ---------- 7. DSA & coding profiles ----------
export const dsa = {
  intro:
    'I practise Data Structures and Algorithms regularly to write efficient code and sharpen my problem-solving approach.',
  topics: [
    { name: 'Arrays & Strings', icon: 'grid' },
    { name: 'Linked Lists', icon: 'link' },
    { name: 'Stacks & Queues', icon: 'layers' },
    { name: 'Trees & Graphs', icon: 'tree' },
    { name: 'Searching & Sorting', icon: 'search' },
    { name: 'Dynamic Programming', icon: 'zap' },
  ],
  // Leave url '' to show "Profile link coming soon".
  platforms: [
    { name: 'LeetCode', url: 'https://leetcode.com/u/Nikita_patidar/', handle: 'Nikita_patidar', note: '200+ problems solved' },
    { name: 'HackerRank', url: '', handle: '', note: 'Coding practice' }, // PLACEHOLDER — add profile URL
  ],
};

// ---------- 8. Certifications & achievements ----------
// `link` is optional — add a credential / certificate URL if you have one.
export const certifications = [
  { title: 'Programming in Java', issuer: 'NPTEL', link: '' },
  { title: 'TCS iON Career Edge – Young Professional', issuer: 'TCS iON', link: '' },
  { title: 'CodeForSuccess Course', issuer: 'Genie Ashwine', link: '' },
];

export const achievements = [
  { title: 'Solved 200+ questions on LeetCode', link: 'https://leetcode.com/u/Nikita_patidar/' },
  { title: 'Regular coding practice on HackerRank', link: '' },
];

// ---------- 9. Contact form ----------
// To receive messages in your inbox, create a free form at https://formspree.io
// (or use your own Spring Boot endpoint) and paste its URL here.
// If left empty, the form opens the visitor's email app pre-filled (mailto).
export const contactConfig = {
  formEndpoint: '',
};

// ---------- Navigation ----------
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'dsa', label: 'DSA' },
  { id: 'contact', label: 'Contact' },
];

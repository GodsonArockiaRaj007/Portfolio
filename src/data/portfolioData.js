// All real content extracted from Godson's resume.
// Centralizing it here means every component renders actual data —
// no placeholder copy anywhere on the site.

export const personal = {
  name: 'Godson Arockia Raj A',
  role: 'Full Stack Web Developer',
  rolesForTyping: [
    'Full Stack Web Developer',
    'Java & SQL Enthusiast',
    'CSE Student @ LICET',
    'Problem Solver',
  ],
  tagline:
    'Passionate Computer Science Engineering student crafting efficient, user-centric software.',
  about:
    'Passionate Computer Science Engineering student with skills in Full Stack Web Development, Java, SQL, and modern web technologies. Committed to developing efficient, user-centric solutions and eager to begin a professional career in software development. Seeking an opportunity to contribute to innovative projects, expand my technical expertise, and create meaningful impact within a forward-thinking organization.',
  email: 'godsonarockiaraj2005@gmail.com',
  phone: '+91 93449 58856',
  location: 'Chennai, Tamil Nadu, India',
  github: 'https://github.com/Godsonarockiaraj',
  githubHandle: 'github.com/Godsonarockiaraj',
  linkedin: 'https://www.linkedin.com/in/godson-arockia-raj',
  linkedinHandle: 'LinkedIn/godson-arockia-raj',
  resumeFile: '/Godson_Arockia_Raj_Resume.pdf',
}

export const education = [
  {
    id: 'edu-licet',
    institution: 'Loyola-ICAM College of Engineering and Technology (LICET), Chennai',
    degree: 'B.E. in Computer Science and Engineering',
    period: 'Sep 2022 – Present',
    detail: 'CGPA: 7.9 / 10.0',
    hash: 'a3f1c9',
  },
  {
    id: 'edu-hsc',
    institution: 'Ravilla KRA Vidhyashram, Kovilpatti, Tamil Nadu',
    degree: 'HSC – Computer Science Stream',
    period: 'Jun 2021 – May 2022',
    detail: 'Percentage: 90.02%',
    hash: '7e02b4',
  },
]

export const experience = [
  {
    id: 'exp-cookies',
    role: 'Software Developer Intern',
    company: 'Cookies Tech',
    period: 'Mar 2025 – May 2025',
    points: [
      'Designed and developed a responsive static website for a play school.',
      "Contributed to the front end of Planora, an event management platform.",
      'Strengthened skills in web development, teamwork, and real-world project implementation.',
    ],
    hash: 'f91d2a',
  },
]

export const skills = {
  Languages: [
    { name: 'Java', level: 80 },
    { name: 'SQL', level: 75 },
    { name: 'Python', level: 75 },
  ],
  Web: [
    { name: 'HTML', level: 85 },
    { name: 'CSS', level: 80 },
    { name: 'JavaScript', level: 75 },
    { name: 'React (Basics)', level: 60 },
  ],
  'Working Style': [
    { name: 'Problem Solving', level: 85 },
    { name: 'Adaptability', level: 85 },
    { name: 'Time Management', level: 80 },
  ],
}

export const projects = [
  {
    id: 'proj-traffic',
    title: 'Smart Traffic Management System',
    description:
      'An AI-based traffic management system using Python and OpenCV to detect and count vehicles from video input. Implements dynamic signal control logic based on traffic density to reduce congestion, applying computer vision and machine learning concepts for real-time, automated decision-making.',
    stack: ['Python', 'OpenCV', 'Computer Vision', 'Machine Learning'],
    github: 'https://github.com/Godsonarockiaraj',
    live: null,
    hash: '4b7c81',
  },
  {
    id: 'proj-voice2vision',
    title: 'VOICE2VISION — Assistive App for the Deaf',
    description:
      'Converts spoken commands into visual output. Captures voice input, transcribes it via speech recognition, and displays related images or visual results based on the recognized command — built with Python and speech/image processing libraries.',
    stack: ['Python', 'Speech Recognition', 'Image Processing'],
    github: 'https://github.com/Godsonarockiaraj',
    live: null,
    hash: '9f3e0c',
  },
  {
    id: 'proj-currency',
    title: 'Currency Converter Application',
    description:
      'A desktop Currency Converter built with Java and JavaFX. Users enter an amount, choose source and target currencies, and instantly view the converted result, with conversion logic powered by predefined exchange rates stored in HashMaps.',
    stack: ['Java', 'JavaFX', 'HashMaps'],
    github: 'https://github.com/Godsonarockiaraj',
    live: null,
    hash: 'c218a6',
  },
]

export const achievements = [
  {
    id: 'ach-pitch',
    title: 'Finalist (Top 6)',
    org: 'National Pitch-A-thon — VIT Chennai',
  },
  {
    id: 'ach-codethon',
    title: 'Runner-Up (2nd Place)',
    org: 'Codethon — LICET Chennai',
  },
  {
    id: 'ach-rmk',
    title: '3rd Place',
    org: 'Coding Challenge — RMK Chennai',
  },
  {
    id: 'ach-javelin',
    title: '1st Place, Javelin Throw',
    org: 'Zonals (2024, 2026)',
  },
]

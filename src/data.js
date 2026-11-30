import AgroSence from './assets/Home page.png'

export const profile = {
  name: 'Dhruv Shere',
  role: 'Software Engineer',
  company: 'Lumos Logic India LLP',
  location: 'Ahmedabad, India',
  email: 'sheredhruv@gmail.com',
  phone: '+91 9316846548',
  linkedin: 'https://www.linkedin.com/in/dhruv-shere/',
  github: 'https://github.com/DHRUV-SHERE',
  portfolio: 'https://portfolio-dhruvshere.vercel.app/',
}

export const stats = [
  { value: 99, suffix: '%+', label: 'Uptime across cloud deployments' },
  { value: 18, suffix: '+', label: 'Products and sites shipped' },
  { value: 6, suffix: '', label: 'Member team led, Smart India Hackathon internal round' },
  { value: 5, suffix: '', label: 'Hosting platforms: Hostinger VPS, Cloud Run, Firebase, Render, Vercel' },
]

/* Lumos Logic products. `flow` drives the little architecture diagram.
   `points` are short, code-verified feature bullets. */
export const companyWork = [
  {
    id: 'hrms-web', title: 'HRMS Web', kind: 'Enterprise HR, payroll & attendance',
    blurb: 'A multi-tenant HR platform for 100+ users: attendance, leave, payroll, onboarding and offboarding, with biometric device sync. Web and mobile share one backend.',
    points: ['Payroll runs with PF, ESIC and PT compliance and payslips', 'Biometric (ZKTeco) attendance sync with device and PIN mapping', 'Permission-matrix RBAC with custom roles, JWT and MFA'],
    flow: ['Employee', 'React app', 'Express API', 'PostgreSQL'],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT & RBAC', 'Cloudinary', 'Docker', 'Hostinger VPS'],
    links: [{ label: 'Live product', url: 'https://hrms.lumoslogic.com/' }], hue: 'orange',
  },
  {
    id: 'hrms-app', title: 'HRMS App', kind: 'Mobile companion for HRMS',
    blurb: 'A React Native app on the same backend as HRMS Web. After sign-in it routes each person to an employee, manager/HR or admin experience.',
    points: ['Check-in and out with location, breaks and geofence attendance', 'Leave, payslips, expenses, documents and approvals', 'Push notifications, OTA updates and Sentry error tracking'],
    flow: ['Mobile app', 'Auth & roles', 'HRMS API', 'PostgreSQL'],
    stack: ['Expo', 'React Native', 'TypeScript', 'TanStack Query', 'Zustand'],
    links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.lumoslogic.hrms' }], hue: 'blue',
  },
  {
    id: 'devtracker', title: 'DevTracker', kind: 'QA & project management platform',
    blurb: 'Replaces spreadsheet-based QA tracking with one multi-tenant tool for bugs, issues, test cycles, timesheets and team chat, with AI-assisted bug reports.',
    points: ['Bug lifecycle, test cases, cycles and requirement traceability', 'Gemini-powered project intelligence and fix prompts', 'Real-time chat, built-in CRM and quotes, and a Tauri desktop build'],
    flow: ['Bug report', 'Triage', 'Sprint board', 'Fix & verify'],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'JWT', 'Tauri'],
    links: [{ label: 'Live product', url: 'https://devtrackrbylumos.web.app/' }], hue: 'lime',
  },
  {
    id: 'docuflow', title: 'DocuFlow AI', kind: 'AI document automation',
    blurb: 'Describe a deal in plain language and get a structured quotation, invoice, proposal, SOW or NDA, then edit, version, share and export it as a PDF.',
    points: ['9 document types with an AI smart editor for natural-language edits', 'Groq primary and Gemini fallback, with retries', 'Public share links, client CRM and product catalogue'],
    flow: ['Plain-language brief', 'FastAPI + LLM', 'Convex', 'Chromium PDF'],
    stack: ['React', 'TypeScript', 'FastAPI', 'Convex', 'Groq', 'Gemini', 'Cloudinary'],
    links: [{ label: 'Live product', url: 'https://aidocs-lumoslogic.web.app/' }], hue: 'orange',
  },
  {
    id: 'recruitx', title: 'RecruitX', kind: 'Recruitment ecosystem website',
    blurb: 'The public face of the RecruitX product family (Flow, Meet and CRM): service pages, agency and candidate intake with resume upload, and lead routing to the team.',
    points: ['Separate agency and candidate landing flows', 'Lead capture forwarded to Slack and Google Apps Script', 'Prerendered pages for SEO'],
    flow: ['Visitor', 'Landing pages', 'Intake forms', 'Team inbox'],
    stack: ['React', 'TypeScript', 'Tailwind', 'Convex', 'Firebase'],
    links: [{ label: 'Live site', url: 'https://recruitx.web.app/' }], hue: 'blue',
  },
  {
    id: 'recruitx-crm', title: 'RecruitX CRM', kind: 'AI calling & recruitment CRM',
    blurb: 'A recruiting CRM whose AI voice agent phones candidates, runs the screening call and writes it up, so recruiters review outcomes instead of dialling.',
    points: ['Voice agents over SIP with transcripts, recordings and scorecards', 'CV and JD parsing with GPT, plus AI prompt generation', 'Clients, roles, submissions, teams and Stripe billing'],
    flow: ['Candidate list', 'AI voice call', 'Transcript', 'Scored report'],
    stack: ['Next.js', 'Convex', 'OpenAI', 'Bolna', 'ElevenLabs', 'Deepgram', 'Stripe'],
    links: [{ label: 'Live product', url: 'https://crm.recruitx-ai.com/' }], hue: 'blue',
  },
  {
    id: 'recruitx-meet', title: 'RecruitX Meet', kind: 'AI interview automation',
    blurb: 'An AI interviewer that joins Google Meet, listens, asks follow-ups out loud and produces a scored evaluation report after the interview.',
    points: ['Live loop: Deepgram speech-to-text, GPT-4o Mini, ElevenLabs voice', 'Scheduling with Google Calendar, recording and playback', 'Scorecards, candidate timeline and recruiter dashboard'],
    flow: ['Meeting', 'Recall AI bot', 'FastAPI + LLM', 'Scorecard'],
    stack: ['Next.js', 'Python', 'FastAPI', 'Convex', 'Recall AI', 'Deepgram', 'ElevenLabs', 'GPT-4o Mini'],
    links: [{ label: 'Live product', url: 'https://meet.recruitx-ai.com/' }], hue: 'lime',
  },
  {
    id: 'recruitflow', title: 'RecruitFlow', kind: 'Managed recruiter marketplace',
    blurb: 'Clients post jobs, the admin turns them into projects and opens them to a recruiter network, and every submission, interview, offer and payout is tracked in one pipeline.',
    points: ['Duplicate detection and locked candidate ownership', 'Interview scheduling with Google Meet, offers and joining reminders', 'Candidate portal, resume parser, payouts and Razorpay'],
    flow: ['Client job', 'Admin project', 'Recruiter network', 'Placement & payout'],
    stack: ['Next.js', 'Convex', 'Python', 'Gemini', 'Razorpay', 'Firebase App Hosting'],
    links: [{ label: 'Live product', url: 'https://flow.recruitx-ai.com/' }], hue: 'lime',
  },
  {
    id: 'chartbylumos', title: 'ChartByLumos', kind: 'AI data visualisation',
    blurb: 'Upload a CSV, Excel or JSON file, or paste raw text, and get cleaned, profiled data with recommended charts. Gemini suggests, a rule engine takes over offline.',
    points: ['8 chart types, exported as PNG, SVG or PDF', 'Model fallback chain with quota tracking, then offline rules', 'Automatic cleaning, de-duplication and column typing'],
    flow: ['Upload', 'Clean & profile', 'Gemini + fallback', 'ECharts'],
    stack: ['React', 'TypeScript', 'ECharts', 'Express', 'FastAPI', 'Convex', 'Firebase'],
    links: [{ label: 'Live product', url: 'https://chartbylumos.web.app' }], hue: 'orange',
  },
]

/* Client and company websites shipped at Lumos Logic. */
export const clientSites = [
  { id: 'lumoslogic', title: 'Lumos Logic', kind: 'Company website', year: '2026', blurb: 'The agency site: services, 8 service pages, case studies, a blog, careers and country landing pages, with an AI chatbot and animated hero.', points: ['Build-time prerendering and generated sitemap for SEO', 'LocalBusiness structured data and security headers', 'Careers listings served live from Convex'], stack: ['React', 'TypeScript', 'Tailwind', 'GSAP', 'Three.js', 'Convex', 'Firebase'], links: [{ label: 'Visit', url: 'https://lumoslogic.com/' }] },
  { id: 'truholidays', title: 'TruHolidays', kind: 'Travel agency website', year: '2026', blurb: 'A holiday-package site: filterable trip explorer, itineraries, hotels, galleries, blogs and one-tap WhatsApp enquiries.', points: ['Trips across 5 regions with detail pages', 'Travel-agency structured data, sitemap and cache headers'], stack: ['React', 'Tailwind', 'Firebase'], links: [{ label: 'Visit', url: 'https://truholidaysv3.web.app/' }] },
  { id: 'washcure', title: 'WashCure', kind: 'Laundry & franchise website', year: '2026', blurb: 'Brand site for a Gujarat laundry chain with a franchise funnel: ROI calculator, enquiry forms that email the team, and WhatsApp links.', points: ['Contact and franchise forms send email via a Firebase Function', 'Franchise ROI calculator and live counter from Firestore'], stack: ['React', 'TypeScript', 'Tailwind', 'Firebase Functions', 'Resend'], links: [{ label: 'Visit', url: 'https://washcure.in/' }] },
  { id: 'sglite', title: 'Shree Ganesh Polymers', kind: 'Manufacturing ERP', year: '2026', blurb: 'An internal production, inventory and GST system for a polycarbonate sheet manufacturer: bill of materials, daily production entry, purchases, sales and ledgers.', points: ['Admin and staff roles with row-level security', 'Stock statements and reports exported to Excel', 'CGST, SGST and IGST handling with integrity checks'], stack: ['React', 'TypeScript', 'Supabase', 'TanStack Query', 'ExcelJS'], links: [{ label: 'Visit', url: 'https://www.sglite.net/' }] },
  { id: 'orvix', title: 'Orvix Digital', kind: 'Marketing agency website', year: '2026', blurb: 'An animation-heavy agency site: 3D hero scenes, seven service pages, pricing, portfolio, case studies and a multi-step enquiry flow.', points: ['Three.js scenes and reduced-motion support', 'Dark and light themes, scripted lead-qualification chat'], stack: ['React', 'TypeScript', 'Tailwind', 'Three.js', 'Framer Motion', 'Firebase'], links: [{ label: 'Visit', url: 'https://orvix-e3c9e.web.app/' }] },
]

/* Personal and academic builds. */
export const bigBuilds = [
  { id: 'connectvista', title: 'ConnectVista', year: '2025–26', kind: 'Service marketplace', blurb: 'Seekers book verified providers, chat in real time and pay through Razorpay. Providers get subscriptions, a wallet and payouts; a separate admin app handles verification and oversight.', points: ['Booking with time slots, status history and Leaflet nearby search', 'Razorpay orders, signature checks, webhooks and refunds', 'Socket.io chat with typing and read receipts, plus a Gemini assistant'], stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Razorpay', 'JWT', 'Cloudinary'], links: [{ label: 'Live', url: 'https://newconnectvista.vercel.app/' }, { label: 'GitHub', url: 'https://github.com/DHRUV-SHERE/ConnectVista' }] },
  { id: 'pashumitra', title: 'PashuMitra', year: '2025', kind: 'Veterinary healthcare', blurb: 'Farmers, veterinary doctors and medical stores on one platform: live consultations, medicine search and orders, a community medicine bank and awareness campaigns.', points: ['Four roles with admin verification of doctors and stores', 'Socket.io consultation requests, approvals and chat', 'Expiry-aware store inventory with scheduled alerts'], stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind', 'Cloudinary'], links: [{ label: 'Live', url: 'https://pashumitra.vercel.app/' }, { label: 'GitHub', url: 'https://github.com/ProjectSGH/PashuMitra' }] },
  { id: 'agrosense', title: 'AgroSense', year: '2025', kind: 'Smart agriculture', blurb: 'A farmer-to-buyer crop marketplace with an agriculture-only AI chatbot, crop disease detection, government schemes and live mandi prices, in three languages. Led the team.', points: ['Crop listing with images and a one-open-order rule per buyer', 'Plant.id crop detection with daily quotas', 'Rotating refresh tokens, RBAC and an admin panel'], stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini', 'Groq', 'Cloudinary'], image: AgroSence, links: [{ label: 'Live', url: 'https://agrosence.vercel.app/' }, { label: 'GitHub', url: 'https://github.com/AgroSence/AgroSence' }] },
  { id: 'promptstudio', title: 'PromptStudio', year: '2024–now', kind: 'AI prompt optimiser', blurb: 'Pick a category and options and get an optimised prompt for your AI tool, with history, daily limits and a light/dark interface.', points: ['Gemini first, then OpenAI, then an offline template fallback', 'Five categories, batch generate and five enhancement styles', 'Refresh-token auth with per-day usage limits'], stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind', 'Gemini', 'OpenAI'], links: [{ label: 'Live', url: 'https://thepromptstudio.vercel.app/' }, { label: 'GitHub', url: 'https://github.com/DHRUV-SHERE/PromptStudio' }] },
]

export const smallBuilds = [
  // Old 2024 builds removed from the portfolio.
]

export const experience = [
  {
    period: 'Jul 2026 — Now',
    title: 'Software Engineer',
    type: 'Full-time',
    company: 'Lumos Logic India LLP',
    place: 'Ahmedabad',
    current: true,
    points: [
      'Build full-stack SaaS and AI products (HRMS, recruitment, QA management) with React, Next.js, Node.js, PostgreSQL, MongoDB and React Native.',
      'Design REST APIs with JWT auth and RBAC that serve web and mobile clients from shared backends.',
      'Integrate AI services (OpenAI, Deepgram, ElevenLabs, Recall AI) into interview automation and bug-tracking workflows.',
      'Own production deployments: VPS, domain and SSL, and releases on Hostinger, Cloud Run, Firebase, Render and Vercel.',
    ],
  },
  {
    period: 'Jan — Jun 2026',
    title: 'Software Development Intern',
    type: 'Internship',
    company: 'Lumos Logic India LLP',
    place: 'Ahmedabad',
    points: [
      'Built full-stack modules and API integrations with React, Node.js, Express, PostgreSQL and MongoDB.',
      'Tested and debugged features and supported production deployments across multiple products.',
      'Converted from intern to full-time engineer after six months.',
    ],
  },
]

export const skillLogos = [
  ['React', 'react'], ['Next.js', 'next'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'],
  ['Node.js', 'node'], ['Express', 'express'], ['Socket.io', 'socketio'], ['MongoDB', 'mongodb'],
  ['PostgreSQL', 'postgree'], ['MySQL', 'mysql'], ['Tailwind', 'tailwindcss'], ['Python', 'python'],
  ['Firebase', 'firebase'], ['Google Cloud Run', 'googlecloudrun'], ['AWS', 'aws'], ['Vercel', 'vercel'],
  ['Cloudinary', 'cloudinary'], ['Git', 'git'], ['Postman', 'postman'], ['Hostinger', 'hostinger'],
]

export const skillGroups = [
  { title: 'Frontend', items: ['React.js', 'Next.js', 'React Native', 'TypeScript', 'Tailwind CSS', 'GSAP & Framer Motion'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'Python & FastAPI', 'REST API design', 'JWT & RBAC', 'Socket.io'] },
  { title: 'Data', items: ['PostgreSQL', 'MongoDB', 'Convex', 'Supabase', 'MySQL'] },
  { title: 'AI & Voice', items: ['OpenAI GPT-4o Mini', 'Gemini & Groq', 'Deepgram', 'ElevenLabs', 'Recall AI', 'Prompt engineering'] },
  { title: 'Deploy', items: ['Hostinger VPS', 'Google Cloud Run', 'Firebase', 'Vercel & Render', 'Docker', 'Play Store publishing'] },
]

export const education = [
  { school: 'U.V. Patel College of Engineering, Ganpat University', degree: 'B.Tech, Information Technology', years: '2023 — 2026', score: '8.30', of: 'CGPA' },
  { school: 'Government Polytechnic College, Ahmedabad', degree: 'Diploma, Information Technology', years: '2020 — 2023', score: '8.19', of: 'CGPA' },
]

export const highlights = [
  { big: 'SIH', text: 'Led a 6-member team; selected in the internal Smart India Hackathon round.' },
  { big: '10+', text: 'Software products contributed to across HRTech, recruitment automation and enterprise tools.' },
  { big: 'RT', text: 'Real-time systems on Socket.io: chat, notifications and live workflows.' },
  { big: 'AI', text: 'LLM and voice features shipped: interview bots, AI calling, document and chart generation.' },
]

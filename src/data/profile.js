/**
 * Portfolio content sourced strictly from Siva_Priya_Resume.pdf
 * Spelling note: company name is "Haashtags" (double "a").
 */

export const PROFILE = {
  name: 'Siva Priya',
  monogram: 'SP',
  tagline: 'Graphic Designer, Video Editor and Photographer.',
  titleShort: 'Graphic Designer · Video Editor · Photographer',
  location: 'Tirunelveli, Tamil Nadu, India',
  email: 'sivapriya200506@gmail.com',
  phoneDisplay: '+91 63743 98094',
  phoneHref: '+916374398094',
  whatsappUrl: 'https://wa.me/916374398094',
  resumeUrl: '/Siva-Priya-Resume.pdf',
  objective:
    'To obtain an opportunity as a Graphic Designer or Digital Content Creator where I can apply my creative design skills, knowledge of graphic design software, and experience in video editing and photography to create engaging visual content while continuing to learn and grow professionally.',
  education: {
    degree: 'Bachelor of Arts',
    field: 'Journalism and Mass Communication',
    institution: "Fatima Women's College, Madurai",
    period: '2022–2025',
  },
  // Replace with your live Formspree form endpoint when ready, e.g. https://formspree.io/f/xxxxxxx
  formspreeEndpoint: '',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const EXPERIENCE_TIMELINE = [
  {
    index: '01',
    type: 'Work Experience',
    organization: 'Haashtags',
    role: 'Graphic Designer',
    duration: '6 months',
    description:
      'Designed creative posters, banners, flyers and logos with visually appealing layouts and effective brand communication.',
  },
  {
    index: '02',
    type: 'Work Experience',
    organization: 'TN News 24 Digital',
    role: 'Digital Content Creator',
    duration: 'Digital Media',
    description:
      'Edited news videos, created engaging short-form content, managed voice-over based visual storytelling, and designed thumbnails and promotional creatives in Photoshop to improve reach and engagement.',
  },
  {
    index: '03',
    type: 'Course & Training',
    organization: 'Graphic Designing Course',
    role: 'Practical Training',
    duration: '6 months',
    description:
      'Focused training in graphic design, creative layouts, poster, banner and flyer design, and logo creation.',
  },
  {
    index: '04',
    type: 'Internship & Additional Experience',
    organization: 'Vikatan',
    role: 'Editorial Department',
    duration: 'Internship',
    description:
      'Content writing, article creation, interview production, and social-media-ready content published on official platforms.',
  },
  {
    index: '05',
    type: 'Internship & Additional Experience',
    organization: 'Palani Studio',
    role: 'Photography',
    duration: 'Studio & Field',
    description:
      'Camera operations, shooting techniques, studio equipment handling, training students in camera handling, a documentary seminar on tribal communities, and a field visit to Selur, Nagapattinam.',
  },
  {
    index: '06',
    type: 'Internship & Additional Experience',
    organization: 'Asimaha Photography and Ads',
    role: 'Photography & Design',
    duration: 'Post-Production',
    description:
      'Album design, photo editing and retouching, and client-focused post-production workflow.',
  },
];

export const TOOLS = [
  {
    name: 'Premiere Pro',
    vendor: 'Adobe',
    badge: 'Pr',
    bg: '#1E1145',
    fg: '#B9A4FF',
    border: '#6C4CE0',
  },
  {
    name: 'Photoshop',
    vendor: 'Adobe',
    badge: 'Ps',
    bg: '#0D2238',
    fg: '#5BB8FF',
    border: '#2A7EC9',
  },
  {
    name: 'Illustrator',
    vendor: 'Adobe',
    badge: 'Ai',
    bg: '#331A09',
    fg: '#FF9E2C',
    border: '#C96D12',
  },
  {
    name: 'InDesign',
    vendor: 'Adobe',
    badge: 'Id',
    bg: '#3A0E24',
    fg: '#FF5AA3',
    border: '#C8128A',
  },
  {
    name: 'CorelDRAW',
    vendor: 'Corel',
    badge: 'CD',
    bg: '#113019',
    fg: '#68DC74',
    border: '#2E9B3B',
  },
];

export const CORE_SKILLS = [
  'Graphic Designing',
  'Video Editing',
  'Content Writing',
  'Photography',
  'Communication',
  'Visual Storytelling',
];

export const SERVICES = [
  {
    index: '01',
    title: 'Posters & Banners.',
    description: 'High-impact print and digital layouts built for clear brand communication.',
    tag: 'PRINT & DIGITAL',
  },
  {
    index: '02',
    title: 'Flyers & Brand Creatives.',
    description: 'Promotional flyers and campaign visuals with balanced hierarchy and typography.',
    tag: 'CAMPAIGNS',
  },
  {
    index: '03',
    title: 'Logo Design.',
    description: 'Distinctive brand marks designed for clarity across digital and print formats.',
    tag: 'IDENTITY',
  },
  {
    index: '04',
    title: 'Thumbnails & Social Media Creatives.',
    description: 'Scroll-stopping thumbnails and promotional creatives crafted in Photoshop.',
    tag: 'REACH & ENGAGEMENT',
  },
  {
    index: '05',
    title: 'Video Editing.',
    description: 'Short-form edits, news videos, and voice-over based visual storytelling.',
    tag: 'MOTION',
  },
  {
    index: '06',
    title: 'Photo Editing & Album Design.',
    description: 'Retouching, image enhancement, layout finishing, and album post-production.',
    tag: 'PHOTOGRAPHY',
  },
];

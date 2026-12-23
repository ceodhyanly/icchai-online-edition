import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import Edition2026Bar from '@/components/Edition2026Bar'

export const metadata: Metadata = {
  title: { absolute: 'ICCH-AI 2026 (Inaugural Edition) | ICCH-AI' },
  description: 'Archive of ICCH-AI 2026, the inaugural International Conference on Contemplative HealthTech and AI, held online on 22–23 October 2026.',
  alternates: { canonical: '/2026' },
}

/* ── SVG Icons – hand-drawn style, no emojis ── */
function IconBrain() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4c-3.3 0-6 2-6 5 0 1.2.5 2.3 1.3 3.1C7.5 13 7 14.4 7 16c0 3.3 2.7 5 6 5" />
      <path d="M14 4c3.3 0 6 2 6 5 0 1.2-.5 2.3-1.3 3.1.8.9 1.3 2.3 1.3 3.9 0 3.3-2.7 5-6 5" />
      <path d="M9.2 9.5C8 10.3 7 11.6 7 13M18.8 9.5C20 10.3 21 11.6 21 13" />
      <line x1="14" y1="9" x2="14" y2="16" />
    </svg>
  )
}
function IconLotus() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 22c0 0-6-3-6-9 0-2 1-3.5 3-4" />
      <path d="M14 22c0 0 6-3 6-9 0-2-1-3.5-3-4" />
      <path d="M14 9c0-3 1.5-5 4-5 0 3-1.5 7-4 8" />
      <path d="M14 9c0-3-1.5-5-4-5 0 3 1.5 7 4 8" />
      <path d="M10 13c-1.5 0-4-1-4-4 2.5.3 5 2 5 5" />
      <path d="M18 13c1.5 0 4-1 4-4-2.5.3-5 2-5 5" />
      <line x1="14" y1="22" x2="14" y2="24" />
    </svg>
  )
}
function IconCircuit() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="10" width="8" height="8" rx="1" />
      <line x1="14" y1="4" x2="14" y2="10" /><circle cx="14" cy="4" r="1.2" fill="currentColor" stroke="none" />
      <line x1="14" y1="18" x2="14" y2="24" /><circle cx="14" cy="24" r="1.2" fill="currentColor" stroke="none" />
      <line x1="4" y1="14" x2="10" y2="14" /><circle cx="4" cy="14" r="1.2" fill="currentColor" stroke="none" />
      <line x1="18" y1="14" x2="24" y2="14" /><circle cx="24" cy="14" r="1.2" fill="currentColor" stroke="none" />
      <line x1="6" y1="6" x2="10" y2="10" /><circle cx="6" cy="6" r="1.2" fill="currentColor" stroke="none" />
      <line x1="22" y1="6" x2="18" y2="10" /><circle cx="22" cy="6" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}
function IconWave() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3,14 7,14 9,8 11,20 13,11 15,17 17,7 19,21 21,14 25,14" />
    </svg>
  )
}
function IconHospital() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="6" width="18" height="18" rx="1" />
      <line x1="14" y1="10" x2="14" y2="18" /><line x1="10" y1="14" x2="18" y2="14" />
      <path d="M5 10h18" />
    </svg>
  )
}
function IconBalance() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="14" y1="4" x2="14" y2="24" />
      <line x1="6" y1="8" x2="22" y2="8" />
      <path d="M6 8 C4 10 4 13 6 14 8 13 8 10 6 8Z" />
      <path d="M22 8 C20 10 20 13 22 14 24 13 24 10 22 8Z" />
      <line x1="9" y1="24" x2="19" y2="24" />
    </svg>
  )
}

const pillars = [
  {
    n: '01', title: 'Contemplative Neuroscience & Self-Regulation', Icon: IconBrain,
    areas: ['Neuroimaging & EEG of long-term meditators', 'Heart rate variability & vagal tone', 'Physiology of pranayama & paced breathing', 'Polyvagal & autonomic nervous system research', 'Clinical evidence for mindfulness-based interventions'],
  },
  {
    n: '02', title: 'Yoga, Ayurveda & Indian Knowledge Systems', Icon: IconLotus,
    areas: ['Foundations of yoga therapy', 'Ayurvedic frameworks for mind-body health', 'Svara Shastra & nasal-airflow practices', 'Classical textual traditions & scientific interpretation', 'Buddhist & Daoist contemplative frameworks'],
  },
  {
    n: '03', title: 'AI & Digital Therapeutics', Icon: IconCircuit,
    areas: ['AI-powered posture & breath recognition', 'Meditation-state classification & digital phenotyping', 'Personalised learning platforms', 'Generative AI tutors & coaching systems', 'App-based digital therapeutics & clinical trials'],
  },
  {
    n: '04', title: 'Biofeedback, Wearables & Biosignal Science', Icon: IconWave,
    areas: ['HRV & biofeedback wearable design', 'Real-time physiological monitoring', 'Compression-garment & nasal-airflow sensing', 'Signal processing for biofeedback applications', 'Biosignal integration into digital health platforms'],
  },
  {
    n: '05', title: 'Clinical Translation & Digital Health Delivery', Icon: IconHospital,
    areas: ['Telehealth delivery of yoga therapy & mindfulness', 'Clinical trial design for digital interventions', 'Integration into existing healthcare systems', 'Accessibility & scalability of evidence-based delivery', 'Regulatory & policy considerations'],
  },
  {
    n: '06', title: 'Ethics, Responsibility & the Future of the Field', Icon: IconBalance,
    areas: ['Data privacy and ethics in mental health AI', 'Cultural authenticity in technological translation', 'Transparency and safety in AI-mediated tools', 'Encoding contemplative practice into algorithms', 'Policy frameworks: AYUSH, DST, WHO'],
  },
]

const mainPartners = [
  {
    name: 'YogaXBiofeedback Pvt Ltd',
    dept: 'Dhyanly',
    role: 'Primary Organiser',
    desc: 'AI-powered software and hardware for mind-body and biofeedback sciences. Developer of wearable biosignal platforms and digital health tools for contemplative practice.',
    logo: '/images/dhyanlylogo-normalized.png',
    logoAlt: 'YogaXBiofeedback Pvt Ltd (Dhyanly)',
    wide: false,
  },
  {
    name: 'University of Central Florida',
    dept: 'The India Center',
    role: 'Convening Institution',
    desc: "UCF's dedicated centre for India-focused research, education and cultural engagement. Convening academic home for ICCH-AI 2026.",
    logo: '/images/ucf-normalized.png',
    logoAlt: 'University of Central Florida',
    wide: false,
  },
  {
    name: 'IIT Mandi',
    dept: 'Indian Knowledge System and Mental Health Applications (IKSMHA) Centre',
    role: 'Co-Organising Partner',
    desc: "IIT Mandi's interdisciplinary centre bringing together Indian Knowledge Systems, cognitive science and mental health research, contributing researchers and speakers across the conference's programme.",
    logo: '/images/iit-mandi-logo.png',
    logoAlt: 'IIT Mandi',
    wide: false,
  },
  {
    name: 'Notre Dame of Maryland University',
    dept: 'School of Integrative Health (SOIH)',
    role: 'Institutional Partner',
    desc: 'Baltimore, MD. Graduate home of accredited yoga therapy and integrative health programs within a liberal-arts tradition.',
    logo: '/images/ndmulogo-normalized.png',
    logoAlt: 'Notre Dame of Maryland University',
    wide: false,
  },
  {
    name: 'IIT Ropar',
    dept: 'Centre of Excellence on Indian (Indigenous) Knowledge Systems (CoE-IKS)',
    role: 'Institutional Partner',
    desc: "IIT Ropar's dedicated centre advancing interdisciplinary research and scholarship on India's classical and contemporary knowledge traditions.",
    logo: '/images/iit-ropar-logo-normalized.png',
    logoAlt: 'IIT Ropar',
    wide: false,
  },
  {
    name: 'IHFC, IIT Delhi',
    dept: 'I-Hub Foundation for Cobotics',
    role: 'Tech Partner',
    desc: "IIT Delhi's Technology Innovation Hub under India's National Mission on Interdisciplinary Cyber-Physical Systems (NM-ICPS), advancing cobotics, AI and applied deep-tech across healthcare and assistive technology.",
    logo: '/images/ihfc-iit-delhi-logo-normalized.png',
    logoAlt: 'IHFC, IIT Delhi',
    wide: false,
  },
  {
    name: 'Loyola Marymount University',
    dept: 'Bellarmine College of Liberal Arts, MA in Yoga Studies',
    role: 'Academic Partner — USA',
    desc: 'Los Angeles, CA. Home to the MA in Yoga Studies and the Doshi Professorship in Indic and Comparative Theology within a Jesuit liberal-arts tradition.',
    logo: '/images/lmulogo-normalized.png',
    logoAlt: 'Loyola Marymount University',
    wide: false,
  },
  {
    name: 'South Asian Studies Association',
    dept: 'SASA',
    role: 'Scholarly Partner — USA',
    desc: "A scholarly and cultural association dedicated to understanding South Asia's cultures, histories, issues and opportunities — hosting annual conferences, peer-reviewed journals and recognition programs across the field.",
    logo: '/images/sasalogo-normalized.png',
    logoAlt: 'South Asian Studies Association (SASA)',
    wide: false,
  },
  {
    name: 'Bṛhat',
    dept: 'A Culture Engine for Bhārata',
    role: 'IKS Knowledge Partner',
    desc: 'An education and culture platform advancing Indian Knowledge Systems through courses, research and cultural programs. Joining ICCH-AI 2026 in person for the launch, with academic outreach, event coverage and sponsor engagement alongside it.',
    logo: '/images/brihatlogo-normalized.png',
    logoAlt: 'Bṛhat',
    wide: false,
  },
]

const speakerInstitutions = [
  { logo: '/images/utah.png', alt: 'University of Utah', name: 'University of Utah' },
  { logo: '/images/ucf-removebg-preview.png', alt: 'University of Central Florida', name: 'UCF' },
  { logo: '/images/ndmulogo-removebg-preview.png', alt: 'Notre Dame of Maryland University', name: 'NDMU' },
  { logo: '/images/lmulogo.webp', alt: 'Loyola Marymount University', name: 'LMU' },
  { logo: '/images/sasalogo.png', alt: 'South Asian Studies Association', name: 'SASA' },
  { logo: '/images/oxfordlogo.png', alt: 'University of Oxford', name: 'University of Oxford' },
  { logo: '/images/harvard-medical-school-logo.png', alt: 'Harvard Medical School', name: 'Harvard Medical School' },
  { logo: '/images/uva-logo.png', alt: 'University of Virginia', name: 'University of Virginia' },
  { logo: '/images/otago-logo.jpg', alt: 'University of Otago', name: 'University of Otago' },
  { logo: '/images/bar-ilan-logo.png', alt: 'Bar-Ilan University', name: 'Bar-Ilan University' },
  { logo: '/images/lleida-logo.webp', alt: 'Universitat de Lleida', name: 'Universitat de Lleida' },
  { logo: '/images/stanford-medicine.png', alt: 'Stanford University School of Medicine', name: 'Stanford Medicine' },
  { logo: '/images/harvard-divinity-school.png', alt: 'Harvard Divinity School', name: 'Harvard Divinity School' },
  { logo: '/images/ucsd.png', alt: 'University of California San Diego', name: 'UCSD' },
  { logo: '/images/iit-mandi-logo.png', alt: 'Indian Institute of Technology, Mandi', name: 'IIT Mandi' },
  { logo: '/images/university-of-groningen.jpg', alt: 'University of Groningen', name: 'University of Groningen' },
  { logo: '/images/iit-delhi-logo.png', alt: 'Indian Institute of Technology, Delhi', name: 'IIT Delhi' },
  { logo: '/images/iit-kanpur-logo.jpg', alt: 'Indian Institute of Technology, Kanpur', name: 'IIT Kanpur' },
  { logo: '/images/nimhans-logo.jpg', alt: 'National Institute of Mental Health and Neurosciences (NIMHANS), Bengaluru', name: 'NIMHANS' },
  { logo: '/images/iisc-logo.png', alt: 'Indian Institute of Science (IISc), Bengaluru', name: 'IISc Bengaluru' },
]

const organizers = [
  {
    name: 'Shri Akhilesh Mishra',
    role: 'Patron, ICCH-AI 2026',
    subrole: 'Former Ambassador of India to Ireland · High Commissioner to the Maldives',
    affiliation: 'Indian Foreign Service (Retd.)',
    photo: '/speakers/akhilesh-mishra.jpeg',
    profileUrl: 'https://ie.linkedin.com/in/akhilesh-mishra-002456b6',
  },
  {
    name: 'Prof. Christopher Key Chapple',
    role: 'Mentor, ICCH-AI 2026',
    subrole: 'Doshi Professor of Indic and Comparative Theology',
    affiliation: 'Loyola Marymount University',
    photo: '/speakers/christopher-key-chapple.jpg',
    profileUrl: 'https://scholars.lmu.edu/en/persons/christopher-chapple/',
  },
  {
    name: 'Dr. Ishwar V. Basavaraddi',
    role: 'Mentor, ICCH-AI 2026',
    subrole: 'Director & Professor, Centre for Yoga, Wellness and Integrative Medicine, MGUMST Jaipur · Former Director, Morarji Desai National Institute of Yoga',
    affiliation: 'Ministry of AYUSH, Government of India (Former)',
    photo: '/organizers/ishwar-basavaraddi.jpg',
    profileUrl: 'http://www.yogaiya.in/profile/dr-ishwar-v-basavaraddi/',
  },
  {
    name: 'Prof. Subir Kumar Saha',
    role: 'Mentor, ICCH-AI 2026',
    subrole: 'Project Director, IHFC, IIT Delhi',
    affiliation: 'I-Hub Foundation for Cobotics (IHFC), IIT Delhi',
    photo: '/organizers/subir-kumar-saha.png',
    profileUrl: 'https://mech.iitd.ac.in/faculty-profile/152',
  },
  {
    name: 'Prof. Amy Wheeler-Mantoan',
    role: 'Chair, Academic Programme Committee',
    subrole: '',
    affiliation: 'Notre Dame of Maryland University',
    photo: '/organizers/amy-wheeler-mantoan.jpg',
    profileUrl: 'https://www.ndm.edu/directory/amy-wheeler-mantoan',
  },
  {
    name: 'Dr. Sangita Garg',
    role: 'Institutional Advisor, ICCH-AI 2026',
    subrole: 'Vice President & Head of R&D, IHFC, IIT Delhi',
    affiliation: 'I-Hub Foundation for Cobotics (IHFC), IIT Delhi',
    photo: '/organizers/sangita-garg.jpg',
    profileUrl: 'https://in.linkedin.com/in/dr-sangita-garg-69448711',
  },
  {
    name: 'Dr. Steve Haberlin',
    role: 'Co-Convener and Head of Global Outreach, ICCH-AI 2026',
    subrole: '',
    affiliation: 'University of Central Florida',
    photo: '/organizers/steve-haberlin.jpg',
    profileUrl: 'https://ccie.ucf.edu/person/steve-haberlin/',
  },
  {
    name: 'Satyam Tiwari',
    role: 'Founder and Convener, ICCH-AI 2026',
    subrole: 'Head of Program, Technology & Production',
    affiliation: 'Founder, YogaXBiofeedback Pvt Ltd (Dhyanly)',
    photo: '/organizers/satyamtiwaripic.png',
    profileUrl: 'https://www.dhyanly.com',
  },
  {
    name: 'Raghava Krishna',
    role: 'Head of Indian Outreach, ICCH-AI 2026',
    subrole: '',
    affiliation: 'Founder & CEO, Bṛhat',
    photo: '/organizers/raghava-krishna.jpeg',
    profileUrl: 'https://www.brhat.in',
  },
  {
    name: 'Dr. Aditya Rajput',
    role: 'Head of IKS Outreach, ICCH-AI 2026',
    subrole: 'Coordinator, Manana: The Contemplative Futures Roundtable',
    affiliation: 'Assistant Professor, Civil Engineering · Centre of Excellence on Indian Knowledge Systems (CoE-IKS), IIT Ropar',
    photo: '/organizers/aditya-rajput.png',
    profileUrl: 'https://www.iitrpr.ac.in/node/3535',
  },
]

const extendedTeam = [
  {
    name: 'Rudrakshi Tomar',
    role: 'Head of Communications, ICCH-AI 2026',
    affiliation: 'YogaXBiofeedback Pvt Ltd (Dhyanly)',
    photo: '/organizers/rudrakshi-tomar.png',
    profileUrl: 'https://www.dhyanly.com',
  },
  {
    name: 'Deokrishna Kumar Choudhary',
    role: 'Head of Programme Engagement, ICCH-AI 2026',
    affiliation: 'Doctoral Researcher, IIT Mandi · Founder, Circular Bioinnovation',
    photo: '/organizers/deokrishna-kumar-choudhary.png',
    profileUrl: 'https://in.linkedin.com/in/deokrishna-kumar-choudhary-31a46b189',
  },
  {
    name: 'Aditya Pandey',
    role: 'Head of International Operations, ICCH-AI 2026',
    affiliation: 'YogaXBiofeedback Pvt Ltd (Dhyanly)',
    photo: '/organizers/aditya-pandey.jpg',
    profileUrl: 'https://www.dhyanly.com',
  },
  {
    name: 'Dr. Roushani Kalia',
    role: 'Ayurveda Programme Head, ICCH-AI 2026',
    affiliation: 'MD (Dravyaguna Vigyana) · Asst. Professor, Shri Dhanwantry Ayurvedic College & Hospital, Chandigarh',
    photo: '/organizers/roushani-kalia.jpg',
    profileUrl: 'https://www.sdach.ac.in',
  },
  {
    name: 'Kavita Krishna Meegama',
    role: 'Head, University Relations, ICCH-AI 2026',
    affiliation: 'Bṛhat',
    photo: '/organizers/kavita-krishna-meegama.png',
    profileUrl: 'https://www.brhat.in',
  },
  {
    name: 'Sai Priya Chodavarapu',
    role: 'Head of Programme Documentation, ICCH-AI 2026',
    affiliation: 'Senior Research Fellow, Bṛhat',
    photo: '/organizers/sai-priya-chodavarapu.jpg',
    profileUrl: 'https://www.brhat.in',
  },
  {
    name: 'Tanya Fransz',
    role: 'Head of Media & Promotion, ICCH-AI 2026',
    affiliation: 'Assistant Manager - Content, Bṛhat',
    photo: '/organizers/tanya-fransz.jpg',
    profileUrl: 'https://www.brhat.in',
  },
  {
    name: 'Shivangi Sharma',
    role: 'Social Media Lead, ICCH-AI 2026',
    affiliation: 'PhD Research Scholar, Yoga, Shoolini University · Gold Medalist, B.Sc. & M.Sc. Yoga',
    photo: '/organizers/shivangi-sharma.jpeg',
    profileUrl: 'https://shooliniuniversity.com',
  },
]

const speakers = [
  {
    name: 'Shri Akhilesh Mishra',
    title: 'Former Ambassador of India to Ireland · High Commissioner to the Maldives',
    affiliation: 'Indian Foreign Service (Retd.)',
    affiliationUrl: '',
    profileUrl: 'https://ie.linkedin.com/in/akhilesh-mishra-002456b6',
    photo: '/speakers/akhilesh-mishra.jpeg',
    bio: "Three decades of senior diplomacy followed by independent study of Sanskrit philosophical texts. His close reading of the Yoga Sutra and Upanishads situates India's contemplative heritage at the centre of a living intellectual tradition.",
  },
  {
    name: 'Prof. Rajeev Ahuja',
    title: 'Director, IIT Ropar · Professor of Computational Materials Science, Uppsala University',
    affiliation: 'Indian Institute of Technology Ropar',
    affiliationUrl: 'https://www.iitrpr.ac.in',
    profileUrl: 'https://www.iitrpr.ac.in/director',
    photo: '/speakers/rajeev-ahuja.jpg',
    bio: 'Director of IIT Ropar since 2021 and, for over three decades, Professor of Computational Materials Science at Uppsala University, Sweden. A globally cited researcher in energy-storage materials and high-pressure condensed-matter physics, he is a Fellow of the Royal Society of Chemistry and the American Physical Society, with more than 1,200 peer-reviewed papers to his name.',
  },
  {
    name: 'Dr. Sat Bir Singh Khalsa',
    title: 'Corresponding Member of the Faculty of Medicine · Lead Investigator, Division of Sleep and Circadian Medicine, Brigham and Women’s Hospital',
    affiliation: 'Harvard Medical School',
    affiliationUrl: 'https://hms.harvard.edu',
    profileUrl: 'https://sleep.hms.harvard.edu/faculty-staff/sat-bir-singh-khalsa',
    photo: '/speakers/sat-bir-khalsa.jpg',
    bio: 'A leading researcher on the science of yoga and meditation for over four decades. He is Editor-in-Chief of the International Journal of Yoga Therapy, lead editor of The Principles and Practice of Yoga in Health Care, and Director of Research at the Kripalu Center and the Kundalini Research Institute, with clinical trials on yoga for anxiety, insomnia and occupational stress.',
  },
  {
    name: 'Dr. Sara Lazar',
    title: 'Associate Researcher, Psychiatry, Massachusetts General Hospital · Assistant Professor in Psychology, Department of Psychiatry',
    affiliation: 'Harvard Medical School · Massachusetts General Hospital',
    affiliationUrl: 'https://hms.harvard.edu',
    profileUrl: 'https://researchers.mgh.harvard.edu/profile/186188/Sara-Lazar',
    photo: '/speakers/sara-lazar.jpg',
    bio: 'A pioneer of the neuroscience of meditation. Her MRI studies at Massachusetts General Hospital were among the first to show that mindfulness and yoga practice are associated with measurable changes in brain structure — cortical thickness, grey-matter density in the hippocampus, and amygdala volume — reshaping how the field understands neuroplasticity and contemplative training.',
  },
  {
    name: 'Dr. Balachundhar Subramaniam',
    title: 'Professor of Anesthesiology, Harvard Medical School · Director, Sadhguru Center for a Conscious Planet',
    affiliation: 'Beth Israel Deaconess Medical Center',
    affiliationUrl: 'https://www.bidmc.org',
    profileUrl: 'https://projects.iq.harvard.edu/subramaniamresearchlab/people/balachundhar-subramaniam',
    photo: '/speakers/bala-subramaniam.jpg',
    bio: 'Professor of Anesthesiology at Harvard Medical School and Director of the Sadhguru Center for a Conscious Planet — Enhancing Consciousness, Cognition and Compassion — at Beth Israel Deaconess Medical Center, where he also directs the Center for Anesthesia Research Excellence (CARE). His research bridges perioperative clinical outcomes with the neuroscience of meditation and consciousness.',
  },
  {
    name: 'Prof. (Dr.) Tankeshwar Kumar',
    title: 'Vice-Chancellor · Professor of Physics',
    affiliation: 'Central University of Haryana',
    affiliationUrl: 'https://cuh.ac.in',
    profileUrl: 'https://en.everybodywiki.com/Tankeshwar_Kumar',
    photo: '/speakers/tankeshwar-kumar.jpg',
    bio: 'Vice-Chancellor of the Central University of Haryana and a theoretical solid-state physicist, previously Vice-Chancellor of Guru Jambheshwar University of Science and Technology, Hisar. He earned his PhD in Theoretical Solid State Physics from Panjab University and held a postdoctoral fellowship at the International Centre for Theoretical Physics, Trieste, with research cited more than 2,400 times.',
  },
  {
    name: 'Dr. Manish Saggar',
    title: 'Associate Professor of Psychiatry & Behavioral Sciences · Director, Brain Dynamics Lab',
    affiliation: 'Stanford University School of Medicine',
    affiliationUrl: 'https://med.stanford.edu',
    profileUrl: 'https://med.stanford.edu/profiles/manish-saggar',
    photo: '/speakers/manish-saggar.jpg',
    bio: "Directs the Brain Dynamics Lab at Stanford, developing computational methods — using fMRI, EEG and fNIRS — that anchor psychiatric diagnosis in biological features such as neural circuits and spatiotemporal brain dynamics. His NIH Director's New Innovator Award-funded research also examines brain dynamics underlying learning, creativity and team performance.",
  },
  {
    name: 'Dr. Sanjay Mishra, IAS',
    title: 'IAS Officer · AYUSH & Wellness Policy, Governance Reforms and Citizen-Centric Innovation',
    affiliation: 'Government of Madhya Pradesh',
    affiliationUrl: '',
    profileUrl: 'https://www.linkedin.com/in/dr-sanjay-mishra-ias-17a19526b',
    photo: '/speakers/sanjay-mishra.webp',
    bio: 'An IAS officer of the Madhya Pradesh cadre working on public policy, governance reforms and sustainable development, with a particular focus on AYUSH and wellness policy and citizen-centric innovation. Trained at the Lal Bahadur Shastri National Academy of Administration (LBSNAA), with further fellowships and programmes at the United Nations, the Korea Development Institute, the National University of Singapore and Syracuse University.',
  },
  {
    name: 'Dr. Swayam Bagaria',
    title: 'Assistant Professor of Hindu Studies',
    affiliation: 'Harvard Divinity School',
    affiliationUrl: 'https://www.hds.harvard.edu',
    profileUrl: 'https://www.hds.harvard.edu/people/swayam-bagaria',
    photo: '/speakers/swayam-bagaria.jpg',
    bio: 'An anthropologist of religion whose work combines computational, cognitive and socio-cultural methods to study the formation and persistence of religious belief in contemporary India. His research examines the relationship between classical and popular Hinduism, and separately, the relation between spirituality and mental health in India over the past century; at HDS he teaches a year-long course on the history of psychotherapy and psychiatry in India.',
  },
  {
    name: 'Dr. Eric Garland',
    title: 'Endowed Professor in Health Sciences, T. Denny Sanford Institute for Empathy and Compassion · Director, UCSD ONEMIND',
    affiliation: 'University of California San Diego',
    affiliationUrl: 'https://www.ucsd.edu',
    profileUrl: 'https://www.drericgarland.com',
    photo: '/speakers/eric-garland.jpg',
    bio: 'Developer of Mindfulness-Oriented Recovery Enhancement (MORE), a neuroscience-informed therapy for addiction, chronic pain and emotional distress validated across more than 16 clinical trials and over $90 million in NIH funding. Appointed by NIH Director Francis Collins to the HEAL Initiative’s Multi-Disciplinary Working Group, he has been identified as the most prolific author of mindfulness research in the world.',
  },
  {
    name: 'Dr. Winson Yang',
    title: 'Junior Faculty and Instructor, Harvard Medical School · Massachusetts General Hospital',
    affiliation: 'Harvard Medical School',
    affiliationUrl: 'https://meditation.mgh.harvard.edu/',
    profileUrl: 'https://meditation.mgh.harvard.edu/',
    photo: '/speakers/winson-yang.jpeg',
    bio: 'An instructor in the Meditation Research Program at Massachusetts General Hospital and Harvard Medical School, working with Matthew Sacchet. His research develops methods for understanding the mechanisms and outcomes of advanced meditation, using high-field neuroimaging to characterise brain reorganisation during advanced meditation. He is also interested in electrophysiological mechanisms and body-brain coupling during advanced meditation, alongside developing psychometric instruments that capture the phenomenology and outcomes of advanced meditation.',
  },
  {
    name: 'Prof. Christopher Key Chapple',
    title: 'Doshi Professor of Indic and Comparative Theology · Director, MA in Yoga Studies · Department of Theological Studies',
    affiliation: 'Loyola Marymount University',
    affiliationUrl: 'https://www.lmu.edu',
    profileUrl: 'https://scholars.lmu.edu/en/persons/christopher-chapple/',
    photo: '/speakers/christopher-key-chapple.jpg',
    bio: 'Holds the Doshi Chair in Indic and Comparative Theology at LMU and has authored more than twenty books tracing yoga, Jainism and Buddhism from classical textual sources through to contemporary practice and ecology.',
  },
  {
    name: 'Dr. Michael R. Sheehy',
    title: 'Research Associate Professor, Department of Religious Studies · Director of Research, Contemplative Sciences Center',
    affiliation: 'University of Virginia',
    affiliationUrl: 'https://csc.virginia.edu/',
    profileUrl: 'https://csc.virginia.edu/people/michael-sheehy',
    photo: '/speakers/michael-sheehy.jpg',
    bio: "Specialist in Tibetan Buddhism and the phenomenology of contemplative practice. As Director of Research at UVA's Contemplative Sciences Center he founded the CIRCL Contemplative Innovation + Research Co-Lab, a transdisciplinary lab studying contemplation through cultural, historical, phenomenological and neurophysiological lenses, and is Editor-in-Chief of the Journal of Contemplative Studies.",
  },
  {
    name: 'Prof. Prerna Gaur',
    title: 'Former Director, NSUT West Campus · Professor, Instrumentation and Control Engineering',
    affiliation: 'Netaji Subhas University of Technology (NSUT), Delhi',
    affiliationUrl: 'https://nsut.ac.in',
    profileUrl: 'https://nsut.ac.in/en/node/546',
    photo: '/speakers/prerna-gaur.jpeg',
    bio: "Founder Head of the Instrumentation and Control and Electrical Engineering departments at NSUT and, since 2021, Director of its West Campus. The first woman to chair the IEEE India Council, she has more than 220 papers in international journals and IEEE conferences and has guided over 200 undergraduate and master's students and 16 PhD scholars in artificial intelligence and control.",
  },
  {
    name: 'Prof. Ithamar Theodor',
    title: 'Professor of Hindu and Indian Studies, Department of Asian Studies',
    affiliation: 'Bar-Ilan University',
    affiliationUrl: 'https://www.biu.ac.il/en',
    profileUrl: 'https://barav.biu.ac.il/en/IthamarTheodor',
    photo: '/speakers/ithamar-theodor.jpg',
    bio: 'Scholar of the Bhagavad-gītā and Bhāgavata Purāṇa and of comparative Hindu–Jewish and Indian–Chinese philosophy. A graduate of the Theology Faculty at Oxford and Life Member of Clare Hall, Cambridge, he founded the Jewish–Asian annual conference in 2012 and has authored six books, including The Bhagavad-gita: A Critical Introduction (2021).',
  },
  {
    name: 'Dr. Ishwar V. Basavaraddi',
    title: 'Director & Professor, Centre for Yoga, Wellness and Integrative Medicine · Former Director, Morarji Desai National Institute of Yoga',
    affiliation: 'Mahatma Gandhi University of Medical Sciences and Technology, Jaipur',
    affiliationUrl: '',
    profileUrl: 'http://www.yogaiya.in/profile/dr-ishwar-v-basavaraddi/',
    photo: '/organizers/ishwar-basavaraddi.jpg',
    bio: "A principal architect of India's national and international yoga policy, credited for his role in developing the Common Yoga Protocol adopted for the UN International Day of Yoga. He led the Morarji Desai National Institute of Yoga (MDNIY), Ministry of AYUSH, for over two decades before moving to MGUMST, Jaipur, where he now trains postgraduate scholars in evidence-based yoga therapy.",
  },
  {
    name: 'Dr. Arnav Bhavsar',
    title: 'Professor · Chair, Indian Knowledge System and Mental Health Applications (IKSMHA) Centre',
    affiliation: 'Indian Institute of Technology, Mandi',
    affiliationUrl: 'https://www.iitmandi.ac.in',
    profileUrl: 'https://faculty.iitmandi.ac.in/~arnav/',
    photo: '/speakers/arnav-bhavsar.png',
    bio: 'Chairs the Indian Knowledge System and Mental Health Applications (IKSMHA) Centre at IIT Mandi, where his research spans computer vision, medical image analysis, biosignal analysis and deep learning. He earned his PhD in Electrical Engineering from IIT Madras, followed by postdoctoral research at GE Global Research, Bangalore, and the University of North Carolina, Chapel Hill. His recent work includes EEG-based machine learning for mental workload classification and deep learning methods for diffusion MRI.',
  },
  {
    name: 'Dr. Varun Dutt',
    title: 'Professor, School of Computing and Electrical Engineering · Dean of Resource Generation and Alumni Relations',
    affiliation: 'Indian Institute of Technology, Mandi',
    affiliationUrl: 'https://www.iitmandi.ac.in',
    profileUrl: 'https://faculty.iitmandi.ac.in/~varun/',
    photo: '/speakers/varun-dutt.jpg',
    bio: 'Dean of Resource Generation and Alumni Relations at IIT Mandi, Principal Investigator of the Applied Cognitive Science Lab, Project Director at the IIT Mandi iHub and HCI Foundation, and former Chair of the Indian Knowledge System and Mental Health Applications (IKSMHA) Centre. Trained at Carnegie Mellon University, his research applies cognitive science, AI and human-computer interaction to decision-making on social, managerial and environmental problems, with over 220 papers and more than 4,500 citations.',
  },
  {
    name: 'Dr. Shubhajit Roy Chowdhury',
    title: 'Professor, School of Computing and Electrical Engineering · Chairperson, Centre for Human Computer Interaction',
    affiliation: 'Indian Institute of Technology, Mandi',
    affiliationUrl: 'https://www.iitmandi.ac.in',
    profileUrl: 'https://faculty.iitmandi.ac.in/~src/',
    photo: '/speakers/shubhajit-roy-chowdhury.jpg',
    bio: 'Chairperson of the Centre for Human Computer Interaction at IIT Mandi, working on biomedical embedded systems, low-cost near-infrared diagnostic devices and non-invasive stroke diagnostics. A Fellow of the Institution of Electronics and Telecommunication Engineers, he previously taught at IIIT Hyderabad and Jadavpur University.',
  },
  {
    name: 'Prof. Rahul Garg',
    title: 'Professor, Department of Computer Science and Engineering · Indian Institute of Technology, Delhi',
    affiliation: 'Indian Institute of Technology, Delhi',
    affiliationUrl: 'https://home.iitd.ac.in',
    profileUrl: 'https://www.cse.iitd.ac.in/~rahulgarg/',
    photo: '/speakers/rahul-garg.jpg',
    bio: 'Works at the intersection of neuroimaging, machine learning and yogic neuroscience, with a research record that includes fMRI studies of yoga nidra and yoga for managing lockdown stress. Previously VP Analytics at Opera Solutions and a researcher at IBM T. J. Watson Research Center, he applies high-performance computing and machine learning to brain imaging data.',
  },
  {
    name: 'Dr. Marieke van Vugt',
    title: 'Associate Professor, Department of Artificial Intelligence (ALICE)',
    affiliation: 'University of Groningen',
    affiliationUrl: 'https://www.rug.nl',
    profileUrl: 'https://www.rug.nl/staff/m.k.van.vugt/cv',
    photo: '/speakers/marieke-van-vugt.jpg',
    bio: 'Studies the cognitive and neural processes behind decision-making, mind-wandering and meditation, comparing Western practitioners and Tibetan monks. Using computational modelling alongside scalp and intracranial EEG and fMRI, she builds formal cognitive models of how meditation practice changes the mind. She earned her PhD in neuroscience at the University of Pennsylvania, working on brain oscillations in recognition memory.',
  },
  {
    name: 'Prof. Ramakrishnan Mani',
    title: 'Associate Professor & Associate Dean (Research), School of Physiotherapy · Director, Pain@Otago Research Theme',
    affiliation: 'University of Otago',
    affiliationUrl: 'https://www.otago.ac.nz',
    profileUrl: 'https://www.otago.ac.nz/healthsciences/expertise/profile?id=1281',
    photo: '/speakers/ram-mani.jpg',
    bio: 'Leads the Otago Pain Mechanisms and Neuromodulation research group, using quantitative sensory testing, EEG and clinical trials to phenotype acute and chronic musculoskeletal pain. His work tests non-invasive neuromodulation, neurofeedback and self-regulatory interventions, and he is a co-investigator on the Dunedin Multidisciplinary Health and Development Study.',
  },
  {
    name: 'Dr. James Gomes',
    title: 'Faculty, Kusuma School of Biological Sciences · Indian Institute of Technology, Delhi',
    affiliation: 'Indian Institute of Technology, Delhi',
    affiliationUrl: 'https://home.iitd.ac.in',
    profileUrl: 'https://bioschool.iitd.ac.in/faculty-profile/39',
    photo: '/speakers/james-gomes.png',
    bio: 'Investigates the mechanisms of neurodegeneration in Alzheimer’s disease and amyotrophic lateral sclerosis, combining experimental work with network theory and systems analysis. His recent focus is the genetic basis of ALS in Indian patients, including mutations in the D-amino acid oxidase gene that may drive motor neuron degeneration.',
  },
  {
    name: 'Prof. Jyoti Kumar',
    title: 'Department of Design',
    affiliation: 'Indian Institute of Technology, Delhi',
    affiliationUrl: 'https://home.iitd.ac.in',
    profileUrl: '',
    photo: '/speakers/jyoti-kumar.jpg',
    bio: 'Works at the meeting point of design, human-computer interaction and consciousness studies, using EEG and other physiological measures to study affective and cognitive experience. Has published on the phenomenology of higher-order conscious experience and on integrating Eastern and Western beliefs on eco-human interaction, work that has taken him, as an invited young scholar, to the National Institute of Advanced Studies and to the Science of Consciousness conference in Tucson, Arizona.',
  },
  {
    name: 'Dr. Usha Udaar',
    title: 'Assistant Professor, Department of Humanities and Social Sciences',
    affiliation: 'Indian Institute of Technology, Kanpur',
    affiliationUrl: 'https://iitk.ac.in',
    profileUrl: 'https://iitk.ac.in/new/usha-udaar',
    photo: '/speakers/usha-udaar.jpg',
    bio: 'Assistant Professor in the Department of Humanities and Social Sciences at IIT Kanpur, where she joined after completing her PhD at IIT Delhi in 2017.',
  },
  {
    name: 'Dr. Steve Haberlin',
    title: 'Assistant Professor, Curriculum & Instruction · College of Community Innovation and Education',
    affiliation: 'University of Central Florida',
    affiliationUrl: 'https://www.ucf.edu',
    profileUrl: 'https://ccie.ucf.edu/person/steve-haberlin/',
    photo: '/speakers/steve-haberlin.jpg',
    bio: 'Investigates how meditation and mindfulness integrate with emerging educational technology in structured academic settings. He is the author of Meditation in the College Classroom and Meta-Meditation.',
  },
  {
    name: 'Prof. Amy Wheeler-Mantoan',
    title: 'Professor & Chair, Yoga Therapy Department · School of Integrative Health',
    affiliation: 'Notre Dame of Maryland University',
    affiliationUrl: 'https://www.ndm.edu',
    profileUrl: 'https://www.ndm.edu/directory/amy-wheeler-mantoan',
    photo: '/speakers/amy-wheeler-mantoan.jpg',
    bio: 'Chairs the Yoga Therapy Department at Notre Dame of Maryland University and brings over two decades of clinical experience translating yoga into evidence-based therapeutic and sport-psychology practice, including work with national Olympic teams.',
  },
  {
    name: 'Prof. Subir Kumar Saha',
    title: 'Project Director, IHFC, IIT Delhi',
    affiliation: 'I-Hub Foundation for Cobotics (IHFC), IIT Delhi',
    affiliationUrl: 'https://www.ihfc.co.in',
    profileUrl: 'https://mech.iitd.ac.in/faculty-profile/152',
    photo: '/organizers/subir-kumar-saha.png',
    bio: 'Founded the Mechatronics Laboratory at IIT Delhi in 2001 and is the author of Introduction to Robotics, a standard text in the field, and of the RoboAnalyzer software. A Vice-President (Academic) of The Robotics Society and a national judge of the DD-Robocom competitions since 2005, he also serves on the judging panel of the international ABU Robocon.',
  },
  {
    name: 'Dr. Sangita Garg',
    title: 'Vice President & Head of R&D, IHFC, IIT Delhi',
    affiliation: 'I-Hub Foundation for Cobotics (IHFC), IIT Delhi',
    affiliationUrl: 'https://www.ihfc.co.in',
    profileUrl: 'https://in.linkedin.com/in/dr-sangita-garg-69448711',
    photo: '/organizers/sangita-garg.jpg',
    bio: 'Leads research and development at IHFC, the Technology Innovation Hub of IIT Delhi, bringing over three decades of experience from shop-floor management to advanced research and innovation mentoring. Her work bridges laboratory research and commercial markets through the Lab to Market workshops and industry-academia collaborations in healthcare robotics and cyber-physical systems.',
  },
  {
    name: 'Dr. Venkatesh Hanumant Rao Chembrolu',
    title: 'Associate Professor · Indian Institute of Technology, Mandi',
    affiliation: 'Indian Institute of Technology, Mandi',
    affiliationUrl: 'https://www.iitmandi.ac.in',
    profileUrl: 'https://iitmandi.irins.org/profile/557353',
    photo: '/speakers/venkatesh-chembrolu.png',
    bio: 'Works on consciousness studies and cognitive science, teaching courses on consciousness and holistic well-being alongside graduate theories of consciousness at IIT Mandi. Trained in applied physics at Stanford University, he brings a physical-sciences perspective to questions of awareness, cognition and contemplative experience.',
  },
  {
    name: 'Dr. Hemant Bhargav',
    title: 'Associate Professor, Department of Integrative Medicine · Visiting Faculty, Harvard Medical School',
    affiliation: 'National Institute of Mental Health and Neurosciences (NIMHANS), Bengaluru',
    affiliationUrl: 'https://nimhans.ac.in',
    profileUrl: 'https://sites.google.com/view/dr-hemant-bhargav/home',
    photo: '/speakers/hemant-bhargav.png',
    bio: 'Researches yoga-based interventions for psychiatric conditions at NIMHANS, with a focus on substance use disorders, autonomic regulation and neuroimaging biomarkers, and is a Visiting Faculty member at the Massachusetts Mental Health Center and Beth Israel Deaconess Medical Center, Harvard Medical School. A recipient of the DBT/Wellcome Trust India Alliance Early Career Fellowship, he leads funded trials on yoga for opioid dependence and for type 2 diabetes, with more than 86 peer-reviewed publications.',
  },
  {
    name: 'Dr. Amit Sethi',
    title: 'Associate Professor, Department of Occupational & Recreational Therapies · Director, NERD Lab',
    affiliation: 'University of Utah',
    affiliationUrl: 'https://www.utah.edu',
    profileUrl: 'https://health.utah.edu/staff/amit-sethi',
    photo: '/speakers/amit-sethi.jpg',
    bio: 'Directs the NERD Lab at the University of Utah, applying transcranial brain stimulation and movement science to develop evidence-based rehabilitation protocols for stroke recovery and neuromodulation-driven motor learning.',
  },
  {
    name: 'Dr. Prathosh A P',
    title: 'Assistant Professor, Department of Electrical Communication Engineering',
    affiliation: 'Indian Institute of Science (IISc), Bengaluru',
    affiliationUrl: 'https://iisc.ac.in',
    profileUrl: 'https://eecs.iisc.ac.in/people/prathosh-a-p/',
    photo: '/speakers/prathosh-ap.png',
    bio: 'Works on guided deep-representational learning, cross-domain generalisation and machine learning for scarce data, with applications in healthcare. Previously on the faculty at IIT Delhi and in corporate research at Xerox Research India and Philips Research, he holds 15 US patents and co-founded Cogniable.Tech, a healthcare-AI startup.',
  },
  {
    name: 'Dr. Mrittunjoy Guha Majumdar',
    title: 'Assistant Professor',
    affiliation: 'Amrita Vishwa Vidyapeetham',
    affiliationUrl: 'https://www.amrita.edu',
    profileUrl: '',
    photo: '/speakers/mrittunjoy-guha.jpg',
    bio: 'Works on entanglement, quantum information and the foundations of quantum physics, with recent research in quantum machine learning. He completed his PhD at the Cavendish Laboratory, University of Cambridge, and has held postdoctoral positions at Harvard University and IISc Bangalore, including as a postdoctoral associate of Nobel Laureate Prof. Brian Josephson.',
  },
  {
    name: 'Dr. Kilian Abellaneda-Pérez',
    title: 'Researcher in Cognitive Neuroscience & Non-Invasive Brain Stimulation',
    affiliation: 'University of Lleida · Institut Guttmann, Spain',
    affiliationUrl: 'https://www.udl.cat/en/',
    profileUrl: 'https://portalrecerca.udl.cat/investigadores/2389314/colaboracion/organizaciones/386?lang=en_US',
    photo: '/speakers/kilian-abellaneda-perez.jpg',
    bio: "Cognitive neuroscientist working between the University of Lleida and Institut Guttmann, using TMS-EEG, fMRI and non-invasive brain stimulation to study neuroplasticity, cognitive reserve and 'prehabilitation' before brain-tumour surgery, linking brain-network reorganisation to cognition, resilience and plasma biomarkers of ageing.",
  },
  {
    name: 'Dr. Arpit Kumar Dubey',
    title: 'Assistant Professor (Sanskrit), Human Languages Department · Morarji Desai National Institute of Yoga',
    affiliation: 'Morarji Desai National Institute of Yoga (MDNIY), Ministry of AYUSH',
    affiliationUrl: 'https://yogamdniy.nic.in',
    profileUrl: 'https://yogamdniy.nic.in',
    photo: '/speakers/arpit-dubey.jpg',
    bio: 'Assistant Professor of Sanskrit at MDNIY, working on Sanskrit language, yoga philosophy and practice, Indian philosophy and positive psychology. He played a key role in introducing the M.Sc. Yoga and PG Diploma in Yoga Therapy programmes at the institute, and serves on the UGC committee for yoga education.',
  },
  {
    name: 'Dr. Aditya Rajput',
    title: 'Assistant Professor, Civil Engineering · Centre of Excellence on Indian Knowledge Systems (CoE-IKS)',
    affiliation: 'IIT Ropar',
    affiliationUrl: 'https://www.iitrpr.ac.in',
    profileUrl: 'https://www.iitrpr.ac.in/node/3535',
    photo: '/organizers/aditya-rajput.png',
    bio: "Assistant Professor of Civil Engineering at IIT Ropar, working on durability and seismic retrofitting of reinforced concrete structures. Through IIT Ropar's Centre of Excellence on Indian Knowledge Systems (CoE-IKS), he coordinates Manana: The Contemplative Futures Roundtable, ICCH-AI 2026's pre-conference dialogue between IKS researchers and contemplative-science centres.",
  },
  {
    name: 'Dr. Evan Lewis-Healey',
    title: 'Postdoctoral Researcher, Department of Psychiatry',
    affiliation: 'University of Oxford',
    affiliationUrl: 'https://www.psych.ox.ac.uk',
    profileUrl: 'https://www.linkedin.com/in/evan-lewis-healey-4770b1136',
    photo: '/speakers/evan-lewis-healey.jpeg',
    bio: 'Cognitive neuroscientist studying the neurophenomenology of altered states of consciousness — breathwork, meditation and psychedelics. His Cambridge PhD traced the neural and experiential dynamics of breathwork and DMT, with findings published in Cerebral Cortex and the Journal of Cognitive Neuroscience.',
  },
  {
    name: 'Satyam Tiwari',
    title: 'Founder & CEO, YogaXBiofeedback Pvt Ltd (Dhyanly) · SRF, IIT Mandi',
    affiliation: 'YogaXBiofeedback Pvt Ltd (Dhyanly)',
    affiliationUrl: 'https://www.dhyanly.com',
    profileUrl: 'https://www.dhyanly.com',
    photo: '/organizers/satyamtiwaripic.png',
    bio: 'A practitioner of the Svara Yoga tradition for over two decades, academically trained in yoga, Indian Knowledge Systems, AI and technology. As founder of Dhyanly and pioneer of Contemplative AI, he builds clinical-grade biosignal and biofeedback platforms translating IKS into rigorous mind-body digital therapeutics.',
  },
  {
    name: 'Mihir Nath',
    title: 'Research Assistant, Flourishing Intelligence Program · University of Oxford',
    affiliation: 'University of Oxford',
    affiliationUrl: 'https://www.ox.ac.uk',
    profileUrl: 'https://www.ox.ac.uk',
    photo: '/speakers/mihir-nath.jpeg',
    bio: 'A neuroscientist building human-AI interfaces that track real-time brain-body signals to respond to subtle shifts in subjective experience. He is currently testing whether meditation training can make neural activity more stable and decodable, combining EEG and cardiac signals in closed-loop, human-centred neurotechnology.',
  },
]

export default function Edition2026() {
  return (
    <>
      <Edition2026Bar underNavbar />
      {/* ─── HERO — stays dark for dramatic effect ────────── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 24px 80px',
        position: 'relative',
        overflow: 'hidden',
        background: '#16040A',
      }}>
        {/* Hero background video */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', opacity: 0.45 }}
          >
            <source src="/images/herovideo.mp4" type="video/mp4" />
          </video>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(22,4,10,0.55) 0%, rgba(22,4,10,0.05) 45%, rgba(22,4,10,0.82) 100%)',
          }} />
          <div style={{
            position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)',
            width: 800, height: 600, borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(198,146,50,0.08) 0%, transparent 70%)',
          }} />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 160 }}>
          {/* Meta chips — explicit dark-hero style */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 48, alignItems: 'center' }}>
            <span className="hero-chip hero-chip-teal">Inaugural Edition</span>
            <span className="hero-chip">Oct 22–23, 2026</span>
            <span className="hero-chip">Online Conference</span>
            <span className="hero-chip">Free to Attend</span>
          </div>

          {/* Title — explicit white */}
          <h1 className="display" style={{ color: '#FFFFFF', maxWidth: 880, marginBottom: 32 }}>
            International Conference on<br />Contemplative HealthTech<br />
            <span style={{ color: '#C69232' }}>and AI</span>
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.75, color: 'rgba(228,232,241,0.75)', maxWidth: 600, marginBottom: 16 }}>
            International Conference on Contemplative HealthTech and AI. The first sustained dialogue between ancient contemplative science and modern technology.
          </p>
          <p style={{ fontSize: 13, color: 'rgba(228,232,241,0.6)', marginBottom: 8, letterSpacing: '0.01em' }}>
            <span style={{ color: '#C69232', fontWeight: 600 }}>Virtual Globally:</span> Day 1 is hybrid — offline venue is IIT Delhi, New Delhi, India
          </p>
          <p style={{ fontSize: 12, color: 'rgba(228,232,241,0.38)', marginBottom: 48, letterSpacing: '0.04em' }}>
            17:30–21:30 IST &nbsp;·&nbsp; 8:00 am–12:00 pm EST &nbsp;·&nbsp; 2:00–6:00 pm CET
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/" className="btn btn-teal">See ICCH-AI 2027 &rarr;</Link>
            <Link href="/2026/schedule" className="hero-btn-outline">View Programme</Link>
          </div>

          {/* Organisers strip */}
          <div style={{ marginTop: 80, paddingTop: 40, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(228,232,241,0.4)' }}>Organised by</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(228,232,241,0.65)' }}>YogaXBiofeedback Pvt Ltd (Dhyanly)</span>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>×</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(228,232,241,0.65)' }}>The India Center, University of Central Florida</span>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>×</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(228,232,241,0.65)' }}>Notre Dame of Maryland University</span>
          </div>
        </div>
      </section>

      {/* ─── WHAT IT IS — contemplative × technology ───────── */}
      <section style={{ background: '#16040A', borderTop: '1px solid rgba(255,255,255,0.06)', padding: 'clamp(72px, 10vw, 112px) 24px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(228,232,241,0.4)', marginBottom: 'clamp(32px, 5vw, 52px)' }}>
            Where two worlds meet
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 'clamp(28px, 5vw, 64px)' }}>
            {/* Contemplative side */}
            <div style={{ flex: '1 1 300px', maxWidth: 420 }}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C69232', marginBottom: 14 }}>
                Contemplative Practice
              </p>
              <p style={{ fontSize: 'clamp(21px, 2.6vw, 29px)', fontWeight: 700, lineHeight: 1.35, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                Yoga, Mindfulness, Meditation &amp; mind&ndash;body practices
              </p>
            </div>

            {/* Connector */}
            <div style={{ flex: '0 0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <span style={{
                width: 54, height: 54, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid rgba(198,146,50,0.45)', background: 'radial-gradient(circle, rgba(198,146,50,0.20) 0%, transparent 70%)',
                fontSize: 22, fontWeight: 300, color: '#C69232', lineHeight: 1,
              }}>+</span>
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(228,232,241,0.35)' }}>meets</span>
            </div>

            {/* Technology side */}
            <div style={{ flex: '1 1 300px', maxWidth: 420 }}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C4122F', marginBottom: 14 }}>
                Science &amp; Technology
              </p>
              <p style={{ fontSize: 'clamp(21px, 2.6vw, 29px)', fontWeight: 700, lineHeight: 1.35, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                Artificial Intelligence &amp; Health Technology
              </p>
            </div>
          </div>

          <p style={{ fontSize: 16, lineHeight: 1.75, color: 'rgba(228,232,241,0.6)', maxWidth: 680, margin: 'clamp(36px, 5vw, 52px) auto 0' }}>
            ICCH-AI 2026 is the meeting point where the lived, experiential knowledge of yoga, breath and meditation is brought together with AI, biosignal science and digital health &mdash; to measure it, personalise it, and deliver it at a scale no single teacher or clinic could reach.
          </p>
        </div>
      </section>

      {/* ─── PARTNERS ───────────────────────────────────────── */}
      <section id="partners" className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 20 }}>Organisers &amp; Institutional Partners</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
            <h2 className="headline" style={{ maxWidth: 520 }}>
              Convened with leading institutions
            </h2>
            <p className="body" style={{ maxWidth: 380 }}>
              ICCH-AI 2026 is organised and academically anchored by partners spanning India and the United States.
            </p>
          </div>

          {/* Main partner cards — equal columns. Bordered per-card (rather than a
              shared-background gap trick) since a mixed-span grid like this one
              can leave an unfilled cell in the last row at various widths;
              per-card borders avoid that showing up as a stray solid block. */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: 16, marginBottom: 64 }}>
            {mainPartners.map(inst => (
              <div key={inst.name} className={`hover-cell${inst.wide ? ' partner-card-wide' : ''}`} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: '32px 32px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', width: '100%', height: 96, marginBottom: 20 }}>
                  <Image
                    src={inst.logo}
                    alt={inst.logoAlt}
                    fill
                    style={{ objectFit: 'contain', objectPosition: 'center' }}
                    unoptimized
                  />
                </div>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--teal)', marginBottom: 10 }}>{inst.role}</p>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--foreground)', marginBottom: 4, letterSpacing: '-0.01em' }}>{inst.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--muted-light)', marginBottom: 10 }}>{inst.dept}</p>
                <p className="caption" style={{ lineHeight: 1.55 }}>{inst.desc}</p>
              </div>
            ))}
          </div>

          {/* Speaker institutions — static logo grid */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 48 }}>
            <p className="label" style={{ marginBottom: 32 }}>Speakers call these institutions home</p>
            <div className="logo-grid">
              {speakerInstitutions.map(si => (
                <div key={si.name} className="logo-grid-item">
                  <Image
                    src={si.logo}
                    alt={si.alt}
                    width={180}
                    height={100}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ──────────────────────────────────────────── */}
      <section id="about" className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: 80, alignItems: 'start' }}>
            <div>
              <p className="label" style={{ marginBottom: 20 }}>About ICCH-AI 2026</p>
              <h2 className="headline" style={{ marginBottom: 28 }}>
                Three worlds.<br />One conversation.
              </h2>
              <p className="body" style={{ marginBottom: 20 }}>
                ICCH-AI 2026 is the inaugural edition of what is intended to become an annual gathering, a space where Indian Knowledge Systems and Western empirical science meet as equal partners in inquiry.
              </p>
              <p className="body" style={{ marginBottom: 20 }}>
                Not as tradition waiting to be validated by science, or science imposing itself on tradition. Yoga, meditation and mindfulness carry centuries of lived, experiential knowledge about regulating the breath, the nervous system, and the mind.
              </p>
              <p className="body" style={{ marginBottom: 36 }}>
                Contemplative neuroscience and biosignal science have spent the last three decades building rigorous evidence for what these practices do to the brain and body. AI and digital health now offer the tools to measure, personalise and deliver these practices at a scale no individual teacher, clinic or lab ever could.
              </p>
              <Link href="/" className="btn btn-teal">See ICCH-AI 2027 &rarr;</Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {[
                { heading: 'Ancient Practice', body: 'Centuries of lived knowledge on regulating the breath, nervous system, and mind; refined through direct experiential inquiry across traditions.' },
                { heading: 'Modern Science', body: 'Three decades of rigorous evidence, including neuroimaging, HRV and EEG studies, that formally documents what contemplative traditions have described experientially.' },
                { heading: 'Emerging Technology', body: 'AI and digital health tools that can measure, personalise and deliver contemplative practices at a scale no individual teacher or clinic could reach alone.' },
              ].map(item => (
                <div key={item.heading} style={{ padding: '28px 32px', background: 'var(--surface-3)', borderRadius: 8, borderLeft: '2px solid var(--teal)' }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--foreground)', marginBottom: 8, letterSpacing: '-0.01em' }}>{item.heading}</p>
                  <p className="body" style={{ fontSize: 14 }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ──────────────────────────────────────────── */}
      <section style={{ padding: '56px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--background)' }}>
        <div className="container">
          <div className="grid-stat-4">
            {[
              { n: '2', label: 'Conference Days' },
              { n: '6', label: 'Research Pillars' },
              { n: '5', label: 'Parallel Tracks, Day 2' },
              { n: '7', label: 'Partner Institutions' },
            ].map((s, i) => (
              <div key={s.label} style={{
                padding: '40px 32px',
                borderRight: i < 3 ? '1px solid var(--border)' : 'none',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', color: 'var(--teal)', marginBottom: 8 }}>{s.n}</div>
                <p className="caption" style={{ letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PILLARS ────────────────────────────────────────── */}
      <section id="pillars" className="section-lg" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, gap: 24, flexWrap: 'wrap' }}>
            <div>
              <p className="label" style={{ marginBottom: 16 }}>Conference Pillars</p>
              <h2 className="headline">Six areas of inquiry</h2>
            </div>
            <p className="body" style={{ maxWidth: 400 }}>
              From foundational neuroscience to applied AI to ethical responsibility; each pillar is a distinct layer of the conversation.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(330px, 100%), 1fr))', gap: 16 }}>
            {pillars.map(p => (
              <div key={p.n} style={{ background: 'var(--surface-3)', padding: '36px 32px', borderRadius: 8, borderLeft: '3px solid var(--teal)' }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase', display: 'block', marginBottom: 14 }}>Pillar {p.n}</span>
                <h3 style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.35, letterSpacing: '-0.01em', color: 'var(--foreground)', marginBottom: 20 }}>{p.title}</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {p.areas.map(a => (
                    <li key={a} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span style={{ marginTop: 6, width: 4, height: 4, borderRadius: '50%', background: 'var(--teal)', flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: 'var(--muted-light)', lineHeight: 1.55 }}>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SCHEDULE PREVIEW ───────────────────────────────── */}
      <section className="section" style={{ background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56, gap: 24, flexWrap: 'wrap' }}>
            <div>
              <p className="label" style={{ marginBottom: 16 }}>Programme</p>
              <h2 className="headline">Three days. One dialogue.</h2>
            </div>
            <Link href="/2026/schedule" className="btn btn-ghost" style={{ fontSize: 14, color: 'var(--teal)' }}>
              Full schedule &rarr;
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))', gap: 24 }}>
            {[
              {
                day: 'Pre-Conference', date: 'Oct 21 · 6:00 PM IST · 8:30 AM ET',
                theme: 'Manana: Contemplative Futures Roundtable',
                sub: 'A researcher-level dialogue on contemplative research, collaboration and grant writing',
                plenary: 'Fully online, 3 hour roundtable',
                tracks: ['IKS, Yoga, Mindfulness & Meditation departments', 'HoDs, PhD, Master’s & Bachelor’s students', 'Collaboration, accelerating research & mutual grant writing'],
                accent: 'var(--gold)',
              },
              {
                day: 'Day 1', date: 'October 22, 2026',
                theme: 'Opening the Dialogue',
                sub: 'Inauguration, headline talks and the opening panel',
                plenary: 'Hybrid — IIT Delhi, New Delhi + online worldwide',
                tracks: ['Pre-conference workshops', 'Inauguration & spotlight talks', 'Panel · book launch · tech demo'],
                accent: 'var(--teal)',
              },
              {
                day: 'Day 2', date: 'October 23, 2026',
                theme: 'Four Tracks, One Field',
                sub: 'Research across practice, IKS, neuroscience and contemplative tech',
                plenary: 'Online only — five parallel tracks',
                tracks: ['Yoga, Mindfulness & Dharma in the AI era', 'Indian Knowledge Systems, ethics & AI', 'Ayurveda & AI: diagnostics, dosha profiling', 'Contemplative neuroscience (fMRI, EEG)', 'Contemplative tech innovation (HaaS, SaaS)'],
                accent: 'var(--muted-light)',
              },
            ].map(d => (
              <div key={d.day} className="card" style={{ padding: '40px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: d.accent }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                  <span className="chip chip-teal" style={{ fontSize: 11 }}>{d.day}</span>
                  <span className="caption">{d.date}</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.25, marginBottom: 8 }}>{d.theme}</h3>
                <p className="caption" style={{ marginBottom: 24 }}>{d.sub}</p>
                <div style={{ padding: '14px 16px', background: 'var(--surface-3)', borderRadius: 6, marginBottom: 28, borderLeft: '2px solid var(--teal)' }}>
                  <p style={{ fontSize: 13, color: 'var(--muted-light)', lineHeight: 1.6, fontStyle: 'italic' }}>&ldquo;{d.plenary}&rdquo;</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {d.tracks.map((t, j) => (
                    <div key={j} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div style={{ width: 3, height: 14, background: d.accent, borderRadius: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: 'var(--muted-light)' }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SPEAKERS ───────────────────────────────────────── */}
      <section id="speakers" className="section" style={{ background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 20 }}>Speakers</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
            <h2 className="headline" style={{ maxWidth: 520 }}>
              Across contemplative science, clinical care and emerging technology
            </h2>
            <p className="body" style={{ maxWidth: 420 }}>
              Researchers, clinicians and scholars whose work runs through the conference&rsquo;s six pillars, from classical textual scholarship to AI-driven rehabilitation and biosignal science.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {speakers.map(sp => (
              <div key={sp.name} className="speaker-card">
                <div className="speaker-photo-frame">
                  <Image
                    src={sp.photo}
                    alt={sp.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 280px"
                    className="speaker-photo"
                    unoptimized
                  />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--foreground)', marginBottom: 6, letterSpacing: '-0.01em' }}>{sp.name}</h3>
                <p style={{ fontSize: 12.5, color: 'var(--muted-light)', lineHeight: 1.5, marginBottom: 10 }}>{sp.title}</p>
                <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 14 }}>
                  {sp.affiliationUrl ? (
                    <a href={sp.affiliationUrl} target="_blank" rel="noopener noreferrer" className="speaker-link">{sp.affiliation}</a>
                  ) : (
                    <span style={{ color: 'var(--muted)' }}>{sp.affiliation}</span>
                  )}
                  {sp.profileUrl && (
                    <>
                      <span style={{ color: 'var(--border-mid)', margin: '0 8px' }}>·</span>
                      <a href={sp.profileUrl} target="_blank" rel="noopener noreferrer" className="speaker-link">Profile</a>
                    </>
                  )}
                </p>
                <p style={{ fontSize: 13, color: 'var(--muted-light)', lineHeight: 1.65 }}>{sp.bio}</p>
              </div>
            ))}

            {/* More speakers to be announced */}
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              textAlign: 'center', padding: '32px 24px', borderRadius: 8,
              border: '1px dashed var(--border-mid)', background: 'var(--surface-2)', minHeight: 240,
            }}>
              <span className="chip" style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>Coming Soon</span>
              <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--foreground)', marginBottom: 8, letterSpacing: '-0.01em' }}>More speakers to be announced</p>
              <p style={{ fontSize: 13, color: 'var(--muted-light)', lineHeight: 1.6 }}>Additional researchers, clinicians and technologists will be added to the lineup as ICCH-AI 2026 approaches.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BOOK LAUNCHES ──────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 20 }}>Featured at ICCH-AI 2026</p>
          <h2 className="headline" style={{ marginBottom: 48 }}>Book Launches</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px, 100%), 1fr))', gap: 24 }}>
            {[
              {
                title: 'Meta-Meditation for Mental Health Routage',
                author: 'Dr. Steve Haberlin',
                note: 'Day 1 Launch, October 22, 2026',
                cover: '/images/Meta-MeditationforMentalHealth.png',
              },
              {
                title: 'Sūtra to Sensor: HealthTech in IKS Blue One Inc.',
                author: 'Satyam Tiwari',
                note: 'Day 1 Launch, October 22, 2026',
                cover: '/images/sutratosensorbookcover.png',
              },
              {
                title: 'Applying Therapeutic Yoga in Integrative Health: A Guide for Re-Imagining Well-Being',
                author: 'Prof. Amy Wheeler-Mantoan & Marlysa Sullivan',
                note: 'Day 2 Launch, October 23, 2026',
                cover: '/images/amybookimage.jpg',
              },
            ].map(book => (
              <div key={book.title} className="card" style={{ padding: '28px 32px', display: 'flex', gap: 28, alignItems: 'flex-start' }}>
                {/* Book cover */}
                <div style={{ flexShrink: 0, width: 112, borderRadius: 4, overflow: 'hidden', boxShadow: '4px 6px 20px rgba(26,12,8,0.18)' }}>
                  <Image
                    src={book.cover}
                    alt={book.title + ' cover'}
                    width={112}
                    height={160}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                    unoptimized
                  />
                </div>
                {/* Book info */}
                <div style={{ flex: 1, paddingTop: 4 }}>
                  <span className="chip chip-teal" style={{ marginBottom: 16, fontSize: 11 }}>{book.note}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.4, letterSpacing: '-0.015em', color: 'var(--foreground)', marginBottom: 10, marginTop: 12 }}>{book.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--muted-light)' }}>by {book.author}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ────────────────────────────────────────────── */}
      <section id="faq" className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 20 }}>Common Questions</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56, flexWrap: 'wrap', gap: 24 }}>
            <h2 className="headline" style={{ maxWidth: 480 }}>Frequently Asked Questions</h2>
            <p className="body" style={{ maxWidth: 380 }}>Everything you need to know before you register.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))', gap: 2, background: 'var(--border)' }}>
            {[
              {
                q: 'What is ICCH-AI 2026?',
                a: 'ICCH-AI 2026 is the International Conference on Contemplative HealthTech and AI, taking place on October 22 and 23, 2026. It is a free, fully online event organised by the University of Central Florida, Notre Dame of Maryland University, and YogaXBiofeedback (Dhyanly), open to participants worldwide.',
              },
              {
                q: 'Is attendance free?',
                a: 'Yes. Registration and attendance are completely free for all participants joining online from anywhere in the world.',
              },
              {
                q: 'Who should attend?',
                a: 'The conference welcomes researchers, clinicians, yoga therapists, AI engineers, digital health professionals, students, and anyone genuinely interested in the intersection of contemplative practice and technology.',
              },
              {
                q: 'What topics does the conference cover?',
                a: 'Six research pillars: Contemplative Neuroscience and Self-Regulation; Yoga, Ayurveda and Indian Knowledge Systems; AI and Digital Therapeutics; Biofeedback, Wearables and Biosignal Science; Clinical Translation and Digital Health Delivery; Ethics, Responsibility and the Future of the Field.',
              },
              {
                q: 'Can I present research at ICCH-AI 2026?',
                a: 'Yes. Researchers and practitioners are invited to submit work for consideration. Register on this site and watch for the formal call for abstracts announcement.',
              },
              {
                q: 'How do I join the online sessions?',
                a: 'ICCH-AI 2026 runs entirely online. After registering, you will receive a confirmation with the link to join the live sessions on the conference dates.',
              },
              {
                q: 'What time does the conference run?',
                a: 'Each day runs from 17:30 to 21:30 IST, which is 8:00 am to 12:00 pm EST and 2:00 pm to 6:00 pm CET. The schedule is designed to be accessible across major international time zones.',
              },
              {
                q: 'How do I register?',
                a: 'Click Register Free on this page. Fill in your details, select your areas of interest, and you will receive confirmation immediately. No payment is required at any stage.',
              },
            ].map(({ q, a }) => (
              <div key={q} style={{ background: 'var(--surface)', padding: '32px 36px' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--foreground)', marginBottom: 12, lineHeight: 1.4, letterSpacing: '-0.01em' }}>{q}</h3>
                <p style={{ fontSize: 14, color: 'var(--muted-light)', lineHeight: 1.75 }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ORGANIZERS ─────────────────────────────────────── */}
      <section id="organizers" className="section" style={{ background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 20 }}>Organizing Committee</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 20 }}>
            <h2 className="headline" style={{ maxWidth: 480 }}>
              The organizers behind ICCH-AI 2026
            </h2>
            <p className="body" style={{ maxWidth: 380 }}>
              Scholars, practitioners and technologists who have convened this conference and are responsible for its programme, partnerships and global reach.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 20, maxWidth: 1120 }}>
            {organizers.map((org) => {
              const isConvener = org.name === 'Satyam Tiwari'
              return (
              <div key={org.name} className={`organizer-card${isConvener ? ' organizer-card--featured' : ''}`}>
                {/* Photo */}
                <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', background: 'var(--surface-3)', overflow: 'hidden' }}>
                  <Image
                    src={org.photo}
                    alt={org.name}
                    fill
                    sizes="(max-width: 768px) 45vw, 200px"
                    style={{ objectFit: 'cover', objectPosition: 'center 15%', filter: 'grayscale(40%) sepia(5%) saturate(0.9) contrast(1.03)' }}
                    unoptimized
                  />
                  {isConvener && (
                    <div style={{ position: 'absolute', top: 10, left: 10, padding: '2px 8px', background: 'var(--teal)', borderRadius: 3, fontSize: 8.5, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fff' }}>
                      Convener
                    </div>
                  )}
                </div>

                {/* Info */}
                <div style={{ padding: '16px 18px 20px' }}>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--foreground)', marginBottom: 3, letterSpacing: '-0.01em', lineHeight: 1.3 }}>{org.name}</h3>
                  <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal)', letterSpacing: '0.01em', marginBottom: org.subrole ? 2 : 6, lineHeight: 1.4 }}>{org.role}</p>
                  {org.subrole && <p style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 6, lineHeight: 1.4 }}>{org.subrole}</p>}
                  <p style={{ fontSize: 11, color: 'var(--muted-light)', marginBottom: 10, lineHeight: 1.5 }}>{org.affiliation}</p>
                  <a href={org.profileUrl} target="_blank" rel="noopener noreferrer" className="speaker-link" style={{ fontSize: 11, fontWeight: 600 }}>Profile →</a>
                </div>
              </div>
              )
            })}
          </div>

          {/* Extended organizers — smaller cards */}
          <p className="label" style={{ margin: '48px 0 20px' }}>Extended Organizers</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 16, maxWidth: 900 }}>
            {extendedTeam.map(person => (
              <div key={person.name} className="organizer-card organizer-card--compact">
                {/* Photo */}
                <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', background: 'var(--surface-3)', overflow: 'hidden' }}>
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    sizes="(max-width: 768px) 30vw, 150px"
                    style={{ objectFit: 'cover', objectPosition: 'center 15%', filter: 'grayscale(40%) sepia(5%) saturate(0.9) contrast(1.03)' }}
                    unoptimized
                  />
                </div>

                {/* Info */}
                <div style={{ padding: '12px 14px 14px' }}>
                  <h3 style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--foreground)', marginBottom: 3, letterSpacing: '-0.01em', lineHeight: 1.3 }}>{person.name}</h3>
                  <p style={{ fontSize: 9.5, fontWeight: 700, color: 'var(--teal)', letterSpacing: '0.01em', marginBottom: 5, lineHeight: 1.4 }}>{person.role}</p>
                  <p style={{ fontSize: 9.5, color: 'var(--muted-light)', marginBottom: 8, lineHeight: 1.5 }}>{person.affiliation}</p>
                  <a href={person.profileUrl} target="_blank" rel="noopener noreferrer" className="speaker-link" style={{ fontSize: 9.5, fontWeight: 600 }}>Profile →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ──────────────────────────────────────── */}
      <section className="section-lg" style={{ background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="label" style={{ marginBottom: 24 }}>October 22–23, 2026</p>
          <h2 className="headline" style={{ marginBottom: 24, maxWidth: 640, margin: '0 auto 24px' }}>
            Be part of a conversation<br />that is long overdue.
          </h2>
          <p className="body-lg" style={{ maxWidth: 520, margin: '0 auto 48px' }}>
            Registration is free. Join neuroscientists, yoga therapists, AI researchers, clinicians and technologists from across multiple institutions and countries.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="btn btn-teal" style={{ padding: '14px 36px', fontSize: 15 }}>See ICCH-AI 2027 &rarr;</Link>
            <Link href="/2026/schedule" className="btn btn-outline" style={{ padding: '14px 36px', fontSize: 15 }}>View Programme</Link>
          </div>
          <p className="caption" style={{ marginTop: 24 }}>Fully online worldwide &nbsp;·&nbsp; 17:30–21:30 IST &nbsp;·&nbsp; Free to attend</p>
        </div>
      </section>
    </>
  )
}

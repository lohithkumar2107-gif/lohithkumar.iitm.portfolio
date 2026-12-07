import Elias from '@/components/ui/elias-author-hero'
import type { EliasBook, EliasLetter, EliasNavItem, EliasSocialLink } from '@/components/ui/elias-author-hero'
import { ResumeSections } from '@/components/resume-sections'

const NAV_LINKS: { left: EliasNavItem[]; right: EliasNavItem[] } = {
  left: [
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' }
  ],
  right: [
    { label: 'Skills', href: '#skills' },
    { label: 'Awards', href: '#awards' }
  ]
}

const BOOKS: EliasBook[] = [
  {
    label: 'Flight Computer',
    title: 'ESP32 Flight Computer',
    coverLines: ['ESP32', 'FLIGHT', 'COMPUTER'],
    topics: ['ESP32', 'Rocketry'],
    art: 'sunrise',
    colors: { cover: '#171412', type: '#171412', spine: '#ff4829' },
    chapter: 'Project 01 · 2025–Present',
    chapterTitle: 'Experimental Rocketry',
    text: 'Designed and integrated an ESP32 and Arduino Nano rocket flight computer with an onboard camera for ascent/descent imaging and two-stage ejection testing.'
  },
  {
    label: 'STEM R&D',
    title: 'Falling Apple STEM Lab',
    coverLines: ['FALLING', 'APPLE', 'STEM LAB'],
    topics: ['1,300+ Students', 'R&D'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#ff4829' },
    chapter: 'Experience · July 2025–Present',
    chapterTitle: 'Senior Technical Trainer',
    text: 'Contributing to embedded systems, electronics, and rocketry R&D at Falling Apple (IITM Pravartak), reaching 1,300+ students across 100+ schools.'
  },
  {
    label: 'First Place',
    title: 'IITM Shaastra 2026',
    coverLines: ['SHAASTRA', '2026', 'OPEN HOUSE'],
    topics: ['IIT Madras', 'Award'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#ff4829' },
    chapter: 'Honour 01 · 2026',
    chapterTitle: 'Best Performance',
    text: 'Awarded First Place at IIT Madras Shaastra 2026 Institute Open House among IIT stalls for presenting rocketry projects and physical science innovations.'
  },
  {
    label: 'Fabrication',
    title: 'IIT Madras CSTF',
    coverLines: ['DIGITAL', 'FABRICATION', 'IIT MADRAS'],
    topics: ['SolidWorks', 'CNC'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#ff4829' },
    chapter: 'Training · 2026',
    chapterTitle: 'CAD & Manufacturing',
    text: 'Trained at CSTF, IIT Madras in SolidWorks CAD modelling, 3D printing, CNC machining, and laser cutting, and engineering prototype fabrication.'
  }
]

const LETTER: EliasLetter = {
  eyebrow: 'Field Notes',
  greeting: 'Dear tomorrow,',
  stamp: 'Ready\nLaunch',
  postmark: 'Chennai',
  seal: 'LK',
  sealing: 'Dispatched',
  counter: 'Note',
  messages: [
    'Designing ESP32 flight computers and camera payloads for experimental rocketry.',
    'Bringing hands-on embedded systems & physics demos to 1,300+ students across 100+ schools.',
    'Prototyping PCBs, SolidWorks assemblies, and CNC parts at IIT Madras CSTF.',
    'Seeking opportunities in Embedded Systems, Electronics Hardware Development & R&D.'
  ]
}

const SOCIAL_LINKS: EliasSocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lohith-kumar-r-225590373' },
  { label: 'lohithkumar2107@gmail.com', href: 'mailto:lohithkumar2107@gmail.com' },
  { label: '+91 93637 79257', href: 'tel:+919363779257' }
]

export default function Home() {
  return (
    <div className='text-[#F4F7FF]'>
      <Elias
        brand={{ name: 'Lohith', href: '#top' }}
        navLinks={NAV_LINKS}
        navCta={{ label: 'Contact', href: 'mailto:lohithkumar2107@gmail.com' }}
        navStatus={{ label: 'Chennai, TN', detail: 'Embedded & Flight R&D' }}
        name={{ first: 'Lohith', last: 'Kumar' }}
        intro={{
          roles: ['Embedded Systems', 'Electronics Hardware', 'Flight Computers'],
          headline: ['Building hardware', 'that leaves the', 'launch pad.'],
          description:
            'ECE (Data Science) undergraduate at Sathyabama (8.33 CGPA) & Senior Technical Trainer at Falling Apple, IITM Pravartak.'
        }}
        portrait={{
          src: '/portrait.webp',
          alt: 'Lohith Kumar R',
          width: 690,
          height: 961
        }}
        books={BOOKS}
        bookCard={{
          href: '#projects',
          open: 'Open',
          close: 'Close and show the next highlight',
          folio: '01'
        }}
        letter={LETTER}
        socialLinks={SOCIAL_LINKS}
      />

      <ResumeSections />
    </div>
  )
}

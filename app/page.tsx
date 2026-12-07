import Elias from '@/components/ui/elias-author-hero'
import type { EliasLetter, EliasNavItem, EliasSocialLink } from '@/components/ui/elias-author-hero'
import { ResumeSections } from '@/components/resume-sections'
import { PORTFOLIO_PROJECTS } from '@/lib/projects-data'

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

const BOOKS = PORTFOLIO_PROJECTS.map(p => p.book)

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
    <main id='main-content' className='text-[#F4F7FF]'>
      <Elias
        hideNavbar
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
        heroCtas={{
          primary: { label: 'View Projects', href: '#projects' },
          secondary: { label: 'Contact Me', href: '#contact' }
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
    </main>
  )
}

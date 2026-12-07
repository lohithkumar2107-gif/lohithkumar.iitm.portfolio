import type { EliasBook } from '@/components/ui/elias-author-hero'

export interface ProjectItem {
  id: string
  indexLabel: string
  tag: string
  period: string
  title: string
  subtitle: string
  summary: string
  bullets: string[]
  specs: string[]
  accent: string
  secondaryAccent: string
  diagram: 'rocket' | 'stem' | 'shaastra' | 'fabrication'
  book: EliasBook
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'esp32-flight-computer',
    indexLabel: '01',
    tag: 'Flight Computer',
    period: '2025 – Present',
    title: 'ESP32 Flight Computer',
    subtitle: 'Experimental Rocketry Avionics & Ejection',
    summary:
      'Designed and integrated an ESP32 and Arduino Nano rocket flight computer with an onboard camera for ascent/descent imaging and two-stage ejection testing.',
    bullets: [
      'Designed and developed a rocket flight computer using ESP32 and Arduino Nano platforms.',
      'Built an ESP32 camera-integrated system to capture imagery during ascent and descent.',
      'Executed electronics integration, hardware assembly, ejection mechanism testing, and two-stage rocket separation demonstrations.'
    ],
    specs: ['ESP32', 'Arduino Nano', 'Onboard Camera', '2-Stage Ejection'],
    accent: '#55E6FF',
    secondaryAccent: '#356CFF',
    diagram: 'rocket',
    book: {
      label: 'Flight Computer',
      title: 'ESP32 Flight Computer',
      coverLines: ['ESP32', 'FLIGHT', 'COMPUTER'],
      topics: ['ESP32', 'Rocketry'],
      art: 'sunrise',
      colors: { cover: '#0C1633', type: '#F4F7FF', spine: '#55E6FF' },
      chapter: 'Project 01 · 2025–Present',
      chapterTitle: 'Experimental Rocketry',
      text: 'Designed and integrated an ESP32 and Arduino Nano rocket flight computer with an onboard camera for ascent/descent imaging and two-stage ejection testing.'
    }
  },
  {
    id: 'falling-apple-stem-lab',
    indexLabel: '02',
    tag: 'STEM R&D',
    period: 'July 2025 – Present',
    title: 'Falling Apple STEM Lab',
    subtitle: 'IITM Pravartak Incubated Hardware & Outreach',
    summary:
      'Contributing to embedded systems, electronics, and rocketry R&D at Falling Apple (IITM Pravartak), reaching 1,300+ students across 100+ schools.',
    bullets: [
      'Contribute to research, development, and prototyping activities involving embedded systems, electronics, rocketry, and physical science innovations.',
      'Supported STEM education and hands-on science demonstrations reaching approximately 1,300+ students across 100+ schools (52–60 school and institutional outreach visits).',
      'Contribute to technical initiatives and project development at Falling Apple, incubated by IITM Pravartak Technologies Foundation.'
    ],
    specs: ['1,300+ Students', '100+ Schools', 'IITM Pravartak'],
    accent: '#356CFF',
    secondaryAccent: '#55E6FF',
    diagram: 'stem',
    book: {
      label: 'STEM R&D',
      title: 'Falling Apple STEM Lab',
      coverLines: ['FALLING', 'APPLE', 'STEM LAB'],
      topics: ['1,300+ Students', 'R&D'],
      art: 'lamp',
      colors: { cover: '#0F1B3A', type: '#F4F7FF', spine: '#356CFF' },
      chapter: 'Experience · July 2025–Present',
      chapterTitle: 'Senior Technical Trainer',
      text: 'Contributing to embedded systems, electronics, and rocketry R&D at Falling Apple (IITM Pravartak), reaching 1,300+ students across 100+ schools.'
    }
  },
  {
    id: 'iitm-shaastra-2026',
    indexLabel: '03',
    tag: 'First Place',
    period: '2026',
    title: 'IITM Shaastra 2026',
    subtitle: 'Institute Open House · Best Performance',
    summary:
      'Awarded First Place at IIT Madras Shaastra 2026 Institute Open House among IIT stalls for presenting rocketry projects and physical science innovations.',
    bullets: [
      'Awarded First Place at IIT Madras Shaastra 2026 Institute Open House for Best Performance by the Falling Apple team among IIT stalls.',
      'Presented experimental rocketry hardware and physical science innovations through live interactive demonstrations.',
      'Showcased practical embedded electronics and engineering prototypes to academic visitors and judges.'
    ],
    specs: ['First Place', 'IIT Madras', 'Open House'],
    accent: '#A66BFF',
    secondaryAccent: '#FF74C8',
    diagram: 'shaastra',
    book: {
      label: 'First Place',
      title: 'IITM Shaastra 2026',
      coverLines: ['SHAASTRA', '2026', 'OPEN HOUSE'],
      topics: ['IIT Madras', 'Award'],
      art: 'path',
      colors: { cover: '#15173B', type: '#F4F7FF', spine: '#A66BFF' },
      chapter: 'Honour 01 · 2026',
      chapterTitle: 'Best Performance',
      text: 'Awarded First Place at IIT Madras Shaastra 2026 Institute Open House among IIT stalls for presenting rocketry projects and physical science innovations.'
    }
  },
  {
    id: 'iit-madras-cstf',
    indexLabel: '04',
    tag: 'Fabrication',
    period: '2026',
    title: 'CSTF Digital Fabrication',
    subtitle: 'Central Skill Training & Fabrication Facility, IIT Madras',
    summary:
      'Trained at CSTF, IIT Madras in SolidWorks CAD modelling, 3D printing, CNC machining, and laser cutting, and engineering prototype fabrication.',
    bullets: [
      'Practical exposure to CAD modelling, SolidWorks, additive manufacturing, 3D printing, CNC machining, and laser cutting.',
      'Participated in engineering prototype development, component fabrication, and digital manufacturing workflows through the Falling Apple team.',
      'Applied precision mechanical tolerances and digital design workflows to hardware enclosures and structural assemblies.'
    ],
    specs: ['SolidWorks', 'CNC Machining', '3D Printing', 'Laser Cutting'],
    accent: '#FF74C8',
    secondaryAccent: '#55E6FF',
    diagram: 'fabrication',
    book: {
      label: 'Fabrication',
      title: 'IIT Madras CSTF',
      coverLines: ['DIGITAL', 'FABRICATION', 'IIT MADRAS'],
      topics: ['SolidWorks', 'CNC'],
      art: 'days',
      colors: { cover: '#101F42', type: '#F4F7FF', spine: '#FF74C8' },
      chapter: 'Training · 2026',
      chapterTitle: 'CAD & Manufacturing',
      text: 'Trained at CSTF, IIT Madras in SolidWorks CAD modelling, 3D printing, CNC machining, and laser cutting, and engineering prototype fabrication.'
    }
  }
]

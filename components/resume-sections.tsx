'use client'

import { useEffect, useRef, useState } from 'react'
import {
  animate,
  LazyMotion,
  domAnimation,
  m,
  useInView,
  useScroll
} from 'motion/react'
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
import {
  ArrowUpRightIcon,
  AwardIcon,
  BoxIcon,
  CheckIcon,
  CircuitBoardIcon,
  Code2Icon,
  CopyIcon,
  CpuIcon,
  GitBranchIcon,
  MailIcon,
  PhoneIcon,
  TrophyIcon,
  WrenchIcon
} from 'lucide-react'
import { ProjectsSection } from '@/components/projects-section'

const EASE = [0.16, 1, 0.3, 1] as const
const VIEWPORT = { once: true, amount: 0.16 } as const

const SKILL_GROUPS = [
  {
    category: 'Embedded Systems',
    icon: CpuIcon,
    accent: 'from-[#55E6FF]/50 to-[#356CFF]/50',
    items: ['ESP32', 'Arduino', 'Arduino IDE', 'Microcontroller Programming', 'Camera Integration', 'Sensor Interfacing']
  },
  {
    category: 'Electronics Hardware',
    icon: CircuitBoardIcon,
    accent: 'from-[#356CFF]/50 to-[#A66BFF]/50',
    items: ['Circuit Design', 'PCB Prototyping', 'Hardware Assembly', 'Soldering', 'Hardware Debugging', 'Prototype Testing']
  },
  {
    category: 'CAD & Design Software',
    icon: BoxIcon,
    accent: 'from-[#A66BFF]/50 to-[#FF74C8]/50',
    items: ['SolidWorks', 'EasyEDA', 'Tinkercad', 'Blender']
  },
  {
    category: 'Programming',
    icon: Code2Icon,
    accent: 'from-[#55E6FF]/50 to-[#A66BFF]/50',
    items: ['C', 'Python', 'MATLAB']
  },
  {
    category: 'Digital Fabrication',
    icon: WrenchIcon,
    accent: 'from-[#FF74C8]/50 to-[#356CFF]/50',
    items: ['3D Printing', 'CNC Machining', 'Laser Cutting']
  },
  {
    category: 'Development Tools',
    icon: GitBranchIcon,
    accent: 'from-[#356CFF]/50 to-[#55E6FF]/50',
    items: ['Git', 'GitHub']
  }
]

const METRICS = [
  { label: 'Students Reached', target: 1300, decimals: 0, suffix: '+', detail: 'Hands-on STEM demos' },
  { label: 'Schools Visited', target: 100, decimals: 0, suffix: '+', detail: '52–60 outreach visits' },
  { label: 'B.E. ECE CGPA', target: 8.33, decimals: 2, suffix: '', detail: 'Data Science · Sathyabama' },
  { label: 'Class XII Score', target: 86.7, decimals: 1, suffix: '%', detail: 'Anna Gem Science Park' }
] as const

const EXPERIENCE_ENTRIES = [
  {
    org: 'Falling Apple STEM Lab',
    period: 'July 2025 – Present · Chennai',
    role: 'Senior Technical Trainer | Student Trainee | R&D Developer',
    bullets: [
      'Contribute to research, development, and prototyping activities involving embedded systems, electronics, rocketry, and physical science innovations.',
      'Supported STEM education and hands-on science demonstrations reaching approximately 1,300+ students across 100+ schools (52–60 school and institutional outreach visits).',
      'Contribute to technical initiatives and project development at Falling Apple, incubated by IITM Pravartak Technologies Foundation.'
    ]
  },
  {
    org: 'Central Skill Training and Fabrication Facility (CSTF), IIT Madras',
    period: '2026 · Chennai',
    role: 'CAD, Digital Manufacturing & Fabrication Training',
    bullets: [
      'Practical exposure to CAD modelling, SolidWorks, additive manufacturing, 3D printing, CNC machining, and laser cutting.',
      'Participated in engineering prototype development, component fabrication, and digital manufacturing workflows through the Falling Apple team.'
    ]
  }
] as const

const ACCOUNTS = [
  {
    label: 'LinkedIn',
    value: 'lohith-kumar-r-225590373',
    href: 'https://www.linkedin.com/in/lohith-kumar-r-225590373',
    external: true
  },
  {
    label: 'Instagram',
    value: '@l_o_h_i_t_h_______45',
    href: 'https://www.instagram.com/l_o_h_i_t_h_______45?cnvx=dnBhODhubmZ5Z2xr&utm_source=qr',
    external: true
  },
  {
    label: 'WhatsApp',
    value: '+91 93637 79257',
    href: 'https://wa.me/919363779257',
    external: true
  },
  {
    label: 'Email',
    value: 'lohithkumar2107@gmail.com',
    href: 'mailto:lohithkumar2107@gmail.com',
    copyValue: 'lohithkumar2107@gmail.com'
  },
  {
    label: 'Phone',
    value: '+91 93637 79257',
    href: 'tel:+919363779257',
    copyValue: '+91 93637 79257'
  }
]

type SectionHeadingProps = {
  eyebrow: string
  title: string
  reduceMotion: boolean | null
}

function SectionHeading({ eyebrow, title, reduceMotion }: SectionHeadingProps) {
  return (
    <div>
      <m.p
        className='text-[11px] font-semibold tracking-[0.2em] text-[#55E6FF] uppercase'
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.65, ease: EASE }}
      >
        {eyebrow}
      </m.p>
      <m.h2
        className='mt-2 text-3xl font-bold tracking-tight text-[#F4F7FF] sm:text-4xl'
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ delay: 0.08, duration: 0.75, ease: EASE }}
      >
        {title}
      </m.h2>
      <m.div
        aria-hidden
        className='mt-4 h-[2px] w-12 origin-left bg-gradient-to-r from-[#55E6FF] to-[#356CFF]'
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={{ delay: 0.18, duration: 0.75, ease: EASE }}
      />
    </div>
  )
}

function formatMetric(value: number, decimals: number, suffix: string) {
  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('en-US')
  return `${formatted}${suffix}`
}

function AnimatedCounter({
  target,
  decimals,
  suffix,
  reduceMotion
}: {
  target: number
  decimals: number
  suffix: string
  reduceMotion: boolean | null
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(() => formatMetric(target, decimals, suffix))

  useEffect(() => {
    if (reduceMotion) return
    if (!inView) return

    const controls = animate(0, target, {
      duration: 1.35,
      ease: EASE,
      onUpdate: latest => {
        setDisplay(formatMetric(latest, decimals, suffix))
      }
    })
    return () => controls.stop()
  }, [inView, target, decimals, suffix, reduceMotion])

  return (
    <span ref={ref} className='tabular-nums'>
      {reduceMotion ? formatMetric(target, decimals, suffix) : display}
    </span>
  )
}

export function ResumeSections() {
  const reduceMotion = useSafeReducedMotion()
  const [copied, setCopied] = useState<string | null>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.55']
  })

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text)
    setCopied(text)
    window.setTimeout(() => setCopied(current => (current === text ? null : current)), 1800)
  }

  const cardMotion = (index: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: VIEWPORT,
          transition: { delay: index * 0.09, duration: 0.75, ease: EASE }
        }

  return (
    <LazyMotion features={domAnimation}>
      <div className='mx-auto w-[min(calc(100vw-32px),1440px)] space-y-20 border-t border-[#F4F7FF]/15 py-20 sm:w-[min(calc(100vw-48px),1440px)] lg:w-[min(calc(100vw-80px),1440px)]'>
        {/* Profile & Education */}
        <section className='grid gap-10 lg:grid-cols-12'>
          <div className='lg:col-span-5'>
            <SectionHeading eyebrow='Profile & Education' title='Lohith Kumar R' reduceMotion={reduceMotion} />
            <m.p
              className='mt-5 leading-relaxed text-[#AAB6D9]'
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: 0.15, duration: 0.75, ease: EASE }}
            >
              Electronics and Communication Engineering undergraduate specializing in Data Science, with a CGPA of 8.33
              and hands-on experience in embedded systems, flight computer development, electronics prototyping, camera
              integration, and hardware testing.
            </m.p>
          </div>

          <div className='grid gap-6 sm:grid-cols-2 lg:col-span-7'>
            <m.div
              {...cardMotion(0)}
              className='rounded-3xl border border-[#F4F7FF]/14 glass p-6 transition-transform duration-300 hover:-translate-y-1'
            >
              <p className='text-[11px] font-semibold tracking-[0.18em] text-[#55E6FF] uppercase'>2025 – Present</p>
              <h3 className='mt-2 text-lg font-semibold text-[#F4F7FF]'>
                Sathyabama Institute of Science and Technology
              </h3>
              <p className='mt-1 text-sm text-[#AAB6D9]'>
                B.E. Electronics and Communication Engineering (Specialization: Data Science)
              </p>
              <p className='mt-4 text-sm font-medium text-[#F4F7FF]'>CGPA: 8.33/10 · Expected Graduation: 2029</p>
            </m.div>

            <m.div
              {...cardMotion(1)}
              className='rounded-3xl border border-[#F4F7FF]/14 glass p-6 transition-transform duration-300 hover:-translate-y-1'
            >
              <p className='text-[11px] font-semibold tracking-[0.18em] text-[#55E6FF] uppercase'>2025</p>
              <h3 className='mt-2 text-lg font-semibold text-[#F4F7FF]'>Anna Gem Science Park School</h3>
              <p className='mt-1 text-sm text-[#AAB6D9]'>Anna University Campus, Chennai · Higher Secondary</p>
              <p className='mt-4 text-sm font-medium text-[#F4F7FF]'>Class XII: 86.7% · Class X: 80%</p>
            </m.div>
          </div>
        </section>

        {/* Experience & Training — Vertical Timeline */}
        <section id='experience' className='grid gap-10 border-t border-[#F4F7FF]/15 pt-16 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <SectionHeading eyebrow='Experience & Training' title='R&D & Fabrication' reduceMotion={reduceMotion} />
            <p className='mt-4 text-sm leading-relaxed text-[#AAB6D9]'>
              Building real hardware systems from concept and CAD modelling through fabrication, outreach, and flight
              validation.
            </p>
          </div>

          <div ref={timelineRef} className='relative pl-8 sm:pl-10 lg:col-span-8'>
            {/* Base vertical track */}
            <div aria-hidden className='absolute top-3 bottom-3 left-3 w-[2px] bg-[#F4F7FF]/14 sm:left-4' />
            {/* Scroll-driven illuminated fill */}
            <m.div
              aria-hidden
              className='absolute top-3 bottom-3 left-3 w-[2px] origin-top bg-gradient-to-b from-[#55E6FF] via-[#356CFF] to-[#A66BFF] sm:left-4'
              style={reduceMotion ? { scaleY: 1 } : { scaleY: timelineProgress }}
            />

            <div className='space-y-8'>
              {EXPERIENCE_ENTRIES.map((entry, index) => (
                <m.article
                  key={entry.org}
                  {...cardMotion(index)}
                  className='group relative rounded-3xl border border-[#F4F7FF]/14 glass p-6 transition-colors duration-300 hover:border-[#55E6FF]/45 sm:p-8'
                >
                  {/* Timeline node */}
                  <m.span
                    aria-hidden
                    initial={reduceMotion ? false : { scale: 0.6, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className='absolute top-8 -left-[27px] grid h-4 w-4 place-items-center rounded-full border-2 border-[#55E6FF] bg-[#080B18] sm:-left-[31px]'
                  >
                    <span className='h-1.5 w-1.5 rounded-full bg-[#55E6FF]' />
                  </m.span>

                  <div className='flex flex-wrap items-baseline justify-between gap-2'>
                    <h3 className='text-xl font-semibold text-[#F4F7FF]'>{entry.org}</h3>
                    <span className='text-xs font-semibold tracking-[0.15em] text-[#AAB6D9] uppercase'>
                      {entry.period}
                    </span>
                  </div>
                  <p className='mt-1 text-sm font-medium text-[#55E6FF]'>{entry.role}</p>
                  <ul className='mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#F4F7FF]/85'>
                    {entry.bullets.map(bullet => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </m.article>
              ))}
            </div>
          </div>
        </section>

        {/* Pinned Projects Showcase (GSAP on desktop >=1024px, stacked cards on mobile/reduced) */}
        <ProjectsSection />

        {/* Technical Skills */}
        <section id='skills' className='grid gap-10 border-t border-[#F4F7FF]/15 pt-16 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <SectionHeading eyebrow='Capabilities' title='Technical Skills' reduceMotion={reduceMotion} />
            <p className='mt-4 text-sm leading-relaxed text-[#AAB6D9]'>
              Full-stack hardware engineering from microcontroller firmware and PCB prototyping to SolidWorks CAD and
              CNC fabrication.
            </p>
          </div>

          <div className='grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3'>
            {SKILL_GROUPS.map((group, index) => {
              const Icon = group.icon
              return (
                <m.div
                  key={group.category}
                  {...cardMotion(index * 0.45)}
                  className='group relative overflow-hidden rounded-3xl border border-[#F4F7FF]/14 glass p-5 transition-transform duration-300 hover:-translate-y-1'
                >
                  {/* Gradient border overlay on hover (opacity-only transition) */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br ${group.accent} p-[1px] opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                    style={{
                      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      WebkitMaskComposite: 'xor',
                      maskComposite: 'exclude'
                    }}
                  />
                  <div className='flex items-center gap-3'>
                    <span className='grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#55E6FF]/25 bg-[#356CFF]/15 text-[#55E6FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'>
                      <Icon className='h-4 w-4' aria-hidden />
                    </span>
                    <h3 className='text-xs font-semibold tracking-[0.12em] text-[#F4F7FF] uppercase'>
                      {group.category}
                    </h3>
                  </div>
                  <p className='mt-3 text-sm leading-relaxed text-[#AAB6D9]'>{group.items.join(' · ')}</p>
                </m.div>
              )
            })}
          </div>
        </section>

        {/* Honours, Metrics & Leadership */}
        <section id='awards' className='space-y-10 border-t border-[#F4F7FF]/15 pt-16'>
          <div className='grid gap-10 lg:grid-cols-12'>
            <div className='lg:col-span-4'>
              <SectionHeading eyebrow='Recognition & Impact' title='Honours & Leadership' reduceMotion={reduceMotion} />
            </div>

            {/* Real-number animated counters */}
            <div className='grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8'>
              {METRICS.map((metric, index) => (
                <m.div
                  key={metric.label}
                  {...cardMotion(index * 0.4)}
                  className='rounded-3xl border border-[#F4F7FF]/14 glass p-5'
                >
                  <p className='text-2xl font-bold tracking-tight text-[#55E6FF] sm:text-3xl'>
                    <AnimatedCounter
                      target={metric.target}
                      decimals={metric.decimals}
                      suffix={metric.suffix}
                      reduceMotion={reduceMotion}
                    />
                  </p>
                  <p className='mt-1 text-xs font-semibold tracking-[0.1em] text-[#F4F7FF] uppercase'>{metric.label}</p>
                  <p className='mt-1 text-xs text-[#AAB6D9]'>{metric.detail}</p>
                </m.div>
              ))}
            </div>
          </div>

          <div className='grid gap-6 lg:grid-cols-12'>
            {/* Highlighted Shaastra 2026 First Place Card */}
            <m.div
              {...cardMotion(0)}
              className='relative overflow-hidden rounded-3xl border border-[#A66BFF]/45 glass p-6 sm:p-8 lg:col-span-7'
            >
              <div
                aria-hidden
                className='pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(166,107,255,0.28),transparent)]'
              />
              <div className='inline-flex items-center gap-2 rounded-full border border-[#FF74C8]/40 bg-[#A66BFF]/18 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#FF74C8] uppercase'>
                <TrophyIcon className='h-3.5 w-3.5' aria-hidden />
                Featured Honour · First Place
              </div>
              <h3 className='mt-4 text-2xl font-bold tracking-tight text-[#F4F7FF]'>
                IIT Madras Shaastra 2026 — Institute Open House
              </h3>
              <p className='mt-2 text-sm leading-relaxed text-[#AAB6D9]'>
                Awarded First Place for Best Performance by the Falling Apple team among IIT stalls for presenting
                experimental rocketry projects and physical science innovations.
              </p>

              <ul className='mt-6 space-y-3 border-t border-[#F4F7FF]/12 pt-5 text-sm leading-relaxed text-[#F4F7FF]/90'>
                <li className='flex items-start gap-2.5'>
                  <AwardIcon className='mt-0.5 h-4 w-4 shrink-0 text-[#55E6FF]' aria-hidden />
                  <span>
                    <strong>Project Expo Award — St. Joseph&apos;s College of Engineering:</strong> Recognized for
                    engineering project presentation and innovation.
                  </span>
                </li>
                <li className='flex items-start gap-2.5'>
                  <AwardIcon className='mt-0.5 h-4 w-4 shrink-0 text-[#55E6FF]' aria-hidden />
                  <span>
                    <strong>IEEE South Zone Cyber Clash:</strong> Award recognition.
                  </span>
                </li>
              </ul>
            </m.div>

            {/* Leadership & Languages */}
            <m.div
              {...cardMotion(1)}
              className='space-y-4 rounded-3xl border border-[#F4F7FF]/14 glass p-6 sm:p-8 lg:col-span-5'
            >
              <h3 className='text-sm font-semibold tracking-wider text-[#55E6FF] uppercase'>
                Leadership &amp; Languages
              </h3>
              <ul className='space-y-4 text-sm leading-relaxed text-[#F4F7FF]/90'>
                <li className='transition-transform duration-300 hover:translate-x-1'>
                  <strong className='text-[#F4F7FF]'>All India Universities (AIU) Student Coordinator:</strong>{' '}
                  <span className='text-[#AAB6D9]'>National-level inter-university event coordination.</span>
                </li>
                <li className='transition-transform duration-300 hover:translate-x-1'>
                  <strong className='text-[#F4F7FF]'>Bass Guitarist:</strong>{' '}
                  <span className='text-[#AAB6D9]'>Sathyabama University Band Team.</span>
                </li>
                <li className='transition-transform duration-300 hover:translate-x-1'>
                  <strong className='text-[#F4F7FF]'>Languages:</strong>{' '}
                  <span className='text-[#AAB6D9]'>
                    Tamil (Native), English (Professional Working), Telugu (Conversational).
                  </span>
                </li>
              </ul>
            </m.div>
          </div>
        </section>

        {/* Contact & Account Details */}
        <section id='contact' className='grid gap-10 border-t border-[#F4F7FF]/15 pt-16 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <SectionHeading eyebrow='Connect' title='Ready for Launch' reduceMotion={reduceMotion} />
            <p className='mt-4 text-sm leading-relaxed text-[#AAB6D9]'>
              Reach out for Embedded Systems, Electronics Hardware Development, Flight Computer R&amp;D, or Engineering
              collaborations.
            </p>
            <m.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: 0.2, duration: 0.7, ease: EASE }}
              className='mt-6'
            >
              <a
                href='mailto:lohithkumar2107@gmail.com'
                className='inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#55E6FF] to-[#356CFF] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-[#080B18] uppercase transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF]'
              >
                <span>Start a Conversation</span>
                <ArrowUpRightIcon className='h-4 w-4' aria-hidden />
              </a>
            </m.div>
          </div>

          <div className='grid gap-4 sm:grid-cols-2 lg:col-span-8'>
            {ACCOUNTS.map((account, index) => (
              <m.div
                key={account.label}
                {...cardMotion(index * 0.4)}
                className='group flex items-center justify-between gap-4 rounded-3xl border border-[#F4F7FF]/15 glass p-5 transition-colors duration-300 hover:border-[#55E6FF]/70'
              >
                <a
                  href={account.href}
                  target={account.external ? '_blank' : undefined}
                  rel={account.external ? 'noreferrer' : undefined}
                  className='min-w-0 flex-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF]'
                >
                  <p className='text-[11px] font-semibold tracking-[0.18em] text-[#AAB6D9] uppercase'>
                    {account.label}
                  </p>
                  <p className='mt-1 truncate text-sm font-semibold text-[#F4F7FF] transition-colors duration-200 group-hover:text-[#55E6FF]'>
                    {account.value}
                  </p>
                </a>

                {account.copyValue ? (
                  <button
                    type='button'
                    onClick={() => handleCopy(account.copyValue)}
                    aria-label={
                      copied === account.copyValue ? `${account.label} copied` : `Copy ${account.label}`
                    }
                    className='grid min-h-[44px] min-w-[44px] shrink-0 place-items-center rounded-full border border-[#F4F7FF]/25 text-[#F4F7FF] transition-colors duration-200 hover:border-[#55E6FF] hover:bg-[#55E6FF] hover:text-[#080B18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF]'
                  >
                    {copied === account.copyValue ? (
                      <CheckIcon className='h-4 w-4' aria-hidden />
                    ) : account.label === 'Email' ? (
                      <MailIcon className='h-4 w-4' aria-hidden />
                    ) : account.label === 'Phone' ? (
                      <PhoneIcon className='h-4 w-4' aria-hidden />
                    ) : (
                      <CopyIcon className='h-4 w-4' aria-hidden />
                    )}
                  </button>
                ) : (
                  <a
                    href={account.href}
                    target={account.external ? '_blank' : undefined}
                    rel={account.external ? 'noreferrer' : undefined}
                    aria-label={`Open ${account.label}`}
                    className='grid min-h-[44px] min-w-[44px] shrink-0 place-items-center rounded-full bg-[#55E6FF] text-[#080B18] transition-transform duration-300 group-hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF]'
                  >
                    <ArrowUpRightIcon className='h-4 w-4' aria-hidden />
                  </a>
                )}
              </m.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <m.footer
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
          className='flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F7FF]/15 pt-8 text-xs tracking-[0.15em] text-[#AAB6D9] uppercase'
        >
          <span>Lohith Kumar R · Chennai, Tamil Nadu</span>
          <div className='flex flex-wrap items-center gap-6'>
            <a
              href='mailto:lohithkumar2107@gmail.com'
              className='inline-flex min-h-[44px] items-center transition-colors hover:text-[#55E6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF]'
            >
              lohithkumar2107@gmail.com
            </a>
            <a
              href='https://www.linkedin.com/in/lohith-kumar-r-225590373'
              target='_blank'
              rel='noreferrer'
              className='inline-flex min-h-[44px] items-center transition-colors hover:text-[#55E6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF]'
            >
              LinkedIn
            </a>
            <button
              type='button'
              onClick={() => window.dispatchEvent(new Event('lk-replay-intro'))}
              className='inline-flex min-h-[44px] items-center rounded-full border border-[#F4F7FF]/20 px-4 text-[11px] font-medium text-[#F4F7FF] transition-colors hover:border-[#55E6FF] hover:text-[#55E6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6FF] md:hidden'
            >
              ↻ Replay intro
            </button>
          </div>
        </m.footer>
      </div>
    </LazyMotion>
  )
}

'use client'

import { useState } from 'react'
import { LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react'
import { ArrowUpRightIcon, CheckIcon, CopyIcon, MailIcon, PhoneIcon } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1] as const
const VIEWPORT = { once: true, amount: 0.18 } as const

const SKILL_GROUPS = [
  {
    category: 'Embedded Systems',
    items: ['ESP32', 'Arduino', 'Arduino IDE', 'Microcontroller Programming', 'Camera Integration', 'Sensor Interfacing']
  },
  {
    category: 'Electronics Hardware',
    items: ['Circuit Design', 'PCB Prototyping', 'Hardware Assembly', 'Soldering', 'Hardware Debugging', 'Prototype Testing']
  },
  {
    category: 'CAD & Design Software',
    items: ['SolidWorks', 'EasyEDA', 'Tinkercad', 'Blender']
  },
  {
    category: 'Programming',
    items: ['C', 'Python', 'MATLAB']
  },
  {
    category: 'Digital Fabrication',
    items: ['3D Printing', 'CNC Machining', 'Laser Cutting']
  },
  {
    category: 'Development Tools',
    items: ['Git', 'GitHub']
  }
]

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

/** Animated editorial section heading with a pen-stroke accent rule. */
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
        className='mt-2 text-3xl font-bold tracking-tight'
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ delay: 0.08, duration: 0.75, ease: EASE }}
      >
        {title}
      </m.h2>
      <m.div
        aria-hidden
        className='mt-4 h-[2px] w-12 origin-left bg-[#55E6FF]'
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={{ delay: 0.18, duration: 0.75, ease: EASE }}
      />
    </div>
  )
}

export function ResumeSections() {
  const reduceMotion = useReducedMotion()
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text)
    setCopied(text)
    window.setTimeout(() => setCopied(current => (current === text ? null : current)), 1800)
  }

  const cardMotion = (index: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: VIEWPORT,
          transition: { delay: index * 0.1, duration: 0.8, ease: EASE },
          whileHover: { y: -4, transition: { duration: 0.3, ease: EASE } }
        }

  return (
    <LazyMotion features={domAnimation}>
      <div className='mx-auto w-[min(calc(100vw-32px),1440px)] space-y-20 border-t border-[#F4F7FF]/15 py-20 sm:w-[min(calc(100vw-48px),1440px)] lg:w-[min(calc(100vw-80px),1440px)]'>
        {/* Profile & Education */}
        <section className='grid gap-10 lg:grid-cols-12'>
          <div className='lg:col-span-5'>
            <SectionHeading eyebrow='Profile' title='Lohith Kumar R' reduceMotion={reduceMotion} />
            <m.p
              className='mt-5 leading-relaxed text-[#aab6d9]'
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
              className='rounded-3xl border border-transparent glass p-6 transition-colors duration-300 hover:border-[#55E6FF]/40 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.55)]'
            >
              <p className='text-[11px] font-semibold tracking-[0.18em] text-[#aab6d9] uppercase'>2025 – Present</p>
              <h3 className='mt-2 text-lg font-semibold'>Sathyabama Institute of Science and Technology</h3>
              <p className='mt-1 text-sm text-[#aab6d9]'>
                B.E. Electronics and Communication Engineering (Specialization: Data Science)
              </p>
              <p className='mt-4 text-sm font-medium'>CGPA: 8.33/10 · Expected Graduation: 2029</p>
            </m.div>

            <m.div
              {...cardMotion(1)}
              className='rounded-3xl border border-transparent glass p-6 transition-colors duration-300 hover:border-[#55E6FF]/40 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.55)]'
            >
              <p className='text-[11px] font-semibold tracking-[0.18em] text-[#aab6d9] uppercase'>2025</p>
              <h3 className='mt-2 text-lg font-semibold'>Anna Gem Science Park School</h3>
              <p className='mt-1 text-sm text-[#aab6d9]'>Anna University Campus, Chennai · Higher Secondary</p>
              <p className='mt-4 text-sm font-medium'>Class XII: 86.7% · Class X: 80%</p>
            </m.div>
          </div>
        </section>

        {/* Experience & Training */}
        <section id='experience' className='grid gap-10 border-t border-[#F4F7FF]/15 pt-16 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <SectionHeading eyebrow='Experience & Training' title='R&D & Fabrication' reduceMotion={reduceMotion} />
          </div>

          <div className='space-y-8 lg:col-span-8'>
            <m.article
              {...cardMotion(0)}
              className='group relative overflow-hidden rounded-3xl border border-transparent glass p-6 transition-colors duration-300 hover:border-[#55E6FF]/40 hover:shadow-[0_22px_45px_-22px_rgba(0,0,0,0.55)] sm:p-8'
            >
              <span
                aria-hidden
                className='absolute top-0 left-0 h-full w-1 origin-top scale-y-0 bg-[#55E6FF] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100'
              />
              <div className='flex flex-wrap items-baseline justify-between gap-2'>
                <h3 className='text-xl font-semibold'>Falling Apple STEM Lab</h3>
                <span className='text-xs font-semibold tracking-[0.15em] text-[#aab6d9] uppercase'>
                  July 2025 – Present · Chennai
                </span>
              </div>
              <p className='mt-1 text-sm font-medium text-[#55E6FF]'>
                Senior Technical Trainer | Student Trainee | R&amp;D Developer
              </p>
              <ul className='mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#F4F7FF]/85'>
                <li>
                  Contribute to research, development, and prototyping activities involving embedded systems,
                  electronics, rocketry, and physical science innovations.
                </li>
                <li>
                  Supported STEM education and hands-on science demonstrations reaching approximately 1,300+ students
                  across 100+ schools (52–60 school and institutional outreach visits).
                </li>
                <li>
                  Contribute to technical initiatives and project development at Falling Apple, incubated by IITM
                  Pravartak Technologies Foundation.
                </li>
              </ul>
            </m.article>

            <m.article
              {...cardMotion(1)}
              className='group relative overflow-hidden rounded-3xl border border-transparent glass p-6 transition-colors duration-300 hover:border-[#55E6FF]/40 hover:shadow-[0_22px_45px_-22px_rgba(0,0,0,0.55)] sm:p-8'
            >
              <span
                aria-hidden
                className='absolute top-0 left-0 h-full w-1 origin-top scale-y-0 bg-[#55E6FF] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100'
              />
              <div className='flex flex-wrap items-baseline justify-between gap-2'>
                <h3 className='text-xl font-semibold'>
                  Central Skill Training and Fabrication Facility (CSTF), IIT Madras
                </h3>
                <span className='text-xs font-semibold tracking-[0.15em] text-[#aab6d9] uppercase'>2026 · Chennai</span>
              </div>
              <p className='mt-1 text-sm font-medium text-[#55E6FF]'>CAD, Digital Manufacturing &amp; Fabrication Training</p>
              <ul className='mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#F4F7FF]/85'>
                <li>
                  Practical exposure to CAD modelling, SolidWorks, additive manufacturing, 3D printing, CNC machining,
                  and laser cutting.
                </li>
                <li>
                  Participated in engineering prototype development, component fabrication, and digital manufacturing
                  workflows through the Falling Apple team.
                </li>
              </ul>
            </m.article>
          </div>
        </section>

        {/* Technical Projects */}
        <section id='projects' className='grid gap-10 border-t border-[#F4F7FF]/15 pt-16 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <SectionHeading eyebrow='Technical Projects' title='Selected Hardware' reduceMotion={reduceMotion} />
          </div>

          <div className='grid gap-6 sm:grid-cols-2 lg:col-span-8'>
            <m.article
              {...cardMotion(0)}
              className='group relative overflow-hidden rounded-3xl border border-[#F4F7FF]/15 glass p-6 transition-colors duration-300 hover:border-[#55E6FF] hover:shadow-[0_22px_45px_-22px_rgba(0,0,0,0.55)]'
            >
              <div className='flex items-center justify-between'>
                <p className='text-xs font-semibold tracking-[0.15em] text-[#aab6d9] uppercase'>2025 – Present</p>
                <span className='h-2 w-2 rounded-full bg-[#55E6FF] transition-transform duration-300 group-hover:scale-150' />
              </div>
              <h3 className='mt-2 text-xl font-semibold transition-colors duration-300 group-hover:text-[#55E6FF]'>
                ESP32-Based Flight Computer for Experimental Rocketry
              </h3>
              <ul className='mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#aab6d9]'>
                <li>Designed and developed a rocket flight computer using ESP32 and Arduino Nano platforms.</li>
                <li>Built an ESP32 camera-integrated system to capture imagery during ascent and descent.</li>
                <li>
                  Executed electronics integration, hardware assembly, ejection mechanism testing, and two-stage rocket
                  separation demonstrations.
                </li>
              </ul>
            </m.article>

            <m.article
              {...cardMotion(1)}
              className='group relative overflow-hidden rounded-3xl border border-[#F4F7FF]/15 glass p-6 transition-colors duration-300 hover:border-[#55E6FF] hover:shadow-[0_22px_45px_-22px_rgba(0,0,0,0.55)]'
            >
              <div className='flex items-center justify-between'>
                <p className='text-xs font-semibold tracking-[0.15em] text-[#aab6d9] uppercase'>2025 – Present</p>
                <span className='h-2 w-2 rounded-full bg-[#55E6FF] transition-transform duration-300 group-hover:scale-150' />
              </div>
              <h3 className='mt-2 text-xl font-semibold transition-colors duration-300 group-hover:text-[#55E6FF]'>
                Physical Science and Engineering Innovations
              </h3>
              <ul className='mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#aab6d9]'>
                <li>
                  Develop and demonstrate practical physical science and engineering concepts through interactive
                  experiments and hands-on technical activities.
                </li>
                <li>
                  Presented rocketry projects and physical science innovations at IIT Madras Shaastra 2026 Institute
                  Open House as part of the Falling Apple team.
                </li>
              </ul>
            </m.article>
          </div>
        </section>

        {/* Technical Skills */}
        <section id='skills' className='grid gap-10 border-t border-[#F4F7FF]/15 pt-16 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <SectionHeading eyebrow='Capabilities' title='Technical Skills' reduceMotion={reduceMotion} />
          </div>

          <div className='grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3'>
            {SKILL_GROUPS.map((group, index) => (
              <m.div
                key={group.category}
                {...cardMotion(index * 0.5)}
                className='rounded-3xl border border-transparent glass p-5 transition-colors duration-300 hover:border-[#55E6FF]/40'
              >
                <h3 className='text-sm font-semibold tracking-wide uppercase'>{group.category}</h3>
                <p className='mt-2 text-sm leading-relaxed text-[#aab6d9]'>{group.items.join(' · ')}</p>
              </m.div>
            ))}
          </div>
        </section>

        {/* Honours, Awards & Leadership */}
        <section id='awards' className='grid gap-10 border-t border-[#F4F7FF]/15 pt-16 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <SectionHeading eyebrow='Recognition' title='Honours & Leadership' reduceMotion={reduceMotion} />
          </div>

          <div className='grid gap-6 sm:grid-cols-2 lg:col-span-8'>
            <m.div
              {...cardMotion(0)}
              className='space-y-4 rounded-3xl border border-transparent glass p-6 transition-colors duration-300 hover:border-[#55E6FF]/40 hover:shadow-[0_22px_45px_-22px_rgba(0,0,0,0.55)]'
            >
              <h3 className='text-sm font-semibold tracking-wider text-[#55E6FF] uppercase'>Honours &amp; Awards</h3>
              <ul className='space-y-3 text-sm leading-relaxed'>
                <li className='transition-transform duration-300 hover:translate-x-1'>
                  <strong>First Place — IIT Madras Shaastra 2026 Institute Open House:</strong> Best Performance by the
                  Falling Apple team among IIT stalls.
                </li>
                <li className='transition-transform duration-300 hover:translate-x-1'>
                  <strong>Project Expo Award — St. Joseph&apos;s College of Engineering:</strong> Recognized for
                  engineering project presentation and innovation.
                </li>
                <li className='transition-transform duration-300 hover:translate-x-1'>
                  <strong>IEEE South Zone Cyber Clash:</strong> Award recognition.
                </li>
              </ul>
            </m.div>

            <m.div
              {...cardMotion(1)}
              className='space-y-4 rounded-3xl border border-transparent glass p-6 transition-colors duration-300 hover:border-[#55E6FF]/40 hover:shadow-[0_22px_45px_-22px_rgba(0,0,0,0.55)]'
            >
              <h3 className='text-sm font-semibold tracking-wider text-[#55E6FF] uppercase'>Leadership &amp; Languages</h3>
              <ul className='space-y-3 text-sm leading-relaxed'>
                <li className='transition-transform duration-300 hover:translate-x-1'>
                  <strong>All India Universities (AIU) Student Coordinator:</strong> National-level inter-university
                  event coordination.
                </li>
                <li className='transition-transform duration-300 hover:translate-x-1'>
                  <strong>Bass Guitarist:</strong> Sathyabama University Band Team.
                </li>
                <li className='transition-transform duration-300 hover:translate-x-1'>
                  <strong>Languages:</strong> Tamil (Native), English (Professional Working), Telugu (Conversational).
                </li>
              </ul>
            </m.div>
          </div>
        </section>

        {/* Account Details & Connect */}
        <section id='contact' className='grid gap-10 border-t border-[#F4F7FF]/15 pt-16 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <SectionHeading eyebrow='Connect' title='Account Details' reduceMotion={reduceMotion} />
            <p className='mt-4 text-sm leading-relaxed text-[#aab6d9]'>
              Reach out for Embedded Systems, Electronics Hardware Development, or Engineering Research opportunities.
            </p>
          </div>

          <div className='grid gap-4 sm:grid-cols-2 lg:col-span-8'>
            {ACCOUNTS.map((account, index) => (
              <m.div
                key={account.label}
                {...cardMotion(index * 0.5)}
                className='group flex items-center justify-between gap-4 rounded-3xl border border-[#F4F7FF]/15 glass p-5 transition-colors duration-300 hover:border-[#55E6FF]'
              >
                <a
                  href={account.href}
                  target={account.external ? '_blank' : undefined}
                  rel={account.external ? 'noreferrer' : undefined}
                  className='min-w-0 flex-1'
                >
                  <p className='text-[11px] font-semibold tracking-[0.18em] text-[#aab6d9] uppercase'>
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
                    aria-label={`Copy ${account.label}`}
                    className='grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#F4F7FF]/25 text-[#F4F7FF] transition-colors duration-200 hover:border-[#55E6FF] hover:bg-[#55E6FF] hover:text-[#080B18]'
                  >
                    {copied === account.copyValue ? (
                      <CheckIcon className='h-4 w-4' />
                    ) : account.label === 'Email' ? (
                      <MailIcon className='h-4 w-4' />
                    ) : account.label === 'Phone' ? (
                      <PhoneIcon className='h-4 w-4' />
                    ) : (
                      <CopyIcon className='h-4 w-4' />
                    )}
                  </button>
                ) : (
                  <a
                    href={account.href}
                    target={account.external ? '_blank' : undefined}
                    rel={account.external ? 'noreferrer' : undefined}
                    aria-label={`Open ${account.label}`}
                    className='grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#55E6FF] text-[#080B18] transition-transform duration-300 group-hover:scale-105'
                  >
                    <ArrowUpRightIcon className='h-4 w-4' />
                  </a>
                )}
              </m.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className='flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F7FF]/15 pt-8 text-xs tracking-[0.15em] text-[#aab6d9] uppercase'>
          <span>Lohith Kumar R · Chennai, Tamil Nadu</span>
          <div className='flex flex-wrap gap-6'>
            <a href='mailto:lohithkumar2107@gmail.com' className='transition-colors hover:text-[#55E6FF]'>
              lohithkumar2107@gmail.com
            </a>
            <a
              href='https://www.linkedin.com/in/lohith-kumar-r-225590373'
              target='_blank'
              rel='noreferrer'
              className='transition-colors hover:text-[#55E6FF]'
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </LazyMotion>
  )
}

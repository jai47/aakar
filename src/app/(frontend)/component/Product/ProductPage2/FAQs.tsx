'use client'

import { useState } from 'react'
import clsx from 'clsx'

type FAQ = {
  id: number
  question: string
  answer: string
}

const dermatologistFaqs: FAQ[] = [
  {
    id: 1,
    question: 'What makes V-Tech System different from conventional skin boosters?',
    answer:
      'It uses synthetic exosomes and polynucleotides for controlled, targeted regeneration without immune stimulation.',
  },
  {
    id: 2,
    question: 'Are the exosomes biologically derived?',
    answer:
      'No, the system contains synthetic exosomes, ensuring safety, consistency, and zero disease transmission risk.',
  },
  {
    id: 3,
    question: 'What role do polynucleotides play?',
    answer:
      'Polynucleotides support tissue repair, hydration, and improvement in skin structure.',
  },
  {
    id: 4,
    question: 'Can V-Tech System be used post-procedure?',
    answer:
      'Yes, it is suitable for supporting skin recovery following aesthetic procedures.',
  },
  {
    id: 5,
    question: 'Is the system safe for repeated use?',
    answer:
      'Yes, when used as per protocol, it demonstrates a favourable safety profile.',
  },
  {
    id: 6,
    question: 'Does it stimulate the immune system?',
    answer:
      'No, the formulation is designed to avoid immune overstimulation.',
  },
  {
    id: 7,
    question: 'Is special patient preparation required?',
    answer:
      'No special preparation is required beyond standard skin evaluation.',
  },
 
]

const patientFaqs: FAQ[] = [
  {
    id: 1,
    question: 'What is V-Tech System used for?',
    answer:
      'V-Tech System is used to improve skin quality, firmness, hydration, and overall rejuvenation through advanced regenerative actives.',
  },
  {
    id: 2,
    question: 'Is the treatment invasive?',
    answer:
      'No, it is a non-surgical, professional skin treatment system.',
  },
  {
    id: 3,
    question: 'When are results visible?',
    answer: 'Skin hydration and radiance are often visible from the first session, with progressive improvement over time.',
  },
  {
    id: 4,
    question: 'Is there any downtime?',
    answer:
      'Downtime is minimal, allowing patients to resume routine activities shortly after treatment.',
  },
  {
    id: 5,
    question: 'Is V-Tech System suitable for all skin types?',
    answer: 'The system is adaptable and can be customised for different skin conditions by a trained professional.',
  },
  {
    id: 6,
    question: 'How many sessions are required?',
    answer:
      'Results may be seen early; maintenance sessions are generally recommended every 2–3 months.',
  },
  {
    id: 7,
    question: 'Can it be combined with other treatments?',
    answer: 'Yes, it can be incorporated into combination aesthetic treatment plans as advised by the practitioner.',
  },
 
]

export default function FAQs() {
  const [activeTab, setActiveTab] = useState<'dermatologists' | 'patients'>('dermatologists')
  const [openId, setOpenId] = useState<number | null>(1)

  const faqs = activeTab === 'dermatologists' ? dermatologistFaqs : patientFaqs

  const handleTabChange = (tab: 'dermatologists' | 'patients') => {
    setActiveTab(tab)
    setOpenId(1) // reset accordion when switching
  }

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section className="container container-bottom w-full bg-white">
      <div>
        {/* Heading */}
        <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] text-[#000000] leading-[2.5rem] sm:leading-[6.625rem]font-semibold sm:font-medium tracking-tight xl:pb-6 2xl:pb-12">
          Frequently Asked Questions
        </h2>

        {/* Tabs */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => handleTabChange('dermatologists')}
            className={clsx(
              'w-full sm:w-fit uppercase px-4 py-2 flex justify-center rounded-lg transition-all duration-500 border text-[1rem] 2xl:text-[1.25rem]',
              activeTab === 'dermatologists'
                ? 'bg-black text-white border-black'
                : 'bg-white text-black border-black hover:bg-black hover:text-white',
            )}
          >
            FOR DERMATOLOGISTS
          </button>

          <button
            onClick={() => handleTabChange('patients')}
            className={clsx(
              'w-full sm:w-fit uppercase px-4 py-2 flex justify-center rounded-lg transition-all duration-500 border text-[1rem] 2xl:text-[1.25rem]',
              activeTab === 'patients'
                ? 'bg-black text-white border-black'
                : 'bg-white text-black border-black hover:bg-black hover:text-white',
            )}
          >
            FOR PATIENTS
          </button>
        </div>

        {/* FAQ List */}
        <div className="mt-16 divide-y divide-gray-300 rounded-xl bg-white">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id

            return (
              <div key={faq.id}>
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span
                    className={clsx(
                      'px-6 text-black text-[1rem] sm:text-lg 2xl:text-[1.5rem] leading-[2rem]',
                      isOpen ? 'py-4 font-bold' : 'py-10 font-normal',
                    )}
                  >
                    Q{faq.id}. {faq.question}
                  </span>

                  {isOpen ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      className="h-5 w-5 text-gray-600"
                    >
                      <path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      className="h-5 w-5 text-gray-600"
                    >
                      <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
                    </svg>
                  )}
                </button>

                <div
                  className={clsx(
                    'grid transition-all duration-300 ease-in-out',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-10 text-[1rem] sm:text-lg font-normal leading-relaxed text-[#2C2C2C] lg:max-w-3xl xl:max-w-4xl">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

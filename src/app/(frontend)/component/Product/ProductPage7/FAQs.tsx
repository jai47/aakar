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
    question: 'What role does biocellulose play in Exocell Mask?',
    answer:
      'It provides superior adhesion and uniform delivery of actives.',
  },
  {
    id: 2,
    question: 'How do synthetic exosomes enhance performance?',
    answer:
      'They support effective transdermal conveyance without immune stimulation.',
  },
  {
    id: 3,
    question: 'Is Exocell Mask suitable post-needling?',
    answer:
      'Yes, it is designed to enhance outcomes following microneedling procedures.',
  },
  {
    id: 4,
    question: 'Does the mask occlude the skin excessively?',
    answer:
      'No, the biocellulose matrix balances occlusion with breathability.',
  },
  {
    id: 5,
    question: 'Can Exocell Mask be used on compromised skin?',
    answer:
      'Yes, under professional supervision, it supports regeneration and protection.',
  },
  {
    id: 6,
    question: 'What is the function of Hexapeptide-8?',
    answer:
      'It contributes to a lifting and smoothing effect.',
  },
  {
    id: 7,
    question: 'Are preservatives or fragrances present?',
    answer:
      'The formulation focuses on functional actives; sensitivity assessment is advised.',
  },
  {
    id: 8,
    question: 'Is repeated use safe?',
    answer:
      'Yes, when used as per recommended protocols.',
  },
  {
    id: 9,
    question: 'Can it replace post-procedure creams?',
    answer:
      'It complements post-procedure care but does not replace prescribed treatments.',
  },
  {
    id: 10,
    question: 'QIs Exocell Mask suitable year-round?',
    answer:
      'Yes, usage depends on skin condition and clinical judgment.',
  },
]

const patientFaqs: FAQ[] = [
  {
    id: 1,
    question: 'What is Exocell Mask used for?',
    answer:
      'Exocell Mask is used to hydrate, regenerate, protect, and improve overall skin quality.',
  },
  {
    id: 2,
    question: 'What makes Exocell Mask different from regular sheet masks?',
    answer:
      'Its biocellulose structure and synthetic exosomes allow deeper conveyance and better skin adhesion.',
  },
  {
    id: 3,
    question: 'Is the mask invasive?',
    answer: 'No, it is a non-invasive professional topical treatment.',
  },
  {
    id: 4,
    question: 'Can it be used after aesthetic procedures?',
    answer:
      'Yes, it is suitable for post-procedure skin recovery and support.',
  },
  {
    id: 5,
    question: 'How long should the mask be left on?',
    answer: 'Application time varies from 30 to 45 minutes, depending on protocol.',
  },
  {
    id: 6,
    question: 'Is there any downtime after use?',
    answer:
      'No downtime is typically required.',
  },
  {
    id: 7,
    question: 'Can it be used on sensitive skin?',
    answer: 'Suitability depends on individual skin assessment.',
  },
  {
    id: 8,
    question: 'Should the face be rinsed after removing the mask?',
    answer:
      'No, the remaining serum should be gently massaged into the skin.',
  },
  {
    id: 9,
    question: 'How often can Exocell Mask be used?',
    answer:
      'Frequency depends on skin condition and professional recommendation.',
  },
  {
    id: 10,
    question: 'Can it be combined with other treatments?',
    answer:
      'Yes, it is commonly used alongside aesthetic procedures and skincare protocols.',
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

'use client'

import { useState } from 'react'
import clsx from 'clsx'

type FAQ = {
  id: number
  question: string
  answer: string
}

const dermatologistFaqs: FAQ[] =  [
  {
    id: 1,
    question: 'What differentiates Exotech Gel from standard cosmetic gels?',
    answer:
      'It uses synthetic exosomal delivery to enhance penetration and activity of actives.',
  },
  {
    id: 2,
    question: 'What role does colloidal gold play in the formulation?',
    answer:
      'Colloidal gold supports peptide efficacy and contributes to skin vitality.',
  },
  {
    id: 3,
    question: 'Are the exosomes biologically derived?',
    answer:
      'No, the formulation contains synthetic exosomal structures, ensuring safety and consistency.',
  },
  {
    id: 4,
    question: 'Does Exotech Gel stimulate the immune system?',
    answer:
      'No, the synthetic exosomal system is designed to avoid immune overstimulation.',
  },
  {
    id: 5,
    question: 'Can it be used on sensitive skin?',
    answer:
      'It may be used with caution after proper skin assessment.',
  },
  {
    id: 6,
    question: 'Is the product suitable for post-procedure recovery?',
    answer:
      'Yes, it supports hydration and barrier comfort post-procedure.',
  },
  {
    id: 7,
    question: 'What is the role of polynucleotides in this gel?',
    answer:
      'They support skin structure, hydration, and regenerative processes.',
  },
  {
    id: 8,
    question: 'Can it be layered with other actives?',
    answer:
      'Layering should be done based on professional protocol planning.',
  },
  {
    id: 9,
    question: 'Is repeated use safe?',
    answer:
      'Yes, when used as per recommended guidelines.',
  },
  {
    id: 10,
    question: 'QDoes Exotech Gel replace injectable treatments?',
    answer:
      'No, it complements injectable and device-based treatments as part of a comprehensive aesthetic plan.',
  },
]

const patientFaqs: FAQ[] =  [
  {
    id: 1,
    question: 'What is Exotech Gel used for?',
    answer:
      'Exotech Gel is used to support skin lifting, biorestructuring, hydration, and anti-ageing effects.',
  },
  {
    id: 2,
    question: 'Is Exotech Gel a medical injectable?',
    answer:
      'No, it is a professional topical gel formulation.',
  },
  {
    id: 3,
    question: 'Is the gel suitable for all skin types?',
    answer:
      'Suitability depends on individual skin assessment and professional judgment.',
  },
  {
    id: 4,
    question: 'Does Exotech Gel provide instant results?',
    answer:
      'Some effects such as hydration and comfort may be noticeable early, with progressive results over time.',
  },
  {
    id: 5,
    question: 'Is there any downtime after application?',
    answer:
      'No downtime is typically required.',
  },
  {
    id: 6,
    question: 'Can it be used after aesthetic procedures?',
    answer:
      'Yes, it may be incorporated into post-procedure skin care protocols as advised.',
  },
  {
    id: 7,
    question: 'How often can Exotech Gel be applied?',
    answer:
      'Frequency depends on the treatment protocol and skin condition.',
  },
  {
    id: 8,
    question: 'Does it cause peeling or irritation?',
    answer:
      'The formulation is designed to reduce superficial irritation related to dryness and itching.',
  },
  {
    id: 9,
    question: 'Can it be combined with other skincare treatments?',
    answer:
      'Yes, it can be used alongside other professional aesthetic treatments.',
  },
  {
    id: 10,
    question: 'QIs Exotech Gel suitable for long-term use?',
    answer:
      'Yes, when used as recommended by a professional.',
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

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
    question: 'What differentiates Exosignal Hair from conventional mesotherapy or PRP?',
    answer:
      'Exosignal Hair utilises synthetic exosome technology combined with PDRN and peptides, offering targeted cellular signalling and consistent formulation compared to biological therapies.',
  },
  {
    id: 2,
    question: 'Can Exosignal Hair be combined with other hair loss treatments?',
    answer:
      'Yes, it can be safely combined with treatments such as PRP, mesotherapy, or topical therapies depending on clinical assessment.',
  },
  {
    id: 3,
    question: 'Is Exosignal Hair suitable for advanced alopecia?',
    answer:
      'It may support scalp health and follicular stimulation, but suitability depends on the stage of alopecia and clinical evaluation.',
  },
  {
    id: 4,
    question: 'What role does PDRN play in this formulation?',
    answer:
      'PDRN promotes tissue repair, improves microcirculation, and enhances regenerative signalling within the scalp.',
  },
  {
    id: 5,
    question: 'Are the exosomes human or animal derived?',
    answer:
      'The formulation uses synthetic exosome technology, ensuring consistency, safety, and controlled cellular signalling.',
  },
  {
    id: 6,
    question: 'What is the safety profile of Exosignal Hair?',
    answer:
      'When used by trained professionals as per protocol, Exosignal Hair demonstrates a favourable safety profile.',
  },
  {
    id: 7,
    question: 'Can it be used post–hair transplant?',
    answer:
      'Yes, it can be incorporated into post-transplant care to support scalp recovery and follicular health.',
  },
  {
    id: 8,
    question: 'How should maintenance therapy be planned?',
    answer:
      'Maintenance sessions are typically recommended every 2 months, depending on patient response and clinical goals.',
  },
  {
    id: 9,
    question: 'Is special patient preparation required before treatment?',
    answer:
      'No specific preparation is required beyond routine scalp assessment and medical history evaluation.',
  },
]

const patientFaqs: FAQ[] =  [
  {
    id: 1,
    question: 'What is Exosignal Hair used for?',
    answer:
      'Exosignal Hair is used to support scalp regeneration, reduce hair fall, and improve overall hair density by enhancing follicular activity and scalp health.',
  },
  {
    id: 2,
    question: 'Who is an ideal candidate for Exosignal Hair treatment?',
    answer:
      'Individuals experiencing early to moderate hair thinning, increased hair fall, or scalp imbalance may benefit from Exosignal Hair when assessed by a qualified professional.',
  },
  {
    id: 3,
    question: 'Is Exosignal Hair a surgical treatment?',
    answer:
      'No, Exosignal Hair is a non-surgical therapy performed in a clinical setting.',
  },
  {
    id: 4,
    question: 'How many sessions are required?',
    answer:
      'A minimum of 4–6 sessions is generally recommended, followed by maintenance sessions every 2 months or as advised by the physician',
  },
  {
    id: 5,
    question: 'Can Exosignal Hair be used for both men and women?',
    answer:
      'Yes, Exosignal Hair is suitable for both male and female patients.',
  },
  {
    id: 6,
    question: 'When will results be visible?',
    answer:
      'Initial reduction in hair fall may be noticed within a few sessions, while visible improvement in hair quality and density develops gradually over time.',
  },
  {
    id: 7,
    question: 'Are there any side effects?',
    answer:
      'There no side effects to this treatment procedure.',
  },
  {
    id: 8,
    question: 'Is there any downtime after the treatment?',
    answer:
      'Downtime is minimal, and most patients can resume routine activities shortly after the procedure.',
  },
  {
    id: 9,
    question: 'Can Exosignal Hair prevent future hair loss?',
    answer:
      'Exosignal Hair helps improve follicular health and scalp conditions but does not replace long-term medical management of progressive hair loss conditions.',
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

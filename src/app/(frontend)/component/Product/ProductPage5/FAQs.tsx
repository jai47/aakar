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
    question: 'What differentiates Exo V Slim from conventional lipolytic treatments?',
    answer:
      'It uses synthetic exosomal delivery to enhance targeted action and protect active ingredients.',
  },
  {
    id: 2,
    question: 'What is the role of Slim-Size Complex?',
    answer:
      'Slim-Size Complex focuses on reducing adipocyte volume for localised slimming.',
  },
  {
    id: 3,
    question: 'How does Lipo-Break Complex work?',
    answer:
      'It helps reduce the number of adipocytes through adipocytolytic and metabolic stimulation.',
  },
  {
    id: 4,
    question: 'Is the system safe for repeated use?',
    answer:
      'Yes, when used as per protocol, it demonstrates a favourable safety profile.',
  },
  {
    id: 5,
    question: 'Does Exo V Slim stimulate systemic fat metabolism?',
    answer:
      '/No, its action is localised to the treated areas.',
  },
  {
    id: 6,
    question: 'What is the purpose of the Ice-Draining Matrix?',
    answer:
      'It provides cryo-draining, toning, and immediate tightening effects post-treatment.',
  },
  {
    id: 7,
    question: '/Can it be used post-liposuction or other body procedures?',
    answer:
      'Yes, it may be incorporated into post-procedure contour optimisation plans.',
  },
  {
    id: 8,
    question: 'Is patient preparation required?',
    answer:
      'No special preparation is required beyond routine clinical assessment.',
  },
  {
    id: 9,
    question: 'Can Exo V Slim be used year-round?',
    answer:
      'Yes, seasonal use depends on patient lifestyle and professional discretion.',
  },
  {
    id: 10,
    question: 'QDoes Exo V Slim replace device-based body contouring?',
    answer:
      'It complements device-based treatments by enhancing local metabolic and contouring effects.',
  },
]

const patientFaqs: FAQ[] = [
  {
    id: 1,
    question: 'What is Exo V Slim System used for?',
    answer:
      'Exo V Slim System is used for non-surgical reduction of localised fat and body contour improvement.',
  },
  {
    id: 2,
    question: 'Is Exo V Slim a weight-loss treatment?',
    answer:
      'No, it is a body contouring treatment designed for targeted fat reduction, not overall weight loss.',
  },
  {
    id: 3,
    question: 'Which body areas can be treated?',
    answer: 'Common areas include abdomen, flanks, thighs, arms, and other localised fat zones.',
  },
  {
    id: 4,
    question: 'Is the treatment invasive?',
    answer:
      'No, Exo V Slim is a non-surgical, professional body treatment.',
  },
  {
    id: 5,
    question: 'Is the procedure painful?',
    answer: 'The procedure is generally well tolerated. Sensations may vary depending on the treated area.',
  },
  {
    id: 6,
    question: 'When will results be visible?',
    answer:
      'Some effects may be noticeable early, with progressive improvement over subsequent sessions.',
  },
  {
    id: 7,
    question: 'Is there any downtime?',
    answer: 'Downtime is minimal, allowing patients to resume daily activities shortly after treatment.',
  },
  {
    id: 8,
    question: 'How many sessions are required?',
    answer:
      'The number of sessions depends on the treatment area, fat volume, and clinical goals.',
  },
  {
    id: 9,
    question: 'Can Exo V Slim be combined with other body treatments?',
    answer:
      'Yes, it may be combined with other non-invasive body contouring modalities as advised.',
  },
  {
    id: 10,
    question: 'Are results permanent?',
    answer:
      'Results can be long-lasting when supported by a healthy lifestyle and maintenance sessions.',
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

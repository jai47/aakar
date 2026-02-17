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
    question: 'What makes V Carbon System different from conventional carbon peels?',
    answer:
      'It combines an occlusive carbon film with Gabellina™, enhancing permeability and targeted skin tightening.',
  },
  {
    id: 2,
    question: 'How does Gabellina™ contribute to the treatment outcome?',
    answer:
      'Gabellina™ provides a tightening effect and supports skin texture improvement through biomimetic action.',
  },
  {
    id: 3,
    question: 'Can the treatment intensity be customised?',
    answer:
      'Yes, the system is adjustable based on skin type, sensitivity, and clinical objectives.',
  },
  {
    id: 4,
    question: '. Is V Carbon System suitable for sensitive skin?',
    answer:
      'It may be used with caution on sensitive skin after proper assessment and protocol adjustment.',
  },
  {
    id: 5,
    question: 'Is the system safe for repeated use?',
    answer:
      'Yes, when used according to recommended protocols, it demonstrates a favourable safety profile.',
  },
  {
    id: 6,
    question: 'Can it be used alongside laser or device-based treatments?',
    answer:
      'Yes, it can be incorporated into combined treatment plans depending on clinical judgment.',
  },
  {
    id: 7,
    question: 'What post-procedure care is advised?',
    answer:
      'Basic skin protection and hydration are recommended following treatment.',
  },
  {
    id: 8,
    question: 'Is special patient preparation required?',
    answer:
      'No special preparation is required beyond routine skin evaluation.',
  },
  
]

const patientFaqs: FAQ[] = [
  {
    id: 1,
    question: 'What is V Carbon System used for?',
    answer:
      'V Carbon System is used to improve skin texture, clarity, and tone through detoxification and controlled exfoliation.',
  },
  {
    id: 2,
    question: 'Is the treatment invasive?',
    answer:
      'No, it is a non-invasive topical peeling system performed in a clinical or aesthetic setting.',
  },
  {
    id: 3,
    question: 'Is there any downtime after the procedure?',
    answer: 'Downtime is minimal, and patients can usually resume routine activities shortly after treatment.',
  },
  {
    id: 4,
    question: 'How many sessions are recommended?',
    answer:
      'The number of sessions depends on skin condition and treatment goals. Multiple sessions may enhance results.',
  },
  {
    id: 5,
    question: 'Is it suitable for all skin types?',
    answer: 'The system is adjustable and can be tailored to different skin types under professional supervision.',
  },
  {
    id: 6,
    question: 'When are results visible?',
    answer:
      'Skin brightness and smoothness are often noticeable immediately after the session.',
  },
  {
    id: 7,
    question: 'Does the treatment cause peeling?',
    answer: 'Mild exfoliation may occur, depending on skin sensitivity and treatment intensity.',
  },
  {
    id: 8,
    question: 'Can it be combined with other aesthetic treatments?',
    answer:
      'Yes, it may be combined with other non-invasive skin treatments as advised by a professional.',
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

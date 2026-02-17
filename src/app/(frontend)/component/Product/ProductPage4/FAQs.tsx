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
    question: 'What makes ZK Face a triphasic peel?',
    answer:
      'It consists of three distinct phases that are mixed before application, enabling sequential skin action.',
  },
  {
    id: 2,
    question: 'What role does hyaluronic acid play in the formulation?',
    answer:
      'Different molecular weights of hyaluronic acid support hydration, skin renewal, and comfort during peeling.',
  },
  {
    id: 3,
    question: 'How is treatment intensity controlled?',
    answer:
      'Intensity can be adjusted through application technique, contact time, and patient skin assessment.',
  },
  {
    id: 4,
    question: 'Is ZK Face suitable for sensitive skin?',
    answer:
      'It may be used cautiously on sensitive skin with appropriate protocol modification.',
  },
  {
    id: 5,
    question: 'Can it be used for pigmentation concerns?',
    answer:
      'Yes, it helps reduce the appearance of age spots and uneven skin tone.',
  },
  {
    id: 6,
    question: 'Is ZK Face safe for repeated sessions?',
    answer:
      'Yes, when used according to recommended protocols, it demonstrates a favourable safety profile.',
  },
  {
    id: 7,
    question: 'Does the gel format improve application control?',
    answer:
      'Yes, the gel consistency allows uniform application and better control during treatment.',
  },
  {
    id: 8,
    question: 'Can ZK Face be used year-round?',
    answer:
      'Seasonal use depends on patient skin condition, sun exposure, and professional judgment.',
  },
  {
    id: 9,
    question: 'Is post-treatment care required?',
    answer:
      'Basic skin protection, hydration, and sun avoidance are recommended post-procedure.',
  },
  {
    id: 10,
    question: 'Does ZK Face replace other peeling systems?',
    answer:
      'It complements existing peeling options by offering a modular, multi-phase alternative.',
  },
]

const patientFaqs: FAQ[] = [
  {
    id: 1,
    question: 'What is ZK Face used for?',
    answer:
      'ZK Face is used to improve skin texture, brightness, clarity, and overall skin quality through a triphasic peeling approach.',
  },
  {
    id: 2,
    question: 'How is ZK Face different from traditional chemical peels?',
    answer:
      'ZK Face uses a three-phase system that allows balanced, modular action instead of a single aggressive peeling phase.',
  },
  {
    id: 3,
    question: 'Is the treatment painful?',
    answer:
      'Most patients experience mild and temporary sensations, depending on skin sensitivity.',
  },
  {
    id: 4,
    question: 'Is there visible peeling after treatment?',
    answer:
      'Peeling is usually mild and controlled. The extent depends on individual skin response.',
  },
  {
    id: 5,
    question: 'How many sessions are recommended?',
    answer:
      'The number of sessions depends on skin condition and treatment goals, as determined by the professional.',
  },
  {
    id: 6,
    question: 'Is there downtime after the procedure?',
    answer:
      'Downtime is minimal, allowing patients to return to routine activities shortly after treatment.',
  },
  {
    id: 7,
    question: 'Can ZK Face be used on acne-prone skin?',
    answer:
      'Yes, it is designed to help cleanse and refine acne-prone skin when professionally applied.',
  },
  {
    id: 8,
    question: 'When will results be visible?',
    answer:
      'Skin smoothness and brightness may be noticeable after the first session, with continued improvement over time.',
  },
  {
    id: 9,
    question: 'Is ZK Face suitable for all skin types?',
    answer:
      'Suitability depends on individual assessment and protocol adjustment by the practitioner.',
  },
  {
    id: 10,
    question: 'Can it be combined with other treatments?',
    answer: 'Yes, ZK Face may be combined with other professional skin treatments as advised.',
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

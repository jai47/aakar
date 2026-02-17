'use client'

import Image from 'next/image'

const highlights = [
  {
    id: 1,
    icon: '/Product-icon1.png',
    text: 'India’s first advanced ultra-intensive synthetic exosome system powered by PDRN, Biomimetic peptides, and Apple Derived stem cells',
  },
  {
    id: 2,
    icon: '/Product-icon2.png',
    text: 'Designed to stimulate skin regeneration and visible rejuvenation from the first session.',
  },
  {
    id: 3,
    icon: '/Product-icon3.png',
    text: 'Standardised synthetic exosomes ensuring safety, consistency, and controlled action.',
  },
  {
    id: 4,
    icon: '/Product-icon4.png',
    text: 'Dual-step professional system combining bio-lifting serum and bio-structuring gel mask.',
  },
]

export default function ProductComponent() {
  return (
    <section className="container container-bottom w-full bg-[#F8F9FA]">
      <div>
        {/* Heading */}
        <h2 className="text-black text-[1.85rem] pb-4 sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] xl:leading-20 2xl:leading-25 font-bold sm:font-medium pb-26">
          Product Components
        </h2>

        {/* Highlights Wrapper */}
        <div className="relative">
          <div className="flex flex-col xl:flex-row xl:flex-wrap xl:-mx-5 xl:justify-between">            
             <div className="w-full md:w-1/2 xl:w-[65%] mb-10">
              <h3 className="text-[1.25rem] md:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Ingredients with Hydrating & Bio-Regenerating Action
              </h3>
              <ul className="list-disc list-inside">
                <li className="text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]">
                  Hyaluronic Acid
                </li>
                <li className="text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]">
                  Polynucleotides
                </li>
                <li className="text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]">
                  Glycerol
                </li>
                <li className="text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]">
                  Plant Oils
                </li>
              </ul>
            </div>

             <div className="w-full md:w-1/2 xl:w-[35%] mb-10">

              <h3 className="text-[1.25rem] md:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Ingredients with Lifting Effect
              </h3>
              <ul className="list-disc list-inside">
                <li className="text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]">
                  Biomimetic Peptide (Hexapeptide-8)
                </li>
                <li className="text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]">
                  Hybrid Net
                </li>
              </ul>
            </div>

             <div className="w-full md:w-1/2 lg:w-[48%] mb-10">

              <h3 className="text-[1.25rem] md:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Ingredients with Nourishing & Protective Action
              </h3>
              <ul className="list-disc list-inside">
                <li className="text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]">
                  Plant Extracts
                </li>
                <li className="text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]">
                  Antioxidants
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

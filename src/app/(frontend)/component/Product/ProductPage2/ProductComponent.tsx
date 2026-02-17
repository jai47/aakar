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
      <div className="">
        {/* Heading */}
        <h2 className="text-black text-[1.85rem] pb-4 sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] xl:leading-20 2xl:leading-25 font-bold sm:font-medium  pb-26">
          Product Components
        </h2>

        {/* Highlights Wrapper */}
        <div className="relative">
          {/* Dashed Connector Line (Desktop Only) */}
          <div className="flex flex-row justify-between">
            <div>
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                V-Tech Serum (Bio-Lifting)
              </h3>
              <div className="relative">
                <div className="flex flex-col">
                  <ul className="list-disc list-inside space-y-0 !list-disc">
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      High molecular weight polynucleotides 2% (20 mg/ml)
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Synthetic exosomal structure
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Oligopeptide-20
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Acetyl Decapeptide-3
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Apple-derived plant stem cells
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                V-Tech Gel Mask (Bio-Structuring & Moisturising)
              </h3>
              <div className="relative">
                <div className="flex flex-col">
                  <ul className="list-disc list-inside space-y-0 !list-disc">
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Low molecular weight polynucleotides 1%
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                     Acetyl Heptapeptide-9 (Gold Carrier)
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Copper Tripeptide-1
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Polysaccharides from purified snail slime
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Low molecular weight hyaluronic acid
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Aloe vera
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

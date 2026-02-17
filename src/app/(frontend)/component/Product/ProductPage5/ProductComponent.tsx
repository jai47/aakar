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
                Exo V Slim Solution
              </h3>
              <div className="relative">
                <div className="flex flex-col">
                  <ul className="list-disc list-inside space-y-0 !list-disc">
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Synthetic exosomal technology with biomimetic peptides
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Slim-Size Complex for reduction of adipocyte volume
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Lipo-Break Complex for reduction in adipocyte number
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Exo V Slim Gel
              </h3>
              <div className="relative">
                <div className="flex flex-col">
                  <ul className="list-disc list-inside space-y-0 !list-disc">
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Fast-Complex Gel with immediate lipolytic and toning effect
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Ice-Draining Matrix with cryo-draining action
                    </li>
                    <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
                      Produces immediate sensation of lightness and tightening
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

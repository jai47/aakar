"use client";

export default function Protocol() {
    return (
        <section className="w-full bg-white container container-bottom">
            <div className="w-full">
                {/* Heading */}
                <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] text-[#000000] leading-[2.5rem] sm:leading-[6.625rem] font-semibold sm:font-medium">
                    Treatment Protocol
                </h2>

                {/* Content */}
                <div className="mx-5 sm:mx-0 lg:mx-12 mt-16 flex flex-col sm:flex-row gap-[3.125rem] sm:gap-[3.125rem] md:gap-[3.75rem] lg:gap-[6.875rem] xl:gap-[8.75rem]">

                    {/* Item 1 */}
                    <div className="flex flex-col gap-2 sm:gap-4 ">
                        <div className="">
                            <p className="max-w-2xl text-[3rem] sm:text-[4rem] md:text-[4.5rem] lg:text-[5rem] xl:text-[6rem] 2xl:text-[8rem] font-extralight dark:text-black">
                                1.5–2
                                <span className="text-base sm:text-lg md:text-xl lg:text-2xl text-black mb-8 px-2.5">
                                    ml
                                </span>

                            </p>
                        </div>
                        <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-relaxed max-w-xs">
                            Exosignal hair is used for the frontal and vertex area.
                        </p>
                    </div>

                    {/* Item 2 */}
                    <div className="flex flex-col gap-2 sm:gap-4">
                        <div className="">
                            <p className="text-[3rem] sm:text-[4rem] md:text-[4.5rem] lg:text-[5rem] xl:text-[6rem] 2xl:text-[8rem] font-extralight dark:text-black">
                                01
                                <span className="text-base sm:text-lg md:text-xl lg:text-2xl text-black mb-8 px-2.5">
                                    session
                                </span>

                            </p>
                        </div>
                        <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-relaxed max-w-xs">
                            14 days for atleast 4 to 6 sessions.
                        </p>
                    </div>

                    {/* Item 3 */}
                    <div className="flex flex-col gap-2 sm:gap-4">
                        <div className="">
                            <p className="text-[3rem] sm:text-[4rem] md:text-[4.5rem] lg:text-[5rem] xl:text-[6rem] 2xl:text-[8rem] font-extralight dark:text-black">
                                02
                                <span className="text-base sm:text-lg md:text-xl lg:text-2xl text-black mb-8 px-2.5">
                                    months
                                </span>

                            </p>
                        </div>
                        <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-relaxed max-w-xs">
                            1 maintenance session every 2 months.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}



// 'use client'

// import Image from 'next/image'

// const highlights = [
//   {
//     id: 1,
//     icon: '/Product-icon1.png',
//     text: 'India’s first advanced ultra-intensive synthetic exosome system powered by PDRN, Biomimetic peptides, and Apple Derived stem cells',
//   },
//   {
//     id: 2,
//     icon: '/Product-icon2.png',
//     text: 'Designed to stimulate skin regeneration and visible rejuvenation from the first session.',
//   },
//   {
//     id: 3,
//     icon: '/Product-icon3.png',
//     text: 'Standardised synthetic exosomes ensuring safety, consistency, and controlled action.',
//   },
//   {
//     id: 4,
//     icon: '/Product-icon4.png',
//     text: 'Dual-step professional system combining bio-lifting serum and bio-structuring gel mask.',
//   },
// ]

// export default function ProductComponent() {
//   return (
//     <section className="container container-bottom w-full bg-[#F8F9FA]">
//       <div className="">
//         {/* Heading */}
//         <h2 className="text-black text-[1.85rem] pb-4 sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] xl:leading-20 2xl:leading-25 font-bold sm:font-medium  pb-26">
//           Product Components
//         </h2>

//         {/* Highlights Wrapper */}
//         <div className="relative">
//           {/* Dashed Connector Line (Desktop Only) */}
//           <div className="" />
    
//           <div className="relative">
//             <div className="flex flex-col">
//               <ul className="list-disc list-inside space-y-0 !list-disc">
//                 <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
//                   High molecular weight polynucleotides 2% (20 mg/ml)
//                 </li>
//                 <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
//                   Synthetic exosomal structure
//                 </li>
//                 <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
//                   Oligopeptide-20
//                 </li>
//                 <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
//                   Acetyl Decapeptide-3
//                 </li>
//                 <li className="capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]">
//                   Apple-derived plant stem cells
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

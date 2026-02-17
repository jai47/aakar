"use client";

import Image from "next/image";

const highlights = [
  {
    id: 1,
    icon: "/Product-icon1.png",
    text: "India’s first advanced ultra-intensive synthetic exosome system powered by PDRN, Biomimetic peptides, and Apple Derived stem cells",
  },
  {
    id: 2,
    icon: "/Product-icon2.png",
    text: "Designed to stimulate skin regeneration and visible rejuvenation from the first session.",
  },
  {
    id: 3,
    icon: "/Product-icon3.png",
    text: "Standardised synthetic exosomes ensuring safety, consistency, and controlled action.",
  },
  {
    id: 4,
    icon: "/Product-icon4.png",
    text: "Dual-step professional system combining bio-lifting serum and bio-structuring gel mask.",
  },
];

export default function KeyHighlights() {
  return (
    <section className="container container-bottom w-full bg-[#F8F9FA]">
      <div className="">

        {/* Heading */}
        <h2 className="text-black text-[1.85rem] pb-4 sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] xl:leading-20 2xl:leading-25 font-bold sm:font-medium  pb-26">
          Key Highlights
        </h2>

        {/* Highlights Wrapper */}
        <div className="relative">

          {/* Dashed Connector Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-10 left-0 w-full z-0" />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-21.5 text-center">
            {highlights.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center  max-w-sm mx-auto"
              >
                {/* Icon */}
                <div className="relative w-25 h-25 mb-14">
                  <Image
                    src={item.icon}
                    alt="highlight icon"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Text */}
                <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal lg:leading-[2rem] max-w-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

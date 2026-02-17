"use client";

import Image from "next/image";

const highlights = [
  {
    id: 1,
    icon: "/Product-icon1.png",
    text: "India’s First Synthetic Exosome Hair Therapy powered by PDRN, Biomimetic Peptides and apple derived stem cell technology",
  },
  {
    id: 2,
    icon: "/Product-icon2.png",
    text: "Clinically designed to reduce hair fall and strengthen weak hair follicles",
  },
  {
    id: 3,
    icon: "/Product-icon3.png",
    text: "Stimulates scalp regeneration and hair growth by improving the capillary environment",
  },
  {
    id: 4,
    icon: "/Product-icon4.png",
    text: "Normalizes scalp physiology by reducing inflammation, itching, and excess sebum secretion.",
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

'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar, Navigation } from "swiper/modules";
import type { NavigationOptions } from "swiper/types";
import { useRef } from "react";

import "../../../style.css";
import Image from "next/image";
import "swiper/css";
import "swiper/css/scrollbar";
import "swiper/css/navigation";

const systems = [
  {
    id: 1,
    title: "Occlusive Carbon Film",
    description:
      "Activated charcoal forms a uniform film that enhances ingredient penetration, detoxifies the skin, and supports cell turnover.",
    image: "/unseen1.png",
  },
  {
    id: 2,
    title: "Activated Charcoal Powder",
    description:
      "Helps absorb impurities, excess sebum, and environmental pollutants, improving skin clarity.",
    image: "/unseen2.png",
  },
  {
    id: 3,
    title: "Gabellina™",
    description:
      "An innovative molecular complex composed of Gamma Amino Butyric Acid (GABA) and a biomimetic polypeptide, designed to provide a tightening effect and improve skin texture.",
    image: "/unseen3.png",
  },
  {
    id: 4,
    title: "Enhanced Skin Permeability",
    description:
      "The carbon film increases permeability, allowing active molecules to penetrate more effectively.",
    image: "/unseen1.png",
  },
];

export default function HairWorks() {

  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section className="system-responsive w-full min-h-[75vh] pl-2 sm:pl-6 md:pl-12 xl:pl-24 xl:pl-16 4 2xl:pl-24 container-bottom pt-[5rem] xl:pt-[9.375rem] ">
      {/* Title */}

      <h2 className="w-full text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] text-[#000000] leading-[2.5rem] sm:leading-[6.625rem] font-semibold sm:font-medium pb-16 md:pb-18">
        How Exosignal Hair Works
      </h2>

      {/* Slider */}
      <Swiper
        modules={[Navigation, Scrollbar]}
        slidesPerView={1.2}
        spaceBetween={10}
        scrollbar={{
          draggable: true,
          el: ".systems-scrollbar",
        }}
        onBeforeInit={(swiper) => {
          if (typeof swiper.params.navigation !== "boolean") {
            const navigation = swiper.params.navigation as NavigationOptions;
            navigation.prevEl = prevRef.current;
            navigation.nextEl = nextRef.current;
          }
        }}
        onSwiper={(swiper) => {
          if (
            prevRef.current &&
            nextRef.current &&
            typeof swiper.params.navigation !== "boolean"
          ) {
            swiper.navigation.destroy();
            swiper.navigation.init();
            swiper.navigation.update();
          }
        }}

        breakpoints={{
          0: { slidesPerView: 1, spaceBetween: 61 },
          430: { slidesPerView: 1, spaceBetween: 61 },
          550: { slidesPerView: 1.2, spaceBetween: 61 },
          640: { slidesPerView: 1.5, spaceBetween: 61 },
          768: { slidesPerView: 1.2, spaceBetween: 61 },
          1024: { slidesPerView: 1, spaceBetween: 61 },
          1280: { slidesPerView: 1.2, spaceBetween: 61 },
          1536: { slidesPerView: 1.4, spaceBetween: 61 },
          1920: { slidesPerView: 1.8, spaceBetween: 61 },
          2270: { slidesPerView: 2, spaceBetween: 61 },
        }}

        className="systems-swiper !pb-12"
      >

        {systems.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="flex flex-col lg:flex-row gap-6 lg:gap-7.5 items-start pb-10 md:pb-16"
            >
              {/* Image */}
              <div className="relative w-full sm:w-100 h-50 sm:h-55 lg:h-60 rounded-xl overflow-hidden shrink-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 260px"
                />
              </div>

              {/* Content */}
              <div className="flex-1 pt-4 md:pt-5">
                <h3 className="text-[1.5rem] md:text-[2.5rem] font-medium leading-[1.1] text-black pb-4 md:pb-6">
                  {item.title}
                </h3>
                <p className="absolute bottom-28 text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem] max-w-xl">
                  {item.description}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
        {/* Mobile Navigation Buttons */}
        <div className="flex md:hidden justify-end items-center gap-2 mt-6 px-4">
          <button ref={prevRef} className="px-3 py-3 border rounded-full">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"

              className="w-5 h-5"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>

          </button>

          <button ref={nextRef} className="px-3 py-3 border rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"

              className="w-5 h-5"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>

          </button>
        </div>

        {/* Scrollbar (hidden on mobile) */}
        <div className="systems-scrollbar hidden md:block" />

      </Swiper>


    </section>
  );
}

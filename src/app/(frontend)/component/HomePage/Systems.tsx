'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar, Navigation } from "swiper/modules";
import type { NavigationOptions } from "swiper/types";
import { useRef } from "react";

import "../../style.css";
import "swiper/css";
import "swiper/css/scrollbar";
import "swiper/css/navigation";

const systems = [
  {
    title: "Exosignal Hair",
    image: "System-img1.png",
    hover: "System-hover-img1.png",
    link: "#",
  },
  {
    title: "V-Tech System",
    image: "System-img2.png",
    hover: "System-hover-img2.png",
    link: "#",
  },
  {
    title: "V Carbon System",
    image: "System-img3.png",
    hover: "System-hover-img3.png",
    link: "#",
  },
  {
    title: "ZK Face",
    image: "System-img4.png",
    hover: "System-hover-img4.png",
    link: "#",
  },
  {
    title: "V-Tech System",
    image: "System-img2.png",
    hover: "System-hover-img1.png",
    link: "#",
  },
  {
    title: "V Carbon System",
    image: "System-img3.png",
    hover: "System-hover-img2.png",
    link: "#",
  },
  {
    title: "ZK Face",
    image: "System-img4.png",
    hover: "System-hover-img4.png",
    link: "#",
  },
];

export default function Systems() {

  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section className="system-responsive w-full min-h-[100vh] pl-3 sm:pl-6 md:pl-12 xl:pl-24 xl:pl-16 2xl:pl-24 container-bottom pt-[5rem] xl:pt-[9.375rem] ">
      {/* Title */}

      <h2 className="w-full text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] text-[#000000] leading-[6.625rem] font-semibold sm:font-medium md:font-medium lg:font-medium xl:font-medium 2xl:font-medium  pb-1  0 md:pb-18">
        The Systems 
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
          0: { slidesPerView: 1 },
          370: { slidesPerView: 1.2, spaceBetween: 0 },
          430: { slidesPerView: 1.5, spaceBetween: 20 },
          550: { slidesPerView: 1.8, spaceBetween: 20 },
          640: { slidesPerView: 2, spaceBetween: 0 },
          768: { slidesPerView: 2, spaceBetween: 0 },
          1024: { slidesPerView: 3, spaceBetween: 50 },
          1280: { slidesPerView: 3, spaceBetween: 100 },
          1536: { slidesPerView: 3, spaceBetween: 50 },
          1920: { slidesPerView: 3.6, spaceBetween: 20 },
          2270: { slidesPerView: 5, spaceBetween: 0 },
        }}

        className="systems-swiper sm:!pb-16"
      >

        {systems.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col w-full ">
              {/* Image */}
              <div className="relative w-[18.125rem]  h-[20.875rem] sm:w-[17.375rem] sm:h-[19.875rem] md:w-[20rem] md:h-[22.875rem] lg:w-[19.25rem] lg:h-[22.875rem] xl:w-[418px] xl:h-[450px] 2xl:w-[478px]  2xl:h-[510px] aspect-[3/4] rounded-xl overflow-hidden bg-black group">
                {/* Default image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full transition-opacity duration-500 opacity-100 group-hover:opacity-0"
                />

                {/* Hover image */}
                <img
                  src={item.hover}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                />
              </div>


              {/* Text */}
              <div className=" text-[#000] pb-5 md:pb-20">
                <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] font-medium leading-[2.625rem] w-full py-5 md:pt-10 md:pb-[25px]">
                  {item.title}
                </h3>
                <a
                  href={item.link}
                  className="text-[1rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] underline uppercase font-normal decoration-gray-500 leading-[2.125rem] inline-flex items-center gap-1 hover:opacity-70 transition"
                >
                  View System
                  <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className="w-3 h-3 mx-2 lg:w-3 xl:w-3.5 lg:h-3 xl:h-3.5 2xl:w-4.5 2xl:h-4.5 md:h-3 md:w-3">
                    <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="black" />
                  </svg>
                </a>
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

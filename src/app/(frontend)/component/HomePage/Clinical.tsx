'use client'

import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Scrollbar, Navigation } from 'swiper/modules'
import type { NavigationOptions } from 'swiper/types'
import { useRef } from 'react'

import '../../style.css'
import 'swiper/css'
import 'swiper/css/scrollbar'
import 'swiper/css/navigation'

/* ===== PREVIOUS SCHEMA (UNCHANGED) ===== */
interface ClinicalCardProps {
  title: string
  description: string
  image: string
}

const ClinicalCard = ({ title, description, image }: ClinicalCardProps) => (
  <div className="overflow-hidden justify-center flex flex-col h-full bg-[#ffffff] border border-gray-100 rounded-t-xl rounded-r-xl group md:pt-[20px] lg:pt-[30px] xl:pt-[25px] 2xl:pt-[40px]">
    <div className="relative px-[1rem] md:px-[2rem] xl:px-[2rem] 2xl:px-[39px] flex flex-col h-[16.625rem] md:h-[17.625rem] xl:h-[18.625rem] lg:h-[17.625rem] justify-between">
      <h3 className="absolute text-[#000000] text-[1.25rem] md:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2.5rem] font-semibold pt-6 line-clamp-1 leading-[1.1]">
        {title}
      </h3>

      <p className="absolute top-20 text-[#000000] text-[1rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] max-w-md line-clamp-3 group-hover:line-clamp-none">
        {description}
      </p>

      {/* <Link
        href="#@!#"
        className="text-black absolute bottom-[50px] inline-flex items-center text-[1rem] md:text-[1.125rem] xl:text-[1.25rem] font-medium underline uppercase hover:text-gray-500 transition-colors"
      >
        Read the Article
      </Link> */
      <div className="group absolute bottom-[50px] gap-2 inline-flex items-center text-[1rem] md:text-[1.125rem] xl:text-[1.25rem] font-medium text-[#000000] transition-colors duration-300 underline decoration-1"
                  >
                    Read the Article
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className="w-3 h-3 lg:w-3 lg:h-3 ml-2 xl:w-3.5 xl:h-3.5 2xl:w-4.5 2xl:h-4.5">
                      <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="black" />
                    </svg>
                  </div>}
    </div>

    <div className="relative w-full">
      <img src={image} alt={title} className="w-full transition-all duration-500" />
    </div>
  </div>
)

/* ===== MAIN COMPONENT ===== */
export default function Clinic() {
  const articles: ClinicalCardProps[] = [
    {
      title: 'The Metabolic Shock',
      description:
        'Stubborn fat resists diet. Learn how the Lipo-Break Complex reduces adipocyte volume without invasive surgery.',
      image: 'Clinical-img1.png',
    },
    {
      title: 'Meet Gabellina™',
      description:
        'The molecule behind the lift. Understanding the immediate tightening effect of Gamma-Aminobutyric Acid.',
      image: 'Clinical-img2.png',
    },
    {
      title: 'The Clinic Experience',
      description:
        'What to expect during your bio-restructuring session. A guide to the Exovea patient journey.',
      image: 'Clinical-img3.png',
    },
    {
      title: 'Safety First',
      description:
        'Synthetic vs. Biological: Why laboratory precision and clinical variability matter for your results.',
      image: 'Clinical-img2.png',
    },
    {
      title: 'The Metabolic Shock',
      description:
        'Stubborn fat resists diet. Learn how the Lipo-Break Complex reduces adipocyte volume without invasive surgery.',
      image: 'Clinical-img1.png',
    },
    {
      title: 'Meet Gabellina™',
      description:
        'The molecule behind the lift. Understanding the immediate tightening effect of Gamma-Aminobutyric Acid.',
      image: 'Clinical-img2.png',
    },
    {
      title: 'The Clinic Experience',
      description:
        'What to expect during your bio-restructuring session. A guide to the Exovea patient journey.',
      image: 'Clinical-img3.png',
    },
    {
      title: 'Safety First',
      description:
        'Synthetic vs. Biological: Why laboratory precision and clinical variability matter for your results.',
      image: 'Clinical-img2.png',
    },
  ]

  const prevRef = useRef<HTMLButtonElement | null>(null)
  const nextRef = useRef<HTMLButtonElement | null>(null)

  return (
    <section className="pl-3 sm:pl-6 md:pl-12 xl:pl-16 2xl:pl-24 pt-[3rem] sm:pt-[5rem] xl:pt-[9.375rem] bg-[#F8F9FA]">
      <div className="max-w-full">
        <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] xl:text-[4.5rem] 2xl:text-[6rem] font-medium text-[#000000] pb-10">
          Clinical Intelligence
        </h2>

        <Swiper
          modules={[Navigation, Scrollbar]}
          slidesPerView={1.2}
          spaceBetween={10}
          scrollbar={{
            draggable: true,
            el: '.systems-scrollbar',
          }}
          /* ✅ FIXED TYPING HERE */
          onBeforeInit={(swiper) => {
            if (typeof swiper.params.navigation !== 'boolean') {
              const navigation = swiper.params.navigation as NavigationOptions
              navigation.prevEl = prevRef.current
              navigation.nextEl = nextRef.current
            }
          }}
          onSwiper={(swiper) => {
            if (
              prevRef.current &&
              nextRef.current &&
              typeof swiper.params.navigation !== 'boolean'
            ) {
              swiper.navigation.destroy()
              swiper.navigation.init()
              swiper.navigation.update()
            }
          }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2.1 },
            1024: { slidesPerView: 3.1 },
            1280: { slidesPerView: 3.5 },
            2200: { slidesPerView: 4.5 },
          }}
          className="systems-swiper !pb-16"
        >
          {articles.map((item, index) => (
            <SwiperSlide key={index}>
              <ClinicalCard {...item} />
              <div className="mt-10" />
            </SwiperSlide>
          ))}

          {/* Mobile Navigation */}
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

          <div className="systems-scrollbar md:block" />
        </Swiper>
      </div>
    </section>
  )
}

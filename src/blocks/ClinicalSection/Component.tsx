'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Scrollbar, Navigation } from 'swiper/modules'
import type { NavigationOptions } from 'swiper/types'
import { useRef } from 'react'
import Link from 'next/link'
import 'swiper/css'
import 'swiper/css/scrollbar'
import 'swiper/css/navigation'
import type { ClinicalSectionBlock as ClinicalSectionBlockProps } from '@/payload-types'

type Props = ClinicalSectionBlockProps & {
  className?: string
}

const DEFAULT_CLINICAL_IMAGE = '/science.png'

export const ClinicalSectionBlock: React.FC<Props> = ({ heading, articles = [] }) => {
  const prevRef = useRef<HTMLButtonElement | null>(null)
  const nextRef = useRef<HTMLButtonElement | null>(null)

  return (
    <section className="pl-2 sm:pl-6 md:pl-12 xl:pl-16 2xl:pl-24 pt-[5rem] xl:pt-[9.375rem] bg-[#F8F9FA]">
      <div className="max-w-full">
        <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] xl:text-[4.5rem] 2xl:text-[6rem] font-medium text-[#000000] pb-10">
          {heading}
        </h2>

        <Swiper
          modules={[Navigation, Scrollbar]}
          slidesPerView={1.2}
          spaceBetween={10}
          scrollbar={{
            draggable: true,
            el: '.systems-scrollbar',
          }}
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
          {articles?.map((item, index) => {
            const imageUrl =
              typeof item.image === 'object' && item.image?.url
                ? item.image.url
                : DEFAULT_CLINICAL_IMAGE

            return (
              <SwiperSlide key={index}>
                <div className="overflow-hidden justify-center flex flex-col h-full bg-[#ffffff] border border-gray-100 rounded-t-xl rounded-r-xl group md:pt-[20px] lg:pt-[30px] xl:pt-[25px] 2xl:pt-[40px]">
                  <div className="relative px-[1rem] md:px-[2rem] xl:px-[2rem] 2xl:px-[39px] flex flex-col h-[16.625rem] md:h-[17.625rem] xl:h-[18.625rem] lg:h-[17.625rem] justify-between">
                    <h3 className="absolute text-[#000000] text-[1.25rem] md:text-[1rem] xl:text-[1.8rem] 2xl:text-[2.3rem] font-bold pt-6">
                      {item.title}
                    </h3>

                    <p className="absolute top-20 text-[#000000] text-[1rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] max-w-md line-clamp-3 group-hover:line-clamp-none">
                      {item.description}
                    </p>

                    <Link
                      href="#"
                      className="absolute bottom-[50px] inline-flex items-center text-[1rem] md:text-[1.125rem] xl:text-[1.25rem] font-medium underline uppercase hover:text-gray-500 transition-colors"
                    >
                      Read the Article
                    </Link>
                  </div>

                  <div className="relative w-full">
                    {imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imageUrl}
                        alt={item.title}
                        className="w-full transition-all duration-500 object-cover"
                      />
                    )}
                  </div>
                </div>
              </SwiperSlide>
            )
          })}

          <div className="flex md:hidden justify-end items-center gap-2 mt-6 px-4">
            <button ref={prevRef} className="px-3 py-3 border rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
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

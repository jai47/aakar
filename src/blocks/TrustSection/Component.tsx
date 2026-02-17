'use client'

import Image from 'next/image'
import type { TrustSectionBlock as TrustSectionBlockProps } from '@/payload-types'

interface Props extends TrustSectionBlockProps {
  className?: string
}

export const TrustSectionBlock: React.FC<Props> = ({ heading, description, ctaText, image }) => {
  return (
    <section className="relative w-full flex flex-col lg:flex-row items-stretch bg-[#F8F8F8] overflow-hidden container pt-[5rem] xl:pt-[9.375rem]">
      <div className="z-10 w-full md:w-[100%] lg:w-[58%] xl:w-[55%] 2xl:w-[48%] flex flex-col items-start gap-[2rem] pb-[5vh] sm:pb-[10vh] md:pb-[2vh] pt-[80px] md:pt-20 lg:pt-22 xl:pt-35 2xl:pt-12">
        <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] font-medium leading-[1.1] text-black tracking-tight">
          {heading}
        </h2>

        <p className="max-w-[40.625rem] md:max-w-[40.5rem] lg:max-w-[37.5rem] xl:max-w-[53.125rem] 2xl:max-w-[62.5rem] text-[1rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] text-black leading-snug">
          {description}
        </p>

        <button className="px-4 py-2 flex group bg-black text-white xl:flex px-4 py-2 rounded-lg transition-all items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] hover:bg-white hover:text-black border border-black">
          {ctaText}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 17 17"
            fill="none"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>

      <div className="relative w-full md:w-[90%] lg:w-[45%] flex items-end md:items-center">
        <div className="relative w-full h-[40vh] md:h-[55vh] lg:h-[45vh] xl:h-[60vh] 2xl:h-[60vh]">
          {image && typeof image === 'object' && image.url ? (
            <Image
              src={image.url}
              alt="Doctors"
              fill
              className="object-contain object-bottom"
              priority
              sizes="(max-width: 48rem) 100vw, 45vw"
            />
          ) : (
            <Image
              src="/doctors.png"
              alt="Doctors"
              fill
              className="object-contain object-bottom"
              priority
              sizes="(max-width: 48rem) 100vw, 45vw"
            />
          )}
        </div>
      </div>
    </section>
  )
}

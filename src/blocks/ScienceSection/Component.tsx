'use client'

import type { ScienceSectionBlock as ScienceSectionBlockProps } from '@/payload-types'

type Props = ScienceSectionBlockProps & {
  className?: string
}

export const ScienceSectionBlock: React.FC<Props> = ({
  heading,
  tagline,
  description,
  ctaText,
  image,
}) => {
  const imageUrl =
    typeof image === 'object' && image?.url && image.url.length > 0 ? image.url : '/science.png'

  return (
    <section className="relative min-w-screen min-h-[90vh] bg-[#F8F9FA] overflow-hidden container-bottom container p-48">
      <div className="max-w-full">
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 sm:gap-8 md:gap-10 lg:gap-8 xl:gap-12 2xl:gap-16 pt-0">
          {/* Left Content */}
          <div className="w-full lg:w-[48%] xl:w-[48%] flex flex-col lg:pr-6 xl:pr-8 2xl:pr-12">
            <div className="space-y-6 sm:space-y-5 md:space-y-8 lg:space-y-8 xl:space-y-6 2xl:space-y-8 sm:pt-0">
              <h2 className="text-black text-[1.85rem] pb-4 sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] xl:leading-20 2xl:leading-25 font-medium">
                {heading}
              </h2>

              <p className="text-black text-[1.125rem] md:text-[1.25rem] lg:text-[1.25rem] xl:text-[1.375rem] 2xl:text-[1.5rem] font-semibold leading-[1.4] pb-2">
                {tagline}
              </p>

              <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem]">
                {description}
              </p>
            </div>

            <a
              href="#"
              className="group inline-flex items-center gap-4.5 text-[1rem] md:text-[1.125rem] lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-medium text-black underline decoration-gray-600 pb-1 mt-6 sm:mt-7 md:mt-8 lg:mt-8 xl:mt-10 2xl:mt-12 self-start"
            >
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
                  fill="black"
                />
              </svg>
            </a>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-[48%] xl:w-[50%] xl:m-0 xl:my-4 2xl:m-0">
            <div className="relative w-full h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt="Science" className="w-full h-full rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

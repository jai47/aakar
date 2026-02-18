'use client'

import Link from 'next/link'
import type { UnseenSectionBlock as UnseenSectionBlockProps } from '@/payload-types'

type Props = UnseenSectionBlockProps & {
  className?: string
}

const DEFAULT_IMAGE = '/science.png'

export const UnseenSectionBlock: React.FC<Props> = ({ heading, solutions = [] }) => {
  return (
    <section className="bg-[#202020] text-white container container-bottom">
      <div className="max-w-full">
        <div className="max-w-full pb-5 md:pb-[80px]">
          <h1 className="text-white text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] leading-[6.6rem] font-medium">
            {heading}
          </h1>
        </div>

        <div>
          {solutions?.map((item, index) => {
            const imageUrl =
              typeof item.image === 'object' && item.image?.url ? item.image.url : DEFAULT_IMAGE

            return (
              <div
                key={index}
                className={`flex flex-col md:flex-col lg:flex-row items-stretch ${index === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Image Side */}
                <div className="w-full flex items-center justify-center">
                  <div className="relative w-full h-full overflow-hidden">
                    {imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover opacity-100"
                      />
                    )}
                  </div>
                </div>

                {/* Text Side */}
                <div className="w-full flex flex-col justify-center">
                  <div
                    className={`max-w-[55rem] pt-10 ${
                      index === 1
                        ? 'xl:pb-0 2xl:pb-[140px] mx-0 max-w-full 2xl:max-w-[55rem]'
                        : 'px-0 lg:pl-10 xl:pb-0 2xl:pb-[140px] mx-auto md:mx-0'
                    }`}
                  >
                    <h3 className="text-[1.25rem] sm:text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2.5rem] font-semibold leading-tight mb-2 md:mb-4 lg:mb-7 w-auto">
                      {item.title}
                    </h3>

                    <p className="text-white text-[1rem] md:text-[1.125rem] lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] leading-normal xl:leading-9 font-normal lg:mb-7 max-w-[35rem]">
                      {item.description}
                    </p>

                    <div className="cursor-pointer group inline-block pt-5 pb-10 2xl:pb-0 lg:pt-5 xl:pt-10">
                      <Link href="#">
                        <button className="btn-static btn-static:hover flex bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-medium items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1.125rem] lg:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] px-4 py-2">
                          {item.ctaText || 'READ THE SCIENCE'}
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
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

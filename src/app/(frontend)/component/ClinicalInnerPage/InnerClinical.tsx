import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
const InnerClinical = () => {
  return (
    <div>
      <div className="container flex items-center text-sm text-[#6E6E6E] pb-20 pt-30">
        <Link href="/">
          {' '}
          <span className="">
            <Image src="/HomeIcon.png" alt="Home Icon" width={26} height={26} />
          </span>
        </Link>
        <span className="px-1">
          <svg
            className="w-5 h-5 text-[#6E6E6E]"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1"
              d="m9 5 7 7-7 7"
            />
          </svg>
        </span>
        <span className="text-[1rem] md:text-[1.5rem] text-[#000000]">Clinical Intelligence</span>
      </div>
      <section className="w-full bg-white pb-[5rem] xl:pb-[9.375rem] px-[0.5rem] sm:px-[1.5rem] md:px-[6.25rem] lg:px-[12.5rem] xl:px-[17.5rem] 2xl:px-[24.312rem]">
        <div className="">
          {/* Header */}
          <div className="pb-10">
            <h3 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] xl:text-[4.5rem] 2xl:text-[4.9rem] leading-[1.1] font-bold sm:font-medium text-[#000000] max-w-full">
              The Clinic Experience
            </h3>
            <p className="pt-5 text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] text-black">
              Jan 18, 2026
            </p>
          </div>

          {/* Image */}
          <div className="relative w-full overflow-hidden rounded-md pb-12">
            <div className="relative max-w-full h-[25vh] md:h-[40vh] lg:h-[40vh] xl:h-[50vh] 2xl:h-[50vh] ">
              <Image
                src="/Clinical-img3.png"
                alt="Clinic experience"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="max-w-full space-y-6 text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.25rem] text-black leading-snug">
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
              has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown
              printer took a galley of type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into electronic typesetting,
              remaining essentially unchanged. It was popularised in the 1960s with the release of
              Letraset sheets containing Lorem Ipsum.
            </p>

            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
              has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown
              printer took a galley of type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into electronic typesetting,
              remaining essentially unchanged. It was popularised in the 1960s with the release of
              Letraset sheets containing Lorem Ipsum.
            </p>

            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
              has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown
              printer took a galley of type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into electronic typesetting,
              remaining essentially unchanged. It was popularised in the 1960s with the release of
              Letraset sheets containing Lorem Ipsum.
            </p>

            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
              has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown
              printer took a galley of type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into electronic typesetting,
              remaining essentially unchanged. It was popularised in the 1960s with the release of
              Letraset sheets containing Lorem Ipsum.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default InnerClinical

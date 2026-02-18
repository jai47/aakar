import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
const Term = () => {
  return (
    <div>
      <div className="container flex items-center text-sm bg-white pb-20 pt-30">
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
        <span className="text-[1rem] md:text-[1.5rem] text-[#000000]">Terms and Conditions</span>
      </div>
      <section className="w-full pb-[5rem] xl:pb-[9.375rem] container">
        <div className="">
          {/* Header */}
          <div className="pb-10">
            <h3 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] xl:text-[4.5rem] 2xl:text-[4.9rem] leading-[1.1] font-bold sm:font-medium text-[#000000] max-w-full">
              Terms and Conditions
            </h3>
            <p className="pt-5 text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] text-black">
              Read our terms and conditions carefully before using our services.
            </p>
          </div>

          {/* Image */}
          <div className="bg-[#F8F9FA] rounded-2xl shadow-lg p-6 sm:p-8 lg:p-12 space-y-8 text-black">
            {/* Intro Paragraph */}
              <h2 className="text-xl sm:text-2xl font-semibold ">Agreement To Our Legal Terms</h2>
            <p className="leading-relaxed text-sm sm:text-base ">
              Our mission is to connect telecom industries with the digital platform that can help
              them to become more productive and successful. At the core of this mission, our
              commitment is to be transparent about the information we gather about you, how it is
              used and with whom it is shared.
            </p>

            <p className="leading-relaxed text-sm sm:text-base ">
              This Privacy Policy applies when you use our product. We provide our user&apos;s selections
              about the data we gather, use and share as described in this Privacy Policy.
            </p>

            {/* Section 1 */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-semibold ">1. Introduction</h2>

              <p className="leading-relaxed text-sm sm:text-base ">
                We are an online platform for a small and big telco. People use our product to find
                valuable insights about the customers and reduce L1/L2 support. Our Privacy Policy
                applies to any user or visitor to our product.
              </p>

              <p className="leading-relaxed text-sm sm:text-base ">
                This Privacy Policy, including our Cookie Policy, applies to your use of our
                product.
              </p>
            </div>

            {/* Sub Section */}
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-medium ">
                1.1 Data Controllers and Contracting Parties
              </h3>

              <p className="leading-relaxed text-sm sm:text-base ">
                As a Visitor of our products, the usage, collection, and sharing of your data is
                subject to this Privacy Policy and related documents mentioned in this Privacy
                Policy, as well as updates.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-medium ">
                1.2 Data Controllers and Contracting Parties
              </h3>

              <p className="leading-relaxed text-sm sm:text-base ">
                As a Visitor of our products, the usage, collection, and sharing of your data is
                subject to this Privacy Policy and related documents mentioned in this Privacy
                Policy, as well as updates.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-medium ">
                1.3 Data Controllers and Contracting Parties
              </h3>

              <p className="leading-relaxed text-sm sm:text-base ">
                As a Visitor of our products, the usage, collection, and sharing of your data is
                subject to this Privacy Policy and related documents mentioned in this Privacy
                Policy, as well as updates.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-medium ">
                1.4 Data Controllers and Contracting Parties
              </h3>

              <p className="leading-relaxed text-sm sm:text-base ">
                As a Visitor of our products, the usage, collection, and sharing of your data is
                subject to this Privacy Policy and related documents mentioned in this Privacy
                Policy, as well as updates.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-medium ">
                1.5 Data Controllers and Contracting Parties
              </h3>

              <p className="leading-relaxed text-sm sm:text-base ">
                As a Visitor of our products, the usage, collection, and sharing of your data is
                subject to this Privacy Policy and related documents mentioned in this Privacy
                Policy, as well as updates.
              </p>
            </div>
          </div>
        </div>
      </section>    
    </div>
  )
}

export default Term

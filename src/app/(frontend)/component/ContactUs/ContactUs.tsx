import React from "react";
import Link from "next/link";
import Image from "next/image";
const ContactUs = () => {
    return (
        <div className="w-full container">
            <div className=" flex items-center text-sm text-[#6E6E6E] pt-30">
                <Link href="/"> <span className=""><Image src="/HomeIcon.png" alt="Home Icon" width={26} height={26} /></span></Link>
                <span className="px-1"><svg className="w-5 h-5 text-[#6E6E6E]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                    viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="m9 5 7 7-7 7" />
                </svg>
                </span>
                <span className="text-[1rem] md:text-[1.5rem] text-[#000000]">Contact Us</span>
            </div>
            <section className="w-full bg-white">

                {/* Header */}
                <div className="pt-[5rem] lg:pt-0 relative w-full xl:pr-20 flex flex-col lg:flex-row  justify-between lg:items-center">
                    <h1 className="pb-[4rem] text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] font-bold sm:font-medium leading-[1.1] text-black tracking-tight">
                        Contact Us
                    </h1>

                    {/* Placeholder image / banner */}
                    <div className="w-full lg:w-[583px] h-48 sm:h-[358px] bg-gray-100 rounded-lg overflow-hidden" >
                        <img src="/Clinical-img2.png" alt="Contact Us" className="object-cover h-full w-full" />
                    </div>
                </div>

                {/* Main Content */}

            </section>
        </div>
    );
};

export default ContactUs;


//  <section className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 -mt-10 pb-20">
        // <div className="bg-[#0f1115] border border-gray-800 rounded-2xl shadow-lg p-6 sm:p-8 lg:p-12 space-y-8">
        //   {/* Intro Paragraph */}
        //   <p className="leading-relaxed text-sm sm:text-base text-gray-400">
        //     Our mission is to connect telecom industries with the digital platform that can help
        //     them to become more productive and successful. At the core of this mission, our
        //     commitment is to be transparent about the information we gather about you, how it is
        //     used and with whom it is shared.
        //   </p>

        //   <p className="leading-relaxed text-sm sm:text-base text-gray-400">
        //     This Privacy Policy applies when you use our product. We provide our user&apos;s
        //     selections about the data we gather, use and share as described in this Privacy Policy.
        //   </p>

        //   {/* Section 1 */}
        //   <div className="space-y-4">
        //     <h2 className="text-xl sm:text-2xl font-semibold text-white">1. Introduction</h2>

        //     <p className="leading-relaxed text-sm sm:text-base text-gray-400">
        //       We are an online platform for a small and big telco. People use our product to find
        //       valuable insights about the customers and reduce L1/L2 support. Our Privacy Policy
        //       applies to any user or visitor to our product.
        //     </p>

        //     <p className="leading-relaxed text-sm sm:text-base text-gray-400">
        //       This Privacy Policy, including our Cookie Policy, applies to your use of our product.
        //     </p>
        //   </div>

        //   {/* Sub Section */}
        //   <div className="space-y-3">
        //     <h3 className="text-lg sm:text-xl font-medium text-white">
        //       1.1 Data Controllers and Contracting Parties
        //     </h3>

        //     <p className="leading-relaxed text-sm sm:text-base text-gray-400">
        //       As a Visitor of our products, the usage, collection, and sharing of your data is
        //       subject to this Privacy Policy and related documents mentioned in this Privacy Policy,
        //       as well as updates.
        //     </p>
        //   </div>
        // </div>
//       </section>
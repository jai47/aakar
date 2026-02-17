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

import React from 'react'

import Link from "next/link";
import Image from "next/image";
const ContactForm = () => {
    return (
        <div className="max-w-full">
            <div className="bg-[#F8F9FA] flex flex-col xl:flex-row gap-10 w-full container container-bottom max-w-full">
                {/* Contact Form */}
                <div className="w-full">
                    <h2 className="text-[2rem] sm:text-[2.8rem] xl:text-[3.5rem] font-medium text-black leading-[1.1]  tracking-tight pb-6">
                        We are Here To Help
                    </h2>
                    <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem] pb-8">
                        Enter your details and we’ll be in touch shortly.
                    </p>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7.5">
                            <input
                                type="text"
                                placeholder="First Name*"
                                className="w-full border bg-white text-[#D9D9D9] border-[#D9D9D9] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                            />
                            <input
                                type="text"
                                placeholder="Last Name*"
                                className="w-full border bg-white text-[#D9D9D9] border-[#D9D9D9] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>

                        <input
                            type="email"
                            placeholder="Email*"
                            className="w-full border bg-white text-[#D9D9D9] border-[#D9D9D9] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                            className="w-full border bg-white text-[#D9D9D9] border-[#D9D9D9] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                        />

                        <textarea
                            placeholder="Message"
                            rows={4}
                            className="w-full border bg-white text-[#D9D9D9] border-[#D9D9D9] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                        />
                        <div className="pt-5">
                            <button className="transition-all duration-500 w-fit uppercase px-4 py-2 flex group bg-black text-white xl:flex rounded-lg transition-all items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] hover:bg-white hover:text-black border border-black">
                                Submit
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                </svg>
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right Cards */}
                <div className="space-y-7.5 w-full">
                    {/* Find Provider */}
                    <div className="flex flex-col sm:flex-row">
                        <div className="bg-white rounded-l-lg py-[54px] flex flex-col h-auto w-full sm:w-[50%] px-[1rem] md:px-[2.815rem] xl:px-[2rem] 2xl:px-[2.815rem]">
                            <div className="">
                                <h3 className="text-[2rem] xl:text-[1.625rem] 2xl:text-[2rem] font-semibold leading-[1.1] text-black pb-10 lg:pb-15 xl:pb-8 sm:max-w-[15rem] md:max-w-[14.5rem] lg:max-w-[14.5rem] xl:max-w-[15rem] 2xl:max-w-[15rem]">
                                    Find A Provider Near You
                                </h3>
                            </div>

                            <button className="transition-all duration-500 w-fit uppercase px-4 py-2 flex group bg-black text-white xl:flex rounded-lg transition-all items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] hover:bg-white hover:text-black border border-black">
                                Find a Provider
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                </svg>
                            </button>
                        </div>
                        <div className="bg-[#F0F0F0] rounded-r-lg flex flex-col h-auto w-full sm:w-[50%]">
                            <img src="/Clinical-img1.png" alt="Contact Us" className="h-full object-cover" />
                        </div>
                    </div>
                    {/* Placeholder Card */}
                    <div className="flex flex-col sm:flex-row">
                        <div className="bg-white rounded-l-lg py-[54px] flex flex-col h-auto w-full sm:w-[50%] px-[1rem] md:px-[2.815rem] xl:px-[2rem] 2xl:px-[2.815rem] h-[50%]">
                            <div>
                                <h3 className="text-[2rem] xl:text-[1.625rem] 2xl:text-[2rem] font-semibold leading-[1.1] text-black pb-10 lg:pb-15 xl:pb-8 sm:max-w-[15rem] md:max-w-[14.5rem] lg:max-w-[14.5rem] xl:max-w-[15rem] 2xl:max-w-[15rem">
                                    Lorem, ipsum dolor.
                                </h3>
                            </div>

                            <button className="transition-all duration-500 w-fit uppercase px-4 py-2 flex group bg-black text-white xl:flex rounded-lg transition-all items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] hover:bg-white hover:text-black border border-black">
                                Contact Us
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                </svg>
                            </button>
                        </div>
                        <div className="bg-[#F0F0F0] rounded-r-lg flex flex-col h-auto w-full sm:w-[50%] ">
                            <img src="/Clinical-img1.png" alt="Contact Us" className="h-full object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactForm

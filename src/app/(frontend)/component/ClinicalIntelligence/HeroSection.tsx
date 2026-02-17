'use client';
import Image from "next/image";
import Link from 'next/link';
import "../../globals.css";
import "../../style.css";

const HeroSection = () => {
    return (
        <div>
            {/* // Hero Section */}
            <section className="container pb-[5rem] xl:pb-[9.375rem] bg-[#ffffff]">
                <div className="flex items-center text-sm text-gray-500 pb-20 pt-30">
                    <Link href="/">
                    <span className=""><Image src="/HomeIcon.png" alt="Home Icon" width={26} height={26} /></span>
                    </Link>
                    <span className="px-1"><svg className="w-5 h-5 text-[#6E6E6E]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                        viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="m9 5 7 7-7 7" />
                    </svg>
                    </span>
                    <span className="text-[1rem] md:text-[1.5rem] text-[#000000]">Clinical Intelligence</span>
                </div>
                <div className="max-w-full">
                    <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] xl:text-[4.5rem] 2xl:text-[6rem] font-bold sm:font-medium text-[#000000] pb-10">
                        Clinical Intelligence
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="overflow-hidden justify-center flex flex-col h-full bg-[#ffffff] border border-[#E8E8E8]  rounded-xl group md:pt-[20px] lg:pt-[30px] xl:pt-[25px] 2xl:pt-[40px]">
                            <div className="flex flex-col relative px-[1rem]  sm:px-[2rem] md:px-[2rem] xl:px-[2rem] 2xl:px-[39px]  h-[16.625rem] md:h-[17.625rem] xl:h-[18.625rem] lg:h-[17.625rem] justify-between">
                                <h3 className="absolute text-[#000000] text-[1.5rem] sm:text-[2rem] pt-[1.5rem] sm:pt-[2rem] md:pt-0 md:text-[1.5rem] xl:text-[2rem] 2xl:text-[2.3rem] font-semibold leading-[2.5rem]">
                                    The Metabolic Shock
                                </h3>

                                <p className="absolute top-20 text-[#000000] text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] max-w-lg line-clamp-3 group-hover:line-clamp-none sm:pt-[1.2rem] md:pt-0">
                                    Stubborn fat resists diet. Learn how the Lipo-Break Complex reduces adipocyte volume without invasive surgery.
                                </p>

                                <Link
                                    href="#@!#"
                                    className="dark:text-black gap-4.5 absolute bottom-[50px] inline-flex items-center text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] font-medium underline uppercase hover:text-gray-500 transition-colors"
                                >
                                    Read the Article
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                    </svg>
                                </Link>
                            </div>

                            <div className="relative w-full">
                                <img
                                    src="/Clinical-img1.png"
                                    alt="dj"
                                    className="w-full transition-all duration-500"
                                />
                            </div>

                        </div>
                        <div className="overflow-hidden justify-center flex flex-col h-full bg-[#fff] border border-[#E8E8E8] rounded-xl group md:pt-[20px] lg:pt-[30px] xl:pt-[25px] 2xl:pt-[40px]">
                            <div className="flex flex-col relative px-[1rem]  sm:px-[2rem] md:px-[2rem] xl:px-[2rem] 2xl:px-[39px]  h-[16.625rem] md:h-[17.625rem] xl:h-[18.625rem] lg:h-[17.625rem] justify-between">
                                <h3 className="absolute text-[#000000] text-[1.5rem] sm:text-[2rem] pt-[1.5rem] sm:pt-[2rem] md:pt-0 md:text-[1.5rem] xl:text-[2rem] 2xl:text-[2.3rem] font-semibold leading-[2.5rem]">
                                    Meet Gabellina™
                                </h3>

                                <p className="absolute top-20 text-[#000000] text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] max-w-lg line-clamp-3 group-hover:line-clamp-none sm:pt-[1.2rem] md:pt-0">
                                    The molecule behind the lift. Understanding the immediate tightening effect of Gamma-Aminobutyric Acid.
                                </p>

                                <Link
                                    href="#@!#"
                                    className="dark:text-black gap-4.5 absolute bottom-[50px] inline-flex items-center text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] font-medium underline uppercase hover:text-gray-500 transition-colors"
                                >
                                    Read the Article
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                    </svg>
                                </Link>
                            </div>

                            <div className="relative w-full">
                                <img
                                    src="/Clinical-img2.png"
                                    alt="dj"
                                    className="w-full transition-all duration-500"
                                />
                            </div>

                        </div>
                        <div className="overflow-hidden justify-center flex flex-col h-full bg-[#ffffff] border border-[#E8E8E8] rounded-xl group md:pt-[20px] lg:pt-[30px] xl:pt-[25px] 2xl:pt-[40px]">
                            <div className="flex flex-col relative px-[1rem]  sm:px-[2rem] md:px-[2rem] xl:px-[2rem] 2xl:px-[39px]  h-[16.625rem] md:h-[17.625rem] xl:h-[18.625rem] lg:h-[17.625rem] justify-between">
                                <h3 className="absolute text-[#000000] text-[1.5rem] sm:text-[2rem] pt-[1.5rem] sm:pt-[2rem] md:pt-0 md:text-[1.5rem] xl:text-[2rem] 2xl:text-[2.3rem] font-semibold leading-[2.5rem]">
                                    The Clinic Experience
                                </h3>

                                <p className="absolute top-20 text-[#000000] text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] max-w-lg line-clamp-3 group-hover:line-clamp-none sm:pt-[1.2rem] md:pt-0">
                                    What to expect during your bio-restructuring session. A guide to the Exovea patient journey.
                                </p>

                                <Link
                                    href="#@!#"
                                    className="dark:text-black gap-4.5 absolute bottom-[50px] inline-flex items-center text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] font-medium underline uppercase hover:text-gray-500 transition-colors"
                                >
                                    Read the Article
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                    </svg>
                                </Link>
                            </div>

                            <div className="relative w-full">
                                <img
                                    src="/Clinical-img3.png"
                                    alt="dj"
                                    className="w-full transition-all duration-500"
                                />
                            </div>

                        </div>

                        {/* Second Row of Cards */}

                        <div className="overflow-hidden justify-center flex flex-col h-full bg-[#ffffff] border border-[#E8E8E8] rounded-xl group md:pt-[20px] lg:pt-[30px] xl:pt-[25px] 2xl:pt-[40px]">
                            <div className="flex flex-col relative px-[1rem]  sm:px-[2rem] md:px-[2rem] xl:px-[2rem] 2xl:px-[39px]  h-[16.625rem] md:h-[17.625rem] xl:h-[18.625rem] lg:h-[17.625rem] justify-between">
                                <h3 className="absolute text-[#000000] text-[1.5rem] sm:text-[2rem] pt-[1.5rem] sm:pt-[2rem] md:pt-0 md:text-[1.5rem] xl:text-[2rem] 2xl:text-[2.3rem] font-semibold leading-[2.5rem]">
                                    The Metabolic Shock
                                </h3>

                                <p className="absolute top-20 text-[#000000] text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] max-w-lg line-clamp-3 group-hover:line-clamp-none sm:pt-[1.2rem] md:pt-0">
                                    Stubborn fat resists diet. Learn how the Lipo-Break Complex reduces adipocyte volume without invasive surgery.
                                </p>

                                <Link
                                    href="#@!#"
                                    className="dark:text-black gap-4.5 absolute bottom-[50px] inline-flex items-center text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] font-medium underline uppercase hover:text-gray-500 transition-colors"
                                >
                                    Read the Article
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                    </svg>
                                </Link>
                            </div>

                            <div className="relative w-full">
                                <img
                                    src="/Clinical-img1.png"
                                    alt="dj"
                                    className="w-full transition-all duration-500"
                                />
                            </div>

                        </div>
                        <div className="overflow-hidden justify-center flex flex-col h-full bg-[#fff] border border-[#E8E8E8] rounded-xl group md:pt-[20px] lg:pt-[30px] xl:pt-[25px] 2xl:pt-[40px]">
                            <div className="flex flex-col relative px-[1rem]  sm:px-[2rem] md:px-[2rem] xl:px-[2rem] 2xl:px-[39px]  h-[16.625rem] md:h-[17.625rem] xl:h-[18.625rem] lg:h-[17.625rem] justify-between">
                                <h3 className="absolute text-[#000000] text-[1.5rem] sm:text-[2rem] pt-[1.5rem] sm:pt-[2rem] md:pt-0 md:text-[1.5rem] xl:text-[2rem] 2xl:text-[2.3rem] font-semibold leading-[2.5rem]">
                                    Meet Gabellina™
                                </h3>

                                <p className="absolute top-20 text-[#000000] text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] max-w-lg line-clamp-3 group-hover:line-clamp-none sm:pt-[1.2rem] md:pt-0">
                                    The molecule behind the lift. Understanding the immediate tightening effect of Gamma-Aminobutyric Acid.
                                </p>

                                <Link
                                    href="#@!#"
                                    className="dark:text-black gap-4.5 absolute bottom-[50px] inline-flex items-center text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] font-medium underline uppercase hover:text-gray-500 transition-colors"
                                >
                                    Read the Article
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                    </svg>
                                </Link>
                            </div>

                            <div className="relative w-full">
                                <img
                                    src="/Clinical-img2.png"
                                    alt="dj"
                                    className="w-full transition-all duration-500"
                                />
                            </div>

                        </div>
                        <div className="overflow-hidden justify-center flex flex-col h-full bg-[#ffffff] border border-[#E8E8E8] rounded-xl group md:pt-[20px] lg:pt-[30px] xl:pt-[25px] 2xl:pt-[40px]">
                            <div className="flex flex-col relative px-[1rem] sm:px-[2rem] md:px-[2rem] xl:px-[2rem] 2xl:px-[39px]  h-[16.625rem] md:h-[17.625rem] xl:h-[18.625rem] 2xl:h-[18.625rem] lg:h-[17.625rem] justify-between">
                                <h3 className="absolute text-[#000000] text-[1.5rem] sm:text-[2rem] pt-[1.5rem] sm:pt-[2rem] md:pt-0 md:text-[1.5rem] xl:text-[2rem] 2xl:text-[2.3rem] font-semibold leading-[2.5rem]">
                                    The Clinic Experience
                                </h3>

                                <p className="absolute top-20 text-[#000000] text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] max-w-lg line-clamp-3 group-hover:line-clamp-none sm:pt-[1.2rem] md:pt-0">
                                    What to expect during your bio-restructuring session. A guide to the Exovea patient journey.
                                </p>

                                <Link
                                    href="#@!#"
                                    className="dark:text-black gap-4.5 absolute bottom-[50px] inline-flex items-center text-[1rem] sm:text-[1.2rem] md:text-[1.125rem] xl:text-[1.25rem] font-medium underline uppercase hover:text-gray-500 transition-colors"
                                >
                                    Read the Article
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                    </svg>
                                </Link>
                            </div>

                            <div className="relative w-full">
                                <img
                                    src="/Clinical-img3.png"
                                    alt="dj"
                                    className="w-full transition-all duration-500"
                                />
                            </div>

                        </div>
                    </div>
                </div>


            </section >
        </div>
    )
}

export default HeroSection

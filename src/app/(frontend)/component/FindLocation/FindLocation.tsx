import Link from "next/link";
import Image from "next/image";

import { useState } from "react";

const FindLocation = () => {
  const [distance, setDistance] = useState<string>("None Selected");
  return (
    <div>
      <div className="container flex items-center text-sm text-[#6E6E6E] pb-20 pt-30">
        <Link href="/"> <span className=""><Image src="/HomeIcon.png" alt="Home Icon" width={26} height={26} /></span></Link>
        <span className="px-1"><svg className="w-5 h-5 text-[#6E6E6E]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
          viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="m9 5 7 7-7 7" />
        </svg>
        </span>
        <span className="text-[1rem] md:text-[1.5rem] text-[#000000]">Find A VM Clinic Near You</span>
      </div>

      <section className="w-full container pb-[5rem] xl:pb-[9.375rem]">
        <div className="">
          {/* Title */}
          <h2 className="pb-[4rem] text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] font-bold sm:font-medium leading-[1.1] text-black tracking-tight">
            Find A VM Clinic Near You
          </h2>


          {/* Layout */}
          <div className="flex flex-col xl:flex-row items-stretch justify-between w-full">
            {/* Map Section */}
            <div className="w-full relative  h-[320px] overflow-hidden border-[0.8px]  md:h-[420px] lg:h-[60vh] xl:h-[75vh] 2xl:h-[85vh]">
              <iframe
                title="Google Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=68.0%2C6.5%2C98.0%2C37.5&layer=mapnik"
                className="h-full w-full border-0"
                loading="lazy"
              />


              {/* Search Box Overlay */}
              <div className="absolute left-1/2 -translate-x-1/2 top-4 w-full max-w-sm px-12 sm:px-4">
                <div className="w-full rounded-full bg-white shadow-md dark:text-black">
                  <input
                    type="text"
                    placeholder="Search Google Maps"
                    className="w-full rounded-full px-4 py-2 text-sm outline-none"
                  />
                </div>
              </div>

            </div>


            {/* Controls Section */}
            <div className="h-[70vh] xl:h-auto xl:w-[90vh] 2xl:w-[110vh] bg-[#202020] text-white px-2 py-8 sm:p-8 xl:p-8 2xl:p-11.5 mt-8 xl:mt-0 shadow-lg">
              <div className="space-y-6">

                {/* Search Providers Button */}
                <button className="w-fit rounded-sm bg-[#414141] border-[0.8px] border-[#818181] py-2 px-6 text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] font-medium hover:bg-[#4A4A4A] transition-all duration-500 ">
                  Search VM Clinic
                </button>

                {/* Max Distance */}
                <div>
                  <label className="block text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem] mb-2 text-white">
                    Max Distance:
                  </label>
                  <div className="relative">
                    <select
                      value={distance}
                      onChange={(e) => setDistance(e.target.value)}
                      className="w-full appearance-none rounded-sm bg-[#414141] border-[0.8px] border-[#818181] px-4 py-2 pr-10 text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem] text-white focus:outline-none  "
                    >
                      <option>None Selected</option>
                      <option>5 Miles</option>
                      <option>10 Miles</option>
                      <option>25 Miles</option>
                      <option>50 Miles</option>
                    </select>

                    {/* Custom Arrow */}
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white">
                      <svg
                        className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Filter / Sort Tabs */}
                <div className="border-[0.8px] border-[#818181] rounded-sm overflow-hidden">
                  <div className="grid grid-cols-2">
                    <button className="py-2 lg:py-3 text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] font-medium bg-[#414141] text-white hover:bg-[#3A3A3A] transition-all duration-500 ">
                      Filter
                    </button>
                    <button className="py-2 lg:py-3 text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] font-medium bg-white text-black hover:bg-gray-100 transition-all duration-500 ">
                      Sort
                    </button>
                  </div>

                  {/* Sort Content */}
                  <div className="px-[19px] pb-[19px] pt-6 bg-[#414141] border-t-[0.8px] border-[#818181]">
                    <label className="block text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem] mb-3 text-white">
                      Sort by:
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <button className="rounded-sm bg-[#414141] border-[0.8px] border-[#818181] py-2 text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] hover:bg-[#4A4A4A] transition-all duration-500 ">
                        Search Providers
                      </button>
                      <button className="rounded-sm bg-[#414141] border-[0.8px] border-[#818181] py-2 text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] hover:bg-[#4A4A4A] transition-all duration-500 ">
                        Search Providers
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

export default FindLocation

'use client';
import Image from "next/image";
import "../../globals.css";
import "../../style.css";
const WhitePaperPage = () => {
  return (
    <div>
      <div className="flex items-center text-sm text-gray-500 pb-20 pt-30 container">
        <span className=""><Image src="/HomeIcon.png" alt="Home Icon" width={26} height={26} /></span>
        <span className="px-1"><svg className="w-5 h-5 text-[#6E6E6E]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
          viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="m9 5 7 7-7 7" />
        </svg>
        </span>
        <span className="text-[1rem] md:text-[1.5rem] text-[#000000]">White Paper</span>
      </div>
      <section className="relative w-full min-h-screen flex flex-col lg:flex-row items-stretch  bg-[#ffffff] overflow-hidden container pb-[5rem] sm:pb-[5rem] lg:pb-[5rem] xl:pb-[9.375rem]">

        <div className="w-full pb-[29rem] sm:pb-[26.5rem] lg:pb-[11.5rem] xl:pb-[11.375rem] 2xl:pb-[13.375rem]">


          {/* Text Content */}
          <div className="flex flex-col sm:flex-row gap-5 sm:gap-26 relative">
            <div className="z-10 w-full md:w-[100%] lg:w-[58%] xl:w-[55%] 2xl:w-[48%] flex flex-col items-start gap-[2rem] pb-[5vh] md:pb-[2vh] pt-15">
              <h1 className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.8rem] xl:text-[3.5rem] font-medium text-black leading-tight">
                Effectiveness and Safety of The Cosmetic Product “V-tech Serum”
                of Vm Corporation
              </h1>


            </div>

            {/* Image Container - Attached to Bottom */}
            <div className="relative w-full md:w-[90%] lg:w-[45%] flex items-end md:items-center ">
              <div className="relative w-full h-[40vh] md:h-[45vh] lg:h-[50vh] xl:h-[60vh] 2xl:h-[50vh]">
                <Image
                  src="/v-tech-book.png" // Apni image ka path yahan daalein
                  alt="Doctors"
                  fill
                  className="object-contain object-bottom" // Yeh bottom se attach rakhega
                  priority
                  sizes="(max-width: 48rem) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
          <div className=" bg-white container absolute left-0 right-0 bottom-20 lg:bottom-20 xl:bottom-40 2xl:bottom-42 z-20">
            <div className="py-[3.85rem] sm:px-[3rem] rounded-2xl shadow-md shadow-[#9D9D9D40] border-t-1 border-[#c2c2c240]">
              <h3 className="text-[2rem] sm:text-[3rem] font-medium text-black pb-10">
                Download this Ebook
              </h3>

              <form className="dark:text-black grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                <input
                  type="text"
                  placeholder="First Name*"
                  className="rounded-lg py-3 px-4 col-span-1 sm:col-span-1 lg:col-span-1 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                />

                <input
                  type="text"
                  placeholder="Last Name*"
                  className="rounded-lg py-3 px-4 col-span-1 sm:col-span-1 lg:col-span-1 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                />

                <input
                  type="text"
                  placeholder="Business Name*"
                  className="rounded-lg py-3 px-4 col-span-1 sm:col-span-2 lg:col-span-1 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                />

                <input
                  type="text"
                  placeholder="Company"
                  className="rounded-lg py-3 px-4 col-span-1 sm:col-span-2 lg:col-span-1 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
                />

                <button
                  type="submit"
                  className="white-nav-btn-hover flex items-end justify-between px-3 xl:px-7 py-3 sm:col-span-1 bg-black text-white hover:bg-white hover:border hover:text-black text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] font-medium rounded-lg xl:gap-10 2xl:gap-11 transition duration-500 capitalize"
                >
                  DOWNLOAD
                  <span className="">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="28" viewBox="0 0 26 24" fill="none" className="lg:w-6 lg:h-7 xl:w-10">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 15v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2m-8 1V4m0 12-4-4m4 4 4-4" />
                    </svg>

                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default WhitePaperPage

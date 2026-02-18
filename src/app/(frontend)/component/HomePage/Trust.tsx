'use client'
import Image from 'next/image'

const Trust = () => {
  return (
    <section className="relative w-full flex flex-col lg:flex-row items-stretch  bg-[#F8F9FA] overflow-hidden container pt-[3rem] sm:pt-[5rem] xl:pt-[9.375rem]">
      {/* Text Content */}
      <div className="z-10 w-full md:w-[100%] lg:w-[58%] xl:w-[55%] 2xl:w-[48%] flex flex-col items-start gap-[2rem] pb-[5vh] sm:pb-[10vh] md:pb-[2vh]  lg:pt-22 xl:pt-35 2xl:pt-12 ">
        <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] font-medium leading-[1.1] text-black tracking-tight">
          Trusted by the Elite
        </h2>

        <p className="max-w-full lg:max-w-[36.5rem] xl:max-w-[53.125rem] 2xl:max-w-[62.5rem] text-[1rem] md:text-[1.125rem]  xl:text-[1.25rem] 2xl:text-[1.5rem] text-black leading-snug">
          Your skin deserves precision. Aakaar partners exclusively with India&apos;s premier
          dermatologists and aesthetic practitioners. Ask your doctor about the Exovea portfolio.
        </p>

        {/* <button className="group flex items-center gap-4 bg-black text-white px-6 py-3 md:gap-2 md:px-4 md:py-2 rounded transition-all hover:bg-zinc-800"> */}
        <div className="w-full sm:w-fit flex flex-col sm:flex-row gap-4">
          <button className="px-4 py-2 flex group bg-black text-white xl:flex rounded-lg transition-all justify-center items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] hover:bg-white hover:text-black border border-black">
            Become A VM Clinic
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 17 17"
              fill="none"
              className=" w-3 h-3 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z"
                fill="currentColor"
              />
            </svg>
          </button>
          <button className="px-4 py-2 flex group hover:bg-black hover:text-white xl:flex rounded-lg transition-all justify-center items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] bg-white text-black border border-black">
            Contact Us
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 17 17"
              fill="none"
              className=" w-3 h-3 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Image Container - Attached to Bottom */}
      <div className="relative w-full md:w-[90%] lg:w-[45%] flex items-end md:items-center ">
        <div className="relative w-full h-[40vh] md:h-[55vh] lg:h-[50vh] xl:h-[60vh] 2xl:h-[70vh]">
          <Image
            src="/doctors.png" // Apni image ka path yahan daalein
            alt="Doctors"
            fill
            className="object-contain object-bottom" // Yeh bottom se attach rakhega
            priority
            sizes="(max-width: 48rem) 100vw, 45vw"
          />
        </div>
      </div>
    </section>
  )
}

export default Trust

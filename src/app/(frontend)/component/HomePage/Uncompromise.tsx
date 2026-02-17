import React from 'react'
import '../../style.css'

const Uncompromise = () => {
  const features = [
    {
      id: 1,
      title: 'Italian Origin',
      description:
        'Formulated in the laboratories of VM Corporation, Italy. Every vial represents the pinnacle of European biomedical innovation.',
    },
    {
      id: 2,
      title: 'Indian Precision',
      description:
        "Curated by Aakaar for the unique aesthetic needs of the Indian phenotype. We bring the world's best to your doorstep.",
    },
    {
      id: 3,
      title: 'Certified Application',
      description:
        'Available only through certified medical practitioners. Our systems require expert hands for optimal results.',
    },
  ]

  return (
    <section className="bg-white container container-bottom">
      <div className="max-w-full">
        {/* Heading */}
        <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3rem] xl:text-[4.5rem] 2xl:text-[6rem] font-medium text-[#000] mb-16">
          Uncompromising Quality
        </h2>

        {/* Main Wrapper */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 items-center pb-10">
          {/* Left Side - Image */}
          <div className="relative flex justify-center items-center min-w-full lg:min-w-0">
            <div className="img-static absolute bg-gray-50 rounded-full blur-3xl opacity-30 -z-10 transform translate-x-10 translate-y-10"></div>

            <img
              src="/Uncompromise-img.png"
              alt="V-Tech Serum Bottle"
              className="w-full max-w-sm sm:max-w-[300px] md:max-w-sm lg:max-w-xl xl:max-w-md 2xl:max-w-xl h-auto drop-shadow-2xl"
            />
          </div>

          {/* Right Side */}
          <div className="relative pt-10 lg:pt-0 w-full">
            {/* Vertical Line (Desktop Only) */}
            <div
              className=" absolute lg:left-8 lg:top-10 lg:bottom-20 xl:left-10 2xl:left-16 xl:top-13 2xl:top-13 xl:bottom-18.5 2xl:bottom-18 w-px bg-[#000000] transform -translate-x-1/2"
              aria-hidden="true"
            ></div>

            {/* Features Wrapper */}
            <div className="w-full overflow-x-auto lg:overflow-visible hide-scrollbar">
              <div className="flex flex-row lg:flex-col gap-10 w-max lg:w-auto">
                {features.map((feature, index) => (
                  <div
                    key={feature.id}
                    className="relative flex flex-col lg:flex-row lg:gap-20 min-w-[280px] lg:min-w-0"
                  >
                    {/* Number + Line (Mobile) */}
                    <div className="flex items-center w-full lg:w-fit lg:block relative">
                      {/* Circle */}
                      <div className="relative z-10 flex-shrink-0 w-10 h-10 2xl:w-30 2xl:h-30 xl:w-20 xl:h-20 lg:w-15 lg:h-15 md:w-15 md:h-15 rounded-full border border-black bg-white flex items-center justify-center text-[1.5rem] md:text-[1.5rem] lg:text-[1.8rem] xl:text-[2.5rem] 2xl:text-[4rem] text-black">
                        {feature.id}
                      </div>

                      {/* Horizontal Line (Only if NOT last item) */}
                      {index !== features.length - 1 && (
                        <div className="relative flex-1 lg:hidden">
                          {/* Line */}
                          <div className="absolute top-1/2 left-0 -right-20 -translate-y-1/2 h-px bg-black"></div>

                          {/* Center '>' */}
                          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-[2rem] font-medium">
                            &gt;
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="pt-4 lg:pt-1">
                      <h3 className="text-[1.25rem] md:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2.5rem] font-semibold text-black mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-black leading-relaxed text-[1rem] md:text-[1.125rem] lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] max-w-[17rem] sm:max-w-[25rem] md:max-w-[25rem] lg:max-w-[34rem]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Uncompromise

import React from 'react';
import Image from 'next/image';
import "../../style.css";

const Uncompromise = () => {
    const features = [
        {
            id: 1,
            title: "Italian Origin",
            description: "Formulated in the laboratories of VM Corporation, Italy. Every vial represents the pinnacle of European biomedical innovation."
        },
        {
            id: 2,
            title: "Indian Precision",
            description: "Curated by Aakaar for the unique aesthetic needs of the Indian phenotype. We bring the world's best to your doorstep.Lorem ispul"
        },
        {
            id: 3,
            title: "Certified Application",
            description: "Available only through certified medical practitioners. Our systems require expert hands for optimal results."
        }
    ];

    return (
        <section className="bg-white container container-bottom">
            <div className="max-w-full ">
                {/* Main Heading */}
                <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3rem] xl:text-[4.5rem] 2xl:text-[6rem] font-medium text-[#000] mb-16 ">
                    Uncompromising Quality
                </h2>

                <div className="flex lg:grid grid-cols-2 items-center overflow-x-auto lg:overflow-visible .custom-scrollbar .swiper-scrollbar-drag pb-10">

                    {/* Left Side: Product Image */}
                    <div className="relative flex justify-center items-center  min-w-full lg:min-w-0 snap-start">
                        {/* Soft Shadow behind the bottle */}
                        <div className="img-static absolute bg-gray-50 rounded-full blur-3xl opacity-30 -z-10 transform translate-x-10 translate-y-10"></div>

                        {/* Replace with your actual image path */}
                        <img
                            src="Uncompromise-img.png"
                            alt="V-Tech Serum Bottle"
                            className="w-full max-w-sm sm:max-w-[300px] md:max-w-sm lg:max-w-xl xl:max-w-md 2xl:max-w-xl h-auto drop-shadow-2xl"
                        />
                    </div>

                    {/* Right Side: Step-by-Step List */}
                    <div className="relative space-y-5 md:space-y-20 lg:space-y-8 2xl:space-y-25 pt-10 md:pt-10 lg:pt-0 min-w-full lg:min-w-0 snap-start">
                        {/* Vertical Connecting Line */}
                        <div
                            className=" absolute left-5 top-10 bottom-30 sm:bottom-10 md:left-7.5 md:top-10 md:bottom-0 lg:left-8 lg:top-10 lg:bottom-20 xl:left-10 2xl:left-16 xl:top-13 2xl:top-13 xl:bottom-23 2xl:bottom-13 w-px bg-[#000000] transform -translate-x-1/2"
                            aria-hidden="true"
                        ></div>

                        {features.map((feature) => (
                            <div key={feature.id} className="relative flex gap-15 group">
                                {/* Circle Number */}
                                <div className="text-[1.5rem] relative z-10 flex-shrink-0 w-10 h-10 2xl:w-30 2xl:h-30 xl:w-20 xl:h-20  lg:w-15 lg:h-15 md:w-15 md:h-15 rounded-full border border-[#000] bg-white flex items-center justify-center md:text-[1.5rem] lg:text-[1.8rem] xl:text-[2.5rem] 2xl:text-[4rem] text-[#000]">
                                    {feature.id}
                                </div>

                                {/* Content */}
                                <div className="pt-1">
                                    <h3 className="text-[1.25rem] md:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2.5rem] font-medium text-[#000] mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-[#000] leading-relaxed text-[1rem] md:text-[1.125rem] lg:text-[1.125rem] xl:text-[1.25rem]  2xl:text-[1.5rem] max-w-[17rem] sm:max-w-[34rem]">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>

                </div>
            </div>
        </section>
    );
};

export default Uncompromise;
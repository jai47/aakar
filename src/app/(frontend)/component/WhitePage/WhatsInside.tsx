import Image from "next/image";

const WhatsInside = () => {
    return (
        <section className="relative w-full min-h-[90vh] bg-[#F8F9FA] overflow-hidden container-bottom container">
            {/* Container with responsive padding */}
            <div className="max-w-full">
                <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 sm:gap-8 md:gap-10 lg:gap-8 xl:gap-12 2xl:gap-16 pt-0">

                    {/* Left Content */}
                    <div className="w-full lg:w-[48%] xl:w-[48%] flex flex-col pt-10">
                        <div className="space-y-6 sm:space-y-5 md:space-y-8 lg:space-y-8 xl:space-y-6 2xl:space-y-8 sm:pt-0">
                            {/* Heading */}
                            <h2 className="text-black text-[1.85rem] pb-4 sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] xl:leading-20 2xl:leading-25 font-medium w-[100vh]">
                                What’s inside?
                            </h2>

                            {/* Description */}
                            <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem]">
                                It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using &apos;Content here, content here&apos;, making it look like readable English.
                            </p>
                            <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem]">
                                It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using &apos;Content here, content here&apos;, making it look like readable English.
                            </p>
                        </div>

                    </div>

                    {/* Right Image */}
                    <div className="w-full lg:w-[48%] xl:w-[45%] xl:m-0 xl:my-4 2xl:m-0">
                        <div className="relative w-full h-full ">
                            <img
                                src="/WhatsInside.png"
                                alt="Golden skincare visual"
                                className="w-full h-full  rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhatsInside;

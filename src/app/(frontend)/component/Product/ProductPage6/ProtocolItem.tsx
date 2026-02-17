"use client";

export default function Protocol() {
    return (
        <section className="w-full bg-white container container-bottom">
            <div className="w-full">
                {/* Heading */}
                <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] text-[#000000] leading-[2.5rem] sm:leading-[6.625rem] font-semibold sm:font-medium">
                    Treatment Protocol
                </h2>

                {/* Content */}
                <div className="mx-5 sm:mx-0 lg:mx-12 mt-16 flex flex-col sm:flex-row gap-[3.125rem] sm:gap-[3.125rem] md:gap-[3.75rem] lg:gap-[6.875rem] xl:gap-[8.75rem]">

                    {/* Item 1 */}
                    <div className="flex flex-col gap-2 sm:gap-4 ">
                        <div className="">
                            <p className="max-w-2xl text-[3rem] sm:text-[4rem] md:text-[4.5rem] lg:text-[5rem] xl:text-[6rem] 2xl:text-[8rem] font-extralight dark:text-black">
                                1.5–2
                                <span className="text-base sm:text-lg md:text-xl lg:text-2xl text-black mb-8 px-2.5">
                                    ml
                                </span>

                            </p>
                        </div>
                        <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-relaxed max-w-xs">
                            Exosignal hair is used for the frontal and vertex area.
                        </p>
                    </div>

                    {/* Item 2 */}
                    <div className="flex flex-col gap-2 sm:gap-4">
                        <div className="">
                            <p className="text-[3rem] sm:text-[4rem] md:text-[4.5rem] lg:text-[5rem] xl:text-[6rem] 2xl:text-[8rem] font-extralight dark:text-black">
                                01
                                <span className="text-base sm:text-lg md:text-xl lg:text-2xl text-black mb-8 px-2.5">
                                    session
                                </span>

                            </p>
                        </div>
                        <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-relaxed max-w-xs">
                            14 days for atleast 4 to 6 sessions.
                        </p>
                    </div>

                    {/* Item 3 */}
                    <div className="flex flex-col gap-2 sm:gap-4">
                        <div className="">
                            <p className="text-[3rem] sm:text-[4rem] md:text-[4.5rem] lg:text-[5rem] xl:text-[6rem] 2xl:text-[8rem] font-extralight dark:text-black">
                                02
                                <span className="text-base sm:text-lg md:text-xl lg:text-2xl text-black mb-8 px-2.5">
                                    months
                                </span>

                            </p>
                        </div>
                        <p className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-relaxed max-w-xs">
                            1 maintenance session every 2 months.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}

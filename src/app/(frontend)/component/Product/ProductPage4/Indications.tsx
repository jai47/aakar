"use client";

import { useState } from "react";
import clsx from "clsx";

type Indication = {
    id: number;
    label: string;
};

const indications: Indication[] = [
    { id: 1, label: "Dull and uneven skin tone" },
    { id: 2, label: "Rough or uneven skin texture" },
    { id: 3, label: "Acne-prone and congested skin" },
    { id: 4, label: "Fine lines and early wrinkles" },
    { id: 5, label: "Age spots and pigmentation irregularities" },
    { id: 6, label: "Skin requiring gentle but effective peeling" },
];

export default function Indications() {
    const [activeId, setActiveId] = useState<number | null>(0);

    return (
        <section className="w-full bg-[#F8F9FA] container container-bottom">
            <div className="">
                {/* Heading */}
                <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] text-[#000000] leading-[2.5rem] sm:leading-[6.625rem] font-semibold sm:font-medium ">
                    Clinical Indications
                </h2>

                {/* Grid */}
                <div className="mt-16 grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-3">
                    {indications.map((item) => {
                        const isActive = activeId === item.id;

                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveId(item.id)}
                                className={clsx(
                                    "rounded-xl bg-white px-6 py-6 text-left font-medium transition-all duration-500  ",
                                    " hover:shadow-md",
                                    isActive
                                        ? "border-blue-500 ring-1 ring-black"
                                        : "border-gray-200 hover:border-gray-300"
                                )}
                            >
                                <span className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem]">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

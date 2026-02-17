"use client";

import { useState } from "react";
import clsx from "clsx";

type Indication = {
    id: number;
    label: string;
    title: string;
};

const indications: Indication[] = [
    { id: 1, label: "Androgenetic alopecia", title: "Package Contents" },
    { id: 2, label: "Italy (VM Corporation)", title: "Country of Origin" },
    { id: 3, label: "Men and women with early to moderate hair loss", title: "Suitability" },
    { id: 4, label: "Professional scalp injection only", title: "Administration" },
    { id: 5, label: "Cool, dry place away from direct sunlight", title: "Storage" },
    { id: 6, label: "Synthetic exosome delivery system", title: "Technology" },
];

export default function Specification() {
    const [activeId, setActiveId] = useState<number | null>(0);

    return (
        <section className="w-full bg-[#F8F9FA] container container-bottom">
            <div className="">
                {/* Heading */}
                <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] text-[#000000] leading-[2.5rem] sm:leading-[6.625rem] font-semibold sm:font-medium ">
                    Product Specifications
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
                                    "rounded-xl bg-white pl-13.5 pr-7.5 pt-10 pb-17.5 text-left font-medium transition-all duration-500 ",
                                    " hover:shadow-md",
                                    isActive
                                        ? "border-blue-500 ring-1 ring-black"
                                        : "border-gray-200 hover:border-gray-300"
                                )}
                            >
                                <div className="flex flex-col gap-7.5">
                                    <span className="text-black text-[1rem] sm:text-[14px] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.125rem] font-normal leading-[2rem]">{item.title}</span>
                                    <span className="text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem]">{item.label}</span>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

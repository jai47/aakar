"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

const products = [
    {
        id: 1,
        src: "/Product-img1.png",
        alt: "Exosignal Hair ampoule front view",
        title: "Exosignal Hair",
        p1: "Exosignal Hair is an advanced synthetic exosome-based therapy developed to address hair loss at the cellular level. Designed for professional dermatological use, it combines synthetic exosomal structures, PDRN, biomimetic peptides, and apple derived stem cell actives to restore scalp health and reactivate dormant hair follicles.",
        p2: "Unlike conventional hair treatments that act superficially, Exosignal Hair works by optimising the follicular microenvironment, improving peripheral blood circulation, and stimulating bulb cell activity. This results in reduced hair fall, improved hair density, and healthier hair growth cycles.",
        p3: "The formulation is especially effective in early to moderate hair loss, post-procedural scalp recovery, and patients with compromised scalp physiology.",
    },
    {
        id: 2,
        src: "/Product-img2.png",
        alt: "Exosignal Hair ampoule set",
        title: "Ampoule Set",
        p1: "Exosignal Hair is an advanced synthetic exosome-based therapy developed to address hair loss at the cellular level. Designed for professional dermatological use, it combines synthetic exosomal structures, PDRN, biomimetic peptides, and apple derived stem cell actives to restore scalp health and reactivate dormant hair follicles.",
        p2: "Unlike conventional hair treatments that act superficially, Exosignal Hair works by optimising the follicular microenvironment, improving peripheral blood circulation, and stimulating bulb cell activity. This results in reduced hair fall, improved hair density, and healthier hair growth cycles.",
        p3: "The formulation is especially effective in early to moderate hair loss, post-procedural scalp recovery, and patients with compromised scalp physiology.",
    },
    {
        id: 3,
        src: "/Product-img3.png",
        alt: "Exosignal Hair product packaging",
        title: "Product Packaging",
        p1: "Exosignal Hair is an advanced synthetic exosome-based therapy developed to address hair loss at the cellular level. Designed for professional dermatological use, it combines synthetic exosomal structures, PDRN, biomimetic peptides, and apple derived stem cell actives to restore scalp health and reactivate dormant hair follicles.",
        p2: "Unlike conventional hair treatments that act superficially, Exosignal Hair works by optimising the follicular microenvironment, improving peripheral blood circulation, and stimulating bulb cell activity. This results in reduced hair fall, improved hair density, and healthier hair growth cycles.",
        p3: "The formulation is especially effective in early to moderate hair loss, post-procedural scalp recovery, and patients with compromised scalp physiology.",
    },
    {
        id: 4,
        src: "/Product-img4.png",
        alt: "Exosignal Hair lifestyle image",
        title: "Lifestyle Image",
        p1: "Exosignal Hair is an advanced synthetic exosome-based therapy developed to address hair loss at the cellular level. Designed for professional dermatological use, it combines synthetic exosomal structures, PDRN, biomimetic peptides, and apple derived stem cell actives to restore scalp health and reactivate dormant hair follicles.",
        p2: "Unlike conventional hair treatments that act superficially, Exosignal Hair works by optimising the follicular microenvironment, improving peripheral blood circulation, and stimulating bulb cell activity. This results in reduced hair fall, improved hair density, and healthier hair growth cycles.",
        p3: "The formulation is especially effective in early to moderate hair loss, post-procedural scalp recovery, and patients with compromised scalp physiology.",
    },
    {
        id: 5,
        src: "/Product-img5.png",
        alt: "Exosignal Hair lifestyle image",
        title: "Lifestyle Image 2",
        p1: "Exosignal Hair is an advanced synthetic exosome-based therapy developed to address hair loss at the cellular level. Designed for professional dermatological use, it combines synthetic exosomal structures, PDRN, biomimetic peptides, and apple derived stem cell actives to restore scalp health and reactivate dormant hair follicles.",
        p2: "Unlike conventional hair treatments that act superficially, Exosignal Hair works by optimising the follicular microenvironment, improving peripheral blood circulation, and stimulating bulb cell activity. This results in reduced hair fall, improved hair density, and healthier hair growth cycles.",
        p3: "The formulation is especially effective in early to moderate hair loss, post-procedural scalp recovery, and patients with compromised scalp physiology.",
    },
    {
        id: 6,
        src: "/Product-img5.png",
        alt: "Exosignal Hair lifestyle image",
        title: "Lifestyle Image 2",
        p1: "Exosignal Hair is an advanced synthetic exosome-based therapy developed to address hair loss at the cellular level. Designed for professional dermatological use, it combines synthetic exosomal structures, PDRN, biomimetic peptides, and apple derived stem cell actives to restore scalp health and reactivate dormant hair follicles.",
        p2: "Unlike conventional hair treatments that act superficially, Exosignal Hair works by optimising the follicular microenvironment, improving peripheral blood circulation, and stimulating bulb cell activity. This results in reduced hair fall, improved hair density, and healthier hair growth cycles.",
        p3: "The formulation is especially effective in early to moderate hair loss, post-procedural scalp recovery, and patients with compromised scalp physiology.",
    },
];

export default function ExosignalHair() {
    const [selectedProduct, setSelectedProduct] = useState(products[0]);

    return (
        <div>
            {/* Breadcrumb */}
            <div className="flex items-center text-sm text-gray-500 pb-20 pt-30 container">
                <Link href="/">
                    <span className=""><Image src="/HomeIcon.png" alt="Home Icon" width={26} height={26} /></span>
                </Link>
                <span className="px-1"><svg className="w-5 h-5 text-[#6E6E6E]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                    viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="m9 5 7 7-7 7" />
                </svg>
                </span>
                <span className="text-[1rem] md:text-[1.5rem] text-[#000000]">Exosignal Hair</span>
            </div>

            <section className="w-full bg-white container pb-[5rem] sm:pb-[5rem] lg:pb-[5rem] xl:pb-[9.375rem]">
                {/* MAIN FLEX WRAPPER */}
                <div className="flex flex-col 2xl:flex-row gap-12 items-stretch">

                    {/* LEFT SIDE */}
                    <div className="flex flex-col-reverse sm:flex-row gap-6 w-full 2xl:w-1/2">

                        {/* Thumbnails */}
                        <div className="flex flex-row sm:flex-col gap-4 overflow-x-auto overflow-visible">
                            {products.map((product) => (
                                <button
                                    key={product.id}
                                    onClick={() => setSelectedProduct(product)}
                                    className={`relative w-25 h-25 rounded-lg overflow-hidden border transition ${selectedProduct.id === product.id
                                        ? "border-black"
                                        : "border-gray-300 hover:border-black"
                                        }`}
                                >
                                    <Image
                                        src={product.src}
                                        alt={product.alt}
                                        fill
                                        className="object-cover w-full"
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Main Image */}
                        <div className="relative h-[27.78vh] w-[37.04vh] mx-auto container sm:mx-0 sm:w-full sm:h-auto sm:flex-1 bg-gray-50 rounded-2xl overflow-hidden min-h-full">
                            <Image
                                src={selectedProduct.src}
                                alt={selectedProduct.alt}
                                fill
                                priority
                                className="object-cover w-full h-full"
                            />
                        </div>
                    </div>

                    {/* RIGHT SIDE CONTENT */}
                    <div className="w-full 2xl:w-1/2 flex flex-col justify-between">
                        <div>
                            <h2 className="text-black text-[2rem] sm:text-[2.8rem] xl:text-[3.8rem] xl:leading-20 2xl:leading-25 font-bold sm:font-medium pb-6">
                                {selectedProduct.title}
                            </h2>

                            <div className="space-y-5 text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem]">
                                <p>{selectedProduct.p1}</p>
                                <p>{selectedProduct.p2}</p>
                                <p>{selectedProduct.p3}</p>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-6 mt-12">
                            <button className="w-full justify-center sm:w-fit uppercase px-4 py-2 flex group bg-black text-white xl:flex rounded-lg transition-all duration-500 items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] hover:bg-white hover:text-black border border-black">
                                How It Works
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                </svg>
                            </button>

                            <button className="w-full justify-center sm:w-fit uppercase px-4 py-2 flex group bg-white text-black xl:flex rounded-lg transition-all duration-500 items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] hover:bg-black hover:text-white border border-black">
                                Find a Clinic
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className=" w-3 h-3 lg:w-3 lg:h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

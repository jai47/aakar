'use client'
import React from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { useState } from 'react'

interface PillarItem {
  id: number
  title: string
  icon: React.ReactNode
}

const KeyBenefits: React.FC = () => {
  const [activeId, setActiveId] = useState<number | null>(0)
  const pillars: PillarItem[] = [
    {
      id: 1,
      title: 'Acts as a second skin for perfect adhesion',
      icon: <Image src="/p1.png" alt="Sovereign AI" width={24} height={24} className="w-6 h-6" />,
    },
    {
      id: 2,
      title: 'Enhances deep conveyance of active ingredients',
      icon: <Image src="/p3.png" alt="GPU Efficiency" width={24} height={24} className="w-6 h-6" />,
    },
    {
      id: 3,
      title: 'Regenerates and protects the skin barrier',
      icon: (
        <Image src="/p2.png" alt="Multi-Cloud Freedom" width={24} height={24} className="w-6 h-6" />
      ),
    },
    {
      id: 4,
      title: 'Supports hydration, lifting, and nourishment',
      icon: <Image src="/p4.png" alt="Edge Readiness" width={24} height={24} className="w-6 h-6" />,
    },
    {
      id: 5,
      title: 'Ideal for post-procedure skin optimisation',
      icon: <Image src="/p4.png" alt="Edge Readiness" width={24} height={24} className="w-6 h-6" />,
    },
  ]

  return (
    <section className="w-full bg-[#F8F9FA] container container-bottom">
      <div className="">
        <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] text-[#000000] leading-[2.5rem] sm:leading-[6.625rem] font-semibold sm:font-medium ">
          Key Benefits
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-7.5 sm:grid-cols-2 xl:grid-cols-4">
          {pillars.map((item) => {
            const isActive = activeId === item.id

            return (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={clsx(
                  'rounded-xl bg-white pl-13.5 pr-7.5 pt-10 pb-17.5 text-left font-medium transition-all duration-500 ',
                  ' hover:shadow-md',
                  isActive
                    ? 'border-blue-500 ring-1 ring-black'
                    : 'border-gray-200 hover:border-gray-300',
                )}
              >
                <div className="flex flex-col gap-2">
                  <div
                    className="w-15 h-15 bg-gray-100 rounded-full flex items-center justify-center 
               mb-10 transition-colors"
                  >
                    {item.icon}
                  </div>
                  <span className="capitalize text-black text-[1rem] sm:text-base md:text-lg lg:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal leading-[2rem]">
                    {item.title}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default KeyBenefits

'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { HeaderHeroBlock as HeaderHeroBlockProps } from '@/payload-types'

type Props = HeaderHeroBlockProps & {
  className?: string
}

export const HeaderHeroBlock: React.FC<Props> = ({
  mainHeading,
  subtitle,
  description,
  ctaText,
  backgroundImage,
  logoImage,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showHeader, setShowHeader] = useState(true)
  const [isBlurred, setIsBlurred] = useState(false)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY <= 0) {
        setShowHeader(true)
        setIsBlurred(false)
      } else if (currentScrollY > lastScrollY) {
        setShowHeader(false)
      } else {
        setShowHeader(true)
        setIsBlurred(true)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const bgImageUrl =
    typeof backgroundImage === 'object' && backgroundImage?.url
      ? backgroundImage.url
      : '/headerbg.png'
  const logoUrl =
    typeof logoImage === 'object' && logoImage?.url ? logoImage.url : '/headerlogo.png'

  return (
    <div className="relative w-full min-h-[75vh] md:min-h-[95vh]">
      {/* Background Image Container */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${bgImageUrl}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Navigation Bar */}
      <div
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-500 ease-in-out
          ${showHeader ? 'translate-y-0' : '-translate-y-full'}
          ${isBlurred ? 'bg-[#000]' : 'bg-transparent'}
        `}
      >
        <nav className="relative z-30 flex items-center justify-between py-6 container">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoUrl}
                alt="Logo"
                className="h-8 md:h-[3.75rem] xl:h-[3.25rem] 2xl:h-[3.75rem] w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center justify-center pl-10 gap-13 text-white xl:text-[1.25rem] 2xl:text-[1.5rem] font-semibold">
            <a href="#products" className="nav-underline transition-all">
              Products
            </a>
            <a href="#science" className="nav-underline transition-all">
              Science
            </a>
            <a href="#insights" className="nav-underline transition-all">
              Insights
            </a>
            <a href="#become-vm" className="nav-underline transition-all">
              Become a VM
            </a>
            <a href="#about" className="nav-underline transition-all">
              About
            </a>
          </div>

          {/* Right Side */}
          <div className="flex items-center xl:gap-6 2xl:gap-8">
            {/* Hamburger Button */}
            <button
              className="xl:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>

            {/* Contact Button */}
            <button className="btn-static nav-btn-hover hidden xl:flex bg-white text-black px-4 py-2 rounded-lg transition-colors font-medium items-center gap-4.5 cursor-pointer text-sm xl:text-[1rem] 2xl:text-[1.25rem] uppercase">
              CONTACT US
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 17 17"
                fill="none"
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
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="pt-95">
            <div className="fixed pt-15 inset-0 z-20 bg-black/95 flex flex-col items-center justify-center text-center">
              <div className="flex flex-col gap-8 text-white text-xl font-medium">
                <a href="#products" onClick={() => setIsMobileMenuOpen(false)}>
                  Products
                </a>
                <a href="#science" onClick={() => setIsMobileMenuOpen(false)}>
                  Science
                </a>
                <a href="#insights" onClick={() => setIsMobileMenuOpen(false)}>
                  Insights
                </a>
                <a href="#become-vm" onClick={() => setIsMobileMenuOpen(false)}>
                  Become a VM
                </a>
                <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>
                  About
                </a>
                <button className="btn-static nav-btn-hover flex bg-white text-black px-4 py-2 rounded-lg transition-colors font-medium items-center gap-4.5 cursor-pointer text-sm md:text-[1.25rem] xl:text-[1rem] 2xl:text-[1.25rem]">
                  CONTACT US
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 17 17"
                    fill="none"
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
          </div>
        )}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container pt-42 md:pt-35 lg:pt-45 xl:pt-50 2xl:pt-68">
        <div className="max-w-full">
          <h1 className="text-white text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] mb-6 xl:mb-4 2xl:mb-8 xl:leading-[5rem] 2xl:leading-[6rem] md:font-medium mt-10 lg:mt-0 font-bold whitespace-pre-line">
            {mainHeading}
          </h1>

          <p className="text-white text-[1rem] sm:text-[1rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] mb-4 md:mb-8 font-semibold leading-[2.1rem]">
            {subtitle}
          </p>

          <p className="text-white text-base sm:text-[1rem] md:text-[1.125rem] xl:text-[1.25rem] 2xl:text-[1.5rem] font-normal max-w-2xl mb-8 md:mb-14 leading-[2.1rem]">
            {description}
          </p>

          <button className="btn-static btn-static:hover flex bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium items-center gap-4.5 cursor-pointer text-sm xl:text-[1rem] 2xl:text-[1.25rem] uppercase">
            {ctaText}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 17 17"
              fill="none"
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
    </div>
  )
}

'use client'

const FooterSection = () => {
  return (
    <footer className="max-w-full min-h-screen bg-[#202020] text-white container">
      {/* Newsletter Section */}
      <div className="border-b border-[#ffffff]/25 border-x-transparent xl:pt-[9.375rem]">
        <div className="py-[80px] md:py-16 2xl:py-0 2xl:pb-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 py-1">
            <div className="flex-1">
              <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] font-normal leading-[5.1rem] mb-3 md:mb-6">
                Join the Inner Circle
              </h2>
              <p className="text-[1.25rem] sm:text-[1.25rem] md:text-[1.125rem] xl:text-[1.125rem] 2xl:text-[1.5rem] font-normal leading-[2.1rem]">
                Receive the latest on cellular architecture and aesthetic innovation.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-3 md:gap-3 min-w-[18.25rem] sm:min-w-[36.8rem] md:min-w-[24.5rem] lg:min-w-[20.125rem] xl:min-w-[28.125rem] lg:pl-[1.188rem] 2x1:pl-[1.563rem] 2xl:py-[.688rem] lg:py-[.56rem] md:py-[.4rem]">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 rounded-lg text-[#ffffff]/40 bg-transparent border border-text-[#ffffff]/40 focus:outline-none transition-colors text-sm sm:text-base font-medium lg:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] leading-[1.9rem] px-4 py-2"
              />
              <button className="btn-static btn-static:hover xl:flex bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-medium uppercase items-center gap-4.5 cursor-pointer text-[1rem] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] px-4 py-2">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="border-b md:pb-8 border-[#ffffff]/25">
        <div className="py-[80px] md:py-17">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-5 gap-8 sm:gap-x-32 md:gap-x-80 lg:gap-18 xl:gap-19.5 2xl:gap-0">
            {/* Brand Column */}
            <div className="sm:col-span-2 md:col-span-2 lg:col-span-4 xl:col-span-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/footerlogo.png"
                alt="Logo"
                className="2xl:h-[86px] lg:h-18 md:h-15 md:w-auto xl:w-[203px] 2xl:w-[293px] mb-10"
              />
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.375rem] 2xl:text-[1.5rem] font-normal leading-[2.rem]">
                Where Italian Innovation Meets
                <br />
                Indian Aesthetics
              </h3>
            </div>

            {/* Products Column */}
            <div className="2xl:pl-27">
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Products
              </h3>
              <ul className="space-y-0">
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Exosignal Hair
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]"
                  >
                    V-Tech System
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]"
                  >
                    V Carbon System
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]"
                  >
                    ZK Face
                  </a>
                </li>
              </ul>
            </div>

            {/* Science Column */}
            <div className="2xl:pl-27">
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Science
              </h3>
              <ul className="space-y-0">
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Super-Exo Technology
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]"
                  >
                    The PDRN Engine
                  </a>
                </li>
              </ul>
            </div>

            {/* Information Column */}
            <div className="2xl:pl-27">
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Information
              </h3>
              <ul className="space-y-0">
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem] 2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="2xl:pl-27">
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-12">
                Get in Touch
              </h3>
              <div className="flex 2xl:gap-13 xl-gap-8 lg:gap-7 md:gap-8 sm:gap-13 gap-6">
                <a href="#" className="transition-colors" aria-label="Instagram">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="py-6">
        <div className="flex flex-col sm:flex-row sm:justify-between item- sm:items-center gap-4 text-[1rem] sm:text-[1rem] md:text-[1.125rem] xl:text-[1.125rem] 2xl:text-[1.25rem] font-normal leading-[1.9rem] capitalize">
          <p>Copyright 2026 © Aakaar Medical Technologies Ltd.</p>
          <div className="flex items-center gap-6 sm:gap-3 md:gap-4 lg:gap-6 px-0">
            <a
              href="#"
              className="nav-underline transition-colors text-[1rem] sm:text-[1rem] md:text-[1.125rem] xl:text-[1.125rem] 2xl:text-[1.25rem] font-normal leading-[2.1rem] capitalize"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="nav-underline transition-colors text-[1rem] sm:text-[1rem] md:text-[1.125rem] xl:text-[1.125rem] 2xl:text-[1.25rem] font-normal leading-[2.1rem] capitalize"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default FooterSection

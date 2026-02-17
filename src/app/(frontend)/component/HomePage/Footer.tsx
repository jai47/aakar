'use client'
import Link from 'next/link';
const Footer = () => {
  return (
    <footer className="max-w-full min-h-screen bg-[#202020] text-white container">
      {/* Newsletter Section */}
      <div className="border-b  border-[#ffffff]/25  border-x-transparent xl:pt-[9.375rem]">
        <div className=" py-[3rem] sm:py-[80px] md:py-16 2xl:py-0 2xl:pb-16">
          <div className="flex flex-col  lg:flex-row lg:items-center lg:justify-between gap-6 ">
            <div className="flex-1">
              <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] font-normal leading-[5.1rem] mb-3 md:mb-6">
                Join the Inner Circle
              </h2>
              <p className="text-[1.25rem] sm:text-[1.25rem] md:text-[1.125rem] xl:text-[1.125rem] 2xl:text-[1.5rem] font-normal leading-[2.1rem]">
                Receive the latest on cellular architecture and aesthetic innovation.
              </p>
            </div>
            <div className="flex flex-col  sm:flex-row gap-3 sm:gap-3 md:gap-3 min-w-[18.25rem] sm:min-w-[36.8rem] md:min-w-[24.5rem] lg:min-w-[20.125rem] xl:min-w-[28.125rem]  lg:pl-[1.188rem] 2x1:pl-[1.563rem] 2xl:py-[.688rem] lg:py-[.56rem] md:py-[.4rem]">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 rounded-lg text-[#ffffff]/40 bg-transparent border border-text-[#ffffff]/40 focus:outline-none transition-colors text-sm sm:text-base font-medium lg:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] leading-[1.9rem] px-4 py-2"
              />
              <button className="btn-static btn-static:hover xl:flex bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-medium uppercase items-center gap-4.5 cursor-pointer text-[1rem ] md:text-[1rem] xl:text-[1rem] 2xl:text-[1.25rem] px-4 py-2">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="border-b md:pb-8  border-[#ffffff]/25">
        <div className="py-[3rem] sm:py-[80px] md:py-17">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-5 gap-8 sm:gap-x-32 md:gap-x-80 lg:gap-18 xl:gap-19.5 2xl:gap-0">
            {/* Brand Column */}
            <div className=" sm:col-span-2 md:col-span-2 lg:col-span-4 xl:col-span-1">
              <Link href="#">
              <img
                src="/footerlogo.png"
                alt="Aakaar Logo"
                className="2xl:h-[86px] lg:h-18 md:h-15 md:w-auto xl:w-[203px]  2xl:w-[293px] mb-10"
              />
              </Link>
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.375rem] 2xl:text-[1.5rem] font-normal  leading-[2.rem]">
                Where Italian Innovation Meets
                <br />
                Indian Aesthetics
              </h3>
            </div>

            {/* Products Column */}
            <div className=" 2xl:pl-20">
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Products
              </h3>
              <ul className="space-y-0">
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Exosignal Hair
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    V-Tech System
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    V Carbon System
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    ZK Face
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Exo V Slim System
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Exotech Gel
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Exocell Mask
                  </a>
                </li>
              </ul>
            </div>

            {/* Science Column */}
            <div className=" 2xl:pl-20">
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Science
              </h3>
              <ul className="space-y-0">
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Super-Exo Technology
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    The PDRN Engine
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Biomimetic Peptides
                  </a>
                </li>
              </ul>
            </div>

            {/* Information Column */}
            <div className=" 2xl:pl-20">
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-8">
                Information
              </h3>
              <ul className="space-y-0">
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Articles
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Whitepapers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Become a VM Clinic
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="nav-underline capitalize font-normal transition-colors text-[1rem] md:text-[1.125rem]  2xl:text-[1.4rem] leading-[3rem]"
                  >
                    Find A VM Clinic
                  </a>
                </li>
                
              </ul>
            </div>

            {/* Get in Touch Column */}
            <div className=" 2xl:pl-20">
              <h3 className="text-[1.25rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.8rem] 2xl:text-[2rem] leading-[2.6rem] font-semibold mb-4 md:mb-12">
                Get in Touch
              </h3>
              <div className="flex 2xl:gap-10 xl-gap-8 lg:gap-7 md:gap-8 sm:gap-13 gap-6">
                <a href="https://www.instagram.com/vm.aakaar?igsh=enZ1MXQzc2tyOTJj" target="_blank" className="transition-colors" aria-label="Instagram">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="https://www.facebook.com/profile.php?id=61581995559324&mibextid=rS40aB7S9Ucbxw6v" target="_blank" className="transition-colors" aria-label="Facebook">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="22"
                    viewBox="0 0 12 22"
                    fill="none"
                  >
                    <path
                      d="M0.372127 11.5856H2.90087V21.4021C2.90087 21.5959 3.0674 21.7529 3.27295 21.7529H7.56054C7.76609 21.7529 7.93262 21.5959 7.93262 21.4021V11.6319H10.8397C11.0287 11.6319 11.1877 11.4981 11.2093 11.3211L11.6508 7.70716C11.6629 7.60774 11.6296 7.50815 11.559 7.43355C11.4884 7.3589 11.3873 7.31616 11.2813 7.31616H7.9328V5.05075C7.9328 4.36787 8.32272 4.02157 9.09194 4.02157C9.20156 4.02157 11.2813 4.02157 11.2813 4.02157C11.4868 4.02157 11.6533 3.86446 11.6533 3.67072V0.353442C11.6533 0.159621 11.4868 0.00259166 11.2813 0.00259166H8.26402C8.24275 0.00161447 8.19548 0 8.12583 0C7.60231 0 5.78259 0.0969109 4.34513 1.34384C2.75245 2.72566 2.97386 4.38011 3.02676 4.66698V7.31607H0.372082C0.166531 7.31607 0 7.4731 0 7.66693V11.2347C4.50571e-05 11.4285 0.166576 11.5856 0.372127 11.5856Z"
                      fill="white"
                    />
                  </svg>
                </a>
                {/* <a href="#" className="transition-colors" aria-label="LinkedIn">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M2.66583 0C1.19699 0 0.00107546 1.19568 0 2.66568C0 4.13568 1.19591 5.33159 2.66583 5.33159C4.13522 5.33159 5.33051 4.13568 5.33051 2.66568C5.33051 1.19583 4.13514 0 2.66583 0Z"
                      fill="white"
                    />
                    <path
                      d="M4.66686 6.40039H0.665074C0.474718 6.40039 0.320312 6.55472 0.320312 6.74523V19.6258C0.320312 19.8162 0.474718 19.9705 0.665074 19.9705H4.66678C4.85721 19.9705 5.01162 19.8161 5.01162 19.6258V6.74523C5.0117 6.55464 4.85729 6.40039 4.66686 6.40039Z"
                      fill="white"
                    />
                    <path
                      d="M14.8952 6.25098C13.4307 6.25098 12.1438 6.69691 11.3585 7.42407V6.74745C11.3585 6.55694 11.204 6.40262 11.0136 6.40262H7.17492C6.98448 6.40262 6.83008 6.55694 6.83008 6.74745V19.628C6.83008 19.8184 6.98448 19.9728 7.17492 19.9728H11.1729C11.3633 19.9728 11.5177 19.8184 11.5177 19.628V13.2554C11.5177 11.4269 11.854 10.2936 13.5324 10.2936C15.186 10.2956 15.3098 11.5109 15.3098 13.3646V19.628C15.3098 19.8184 15.4642 19.9728 15.6547 19.9728H19.6545C19.8448 19.9728 19.9992 19.8184 19.9992 19.628V12.5625C19.9992 9.62392 19.419 6.25098 14.8952 6.25098Z"
                      fill="white"
                    />
                  </svg>
                </a>
                <a href="#" className="transition-colors" aria-label="X (Twitter)">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className=" py-6 ">
        <div className="flex flex-col sm:flex-row sm:justify-between item- sm:items-center gap-4 text-[1rem] sm:text-[1rem] md:text-[1.125rem] xl:text-[1.125rem] 2xl:text-[1.25rem] font-normal leading-[1.9rem] capitalize ">
          <p className="">Copyright 2026 © Aakaar Medical Technologies Ltd.</p>
          <div className="flex items-center gap-6 sm:gap-3 md:gap-4 lg:gap-6 px-0">
            <a
              href="#"
              className="nav-underline transition-colors text-[1rem] sm:text-[1rem] md:text-[1.125rem] xl:text-[1.125rem] 2xl:text-[1.25rem] font-normal leading-[2.1rem] capitalize"
            >
              Privacy Policy
            </a>
            <svg
              className="text-[#FFFFFF66]  pt-[.625rem]"
              xmlns="http://www.w3.org/2000/svg"
              width="1"
              height="23"
              viewBox="0 0 1 23"
              fill="none"
            >
              <line x1="0.5" y1="2.18557e-08" x2="0.499999" y2="23" stroke="currentColor" />
            </svg>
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

export default Footer

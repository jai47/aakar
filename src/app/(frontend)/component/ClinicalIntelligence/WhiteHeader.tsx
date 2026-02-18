// 'use client';
// import { useEffect, useState } from "react";
// // import React, { useState } from 'react';
// import Image from "next/image";
// import Link from 'next/link';
// import '../../globals.css';
// import '../../style.css'

// const WhiteHeader = () => {
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//     const [isOpen, setIsOpen] = useState(false);
//     const [menuOpen, setMenuOpen] = useState(false);
//     const [showHeader, setShowHeader] = useState(true);
//     const [isBlurred, setIsBlurred] = useState(false);
//   const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

//     useEffect(() => {
//         let lastScrollY = window.scrollY;

//         const handleScroll = () => {
//             const currentScrollY = window.scrollY;

//             // At very top
//             if (currentScrollY <= 0) {
//                 setShowHeader(true);
//                 setIsBlurred(false);
//             }

//             // Scrolling down → hide
//             else if (currentScrollY > lastScrollY) {
//                 setShowHeader(false);
//             }

//             // Scrolling up → show with blur
//             else {
//                 setShowHeader(true);
//                 setIsBlurred(true);
//             }

//             lastScrollY = currentScrollY;
//         };

//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     return (
//         <div className="relative w-full min-h-auto">

//             <div className={`
//         fixed top-0 left-0 right-0 z-50
//         transition-all duration-500 ease-in-out
//         ${showHeader ? "translate-y-0" : "-translate-y-full"}
//         ${isBlurred
//                     ? "bg-[#fff]"
//                     : "bg-transparent"}
//       `}>
//                 {/* Navigation */}
//                 <nav className=" relative z-30 flex items-center justify-between py-6 container">
//                     {/* Logo */}
//                     <div className="flex items-center">
//                         <Link href="/">
//                             <img
//                                 src="/BlackHeaderLogo.png"
//                                 alt="Aakaar Logo"
//                                 className="h-8 md:h-[3.75rem] xl:h-[3.25rem] 2xl:h-[3.75rem] w-auto"
//                             />
//                         </Link>
//                     </div>


//                     {/* Desktop Navigation - Visible only on XL and above */}
//                     <div className="hidden xl:flex items-center justify-center pl-10 gap-13 text-black xl:text-[1.25rem] 2xl:text-[1.5rem] font-semibold">
//                         <a href="#products" className=" white-nav-underline transition-all ">Products</a>
//                         <a href="#science" className=" white-nav-underline transition-all ">Science</a>
//                         <a href="#insights" className=" white-nav-underline transition-all ">Insights</a>
//                         <a href="#become-vm" className=" white-nav-underline transition-all ">Become a VM</a>
//                         <a href="#about" className=" white-nav-underline transition-all ">About</a>
//                         <a href="#legal" className=" white-nav-underline transition-all ">Legal</a>
//                     </div>

//                     {/* Right Side */}
//                     <div className="flex items-center xl:gap-6 2xl:gap-8">
//                         {/* Search Icon - Hidden below XL if you want more space */}
//                         <div className="hidden xl:flex cursor-pointer items-center xl:gap-4 2xl:gap-6 text-black">
//                             <button className="transition-colors cursor-pointer">
//                                 <svg xmlns="http://www.w3.org/2000/svg" width="25" height="22" viewBox="0 0 25 22" fill="none" className="xl:w-6 xl:h-6">
//                                     <path d="M9.34616 0.00103823C4.19227 0.00103823 0 4.19308 0 9.34669C0 14.5003 4.19227 18.6923 9.34616 18.6923C11.6997 18.6923 13.8526 17.8174 15.4964 16.3778L20.7441 21.6252C20.9874 21.8685 21.3817 21.8685 21.6251 21.6252C21.8686 21.3818 21.8685 20.9875 21.6251 20.7429L16.3775 15.4956C17.8184 13.8504 18.6909 11.6987 18.6909 9.34565C18.6909 4.19204 14.4987 0 9.34478 0L9.34616 0.00103823ZM9.34616 1.24712C13.8271 1.24712 17.4462 4.86597 17.4462 9.34669C17.4462 13.8274 13.8271 17.4463 9.34616 17.4463C4.86519 17.4463 1.24615 13.8274 1.24615 9.34669C1.24615 4.86597 4.86519 1.24712 9.34616 1.24712Z" fill="black" />
//                                 </svg>
//                             </button>
//                             <button className="hover:text-gray-300 cursor-pointer transition-colors">
//                                 <svg xmlns="http://www.w3.org/2000/svg" width="19" height="25" viewBox="0 0 19 25" fill="none" className="xl:w-6 xl:h-6">
//                                     <path d="M8.51575 23.9408C7.74025 22.6105 6.61764 21.1667 5.45275 19.6674C2.83402 16.2982 0 12.6531 0 8.93212C0 6.46653 1.01035 4.23223 2.64268 2.61632C4.27503 1.00034 6.53069 0 9.02209 0C11.5125 0 13.7693 1.00027 15.4015 2.61632C17.0338 4.2324 18.0442 6.46556 18.0442 8.93212C18.0442 12.6541 15.2114 16.2979 12.5927 19.6674C11.4277 21.1667 10.3051 22.6103 9.52966 23.9408C9.36929 24.2175 9.01188 24.3127 8.73239 24.154C8.6396 24.1007 8.56629 24.0269 8.51703 23.9408H8.51575ZM9.02173 4.86551C10.1558 4.86551 11.1833 5.32142 11.9269 6.05745L11.9578 6.09033C12.6829 6.82409 13.1308 7.82774 13.1308 8.93359C13.1308 10.0563 12.6703 11.0736 11.9269 11.8098C11.1834 12.5459 10.1559 13.0017 9.02172 13.0017C7.88997 13.0017 6.86244 12.5458 6.11903 11.8098C5.37329 11.0737 4.91282 10.0565 4.91282 8.93359C4.91282 7.81313 5.37332 6.79585 6.11676 6.05985C6.86019 5.32155 7.88756 4.86551 9.02173 4.86551ZM11.0974 6.87851C10.567 6.35343 9.83276 6.02795 9.02173 6.02795C8.2107 6.02795 7.47645 6.35343 6.94605 6.87851C6.41454 7.40359 6.08693 8.13054 6.08693 8.93349C6.08693 9.73643 6.41568 10.4634 6.94605 10.9885C7.47642 11.5147 8.2107 11.839 9.02173 11.839C9.83276 11.839 10.567 11.5135 11.0974 10.9885C11.6278 10.4634 11.9565 9.73643 11.9565 8.93349C11.9565 8.14303 11.6392 7.42629 11.1237 6.90348L11.0963 6.87853L11.0974 6.87851ZM6.37778 18.9609C7.33657 20.1948 8.26673 21.3912 9.02168 22.5479C9.77658 21.3911 10.7067 20.1935 11.6666 18.9597C14.166 15.7446 16.8705 12.265 16.8705 8.93329C16.8705 6.78759 15.9919 4.84502 14.5726 3.43863C13.1534 2.03351 11.19 1.16366 9.02263 1.16366C6.85527 1.16366 4.89318 2.03351 3.47262 3.43863C2.05334 4.84376 1.17474 6.78754 1.17474 8.93329C1.17474 12.2662 3.87924 15.7446 6.37871 18.9609H6.37778Z" fill="black" />
//                                 </svg>
//                             </button>
//                         </div>

//                         {/* Navbar Contact Button - Visible only on XL+ */}
//                         <button className="white-nav-btn-hover hidden xl:flex bg-black text-white px-4 py-2 rounded-lg transition-all duration-500 font-medium items-center gap-4.5 cursor-pointer text-sm md:text-[1.25rem] xl:text-[1rem] 2xl:text-[1.25rem]">
//                             CONTACT US
//                             <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className="xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
//                                 <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
//                             </svg>
//                         </button>

//                         {/* Hamburger Button - Visible below XL */}
//                         <button
//                             className="xl:hidden text-black"
//                             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//                         >
//                             {isMobileMenuOpen ? (
//                                 <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                                 </svg>
//                             ) : (
//                                 <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                                 </svg>
//                             )}
//                         </button>
//                     </div>
//                 </nav>

//                 {/* Mobile Menu Overlay - Full Width & Full Height */}
//                 {isMobileMenuOpen && (
//                     <div className="pt-95">
//                         <div className="fixed pt-15 inset-0 z-20 bg-white flex flex-col items-center justify-center text-center">
//                             <div className="flex flex-col gap-8 text-black text-xl font-medium">
//                                 <a href="#products" onClick={() => setIsMobileMenuOpen(false)}>Products</a>
//                                 <a href="#science" onClick={() => setIsMobileMenuOpen(false)}>Science</a>
//                                 <a href="#insights" onClick={() => setIsMobileMenuOpen(false)}>Insights</a>
//                                 <a href="#become-vm" onClick={() => setIsMobileMenuOpen(false)}>Become a VM</a>
//                                 <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
//                                 <a href="#legal" onClick={() => setIsMobileMenuOpen(false)}>Legal</a>

//                                 {/* Contact Us inside Hamburger */}
//                                 <button className="white-nav-btn-hover flex bg-black text-white px-4 py-2 rounded-lg transition-all duration-500 font-medium items-center gap-4.5 cursor-pointer text-sm md:text-[1.25rem] xl:text-[1rem] 2xl:text-[1.25rem]">
//                                     CONTACT US
//                                     <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className="w-3 h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
//                                         <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="currentColor" />
//                                     </svg>
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </div>





//         </div>
//     );
// };

// export default WhiteHeader;
'use client'
import { useEffect, useState } from 'react'
// import React, { useState } from 'react';
import Image from 'next/image'
import Link from 'next/link'
import '../../globals.css'
import '../../style.css'

const WhiteHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showHeader, setShowHeader] = useState(true)
  const [isBlurred, setIsBlurred] = useState(false)
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // At very top
      if (currentScrollY <= 0) {
        setShowHeader(true)
        setIsBlurred(false)
      }

      // Scrolling down → hide
      else if (currentScrollY > lastScrollY) {
        setShowHeader(false)
      }

      // Scrolling up → show with blur
      else {
        setShowHeader(true)
        setIsBlurred(true)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative w-full min-h-auto">
      <div
        className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500 ease-in-out
        ${showHeader ? 'translate-y-0' : '-translate-y-full'}
        ${isBlurred ? 'bg-[#fff]' : 'bg-transparent'}
      `}
      >
        {/* Navigation */}
        <nav className=" relative z-30 flex items-center justify-between py-6 container">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <img
                src="/BlackHeaderLogo.png"
                alt="Aakaar Logo"
                className="h-8 md:h-[3.75rem] xl:h-[3.25rem] 2xl:h-[3.75rem] w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation - Visible only on XL and above */}
          {/* Desktop Navigation */}
            {/* Product MEGA MENU */}

            {/* Other Menu Items */}
            <div className="hidden xl:flex items-center justify-center pl-10 gap-10 text-black xl:text-[1.25rem] 2xl:text-[1.5rem] font-semibold">
              <div
                className="relative"
                onMouseEnter={() => setActiveMegaMenu('product')}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className="flex items-center gap-2 hover:text-gray-600 white-nav-underline transition-all">
                  Product
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* MEGA MENU */}
                {activeMegaMenu === 'product' && (
                  <div className="absolute left-0 right-0 -translate-x-1/2 top-full pt-6 z-50">
                    <div className="w-[900px] bg-white shadow-2xl rounded-2xl p-8 flex gap-12">
                      {/* LEFT SIDE */}
                      <div className=" w-[50%]">
                        <h3 className="text-[2rem] font-bold text-black mb-4 tracking-wide border-b border-gray-400">
                          Product
                        </h3>

                        <div className="flex flex-col gap-4 text-black pt-2">
                          <Link href="#" className="hover:text-gray-600 transition">
                            Exosignal Hair
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            V-Tech System
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            V Carbon System
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            ZK Face
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            EXO V SLIM SYSTEM
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            EXOTECH GEL
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            EXOCELL MASK
                          </Link>
                        </div>
                      </div>

                      {/* RIGHT SIDE IMAGE */}
                      <div className="relative w-full h-auto">
                        <div className="rounded-xl overflow-hidden">
                          <Image
                            src="/Clinical-img1.png"
                            alt="Product"
                            fill
                            className="object-contain rounded-xl"
                            sizes="(max-width: 100vh) 100vw, 600px"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {/* <a href="#science" className=" white-nav-underline transition-all ">
                Science
              </a> */}
              
              <div
                className="relative"
                onMouseEnter={() => setActiveMegaMenu('science')}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className="flex items-center gap-2 hover:text-gray-600 white-nav-underline transition-all">
                  Science
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* MEGA MENU */}
                {activeMegaMenu === 'science' && (
                  <div className="absolute left-0 right-0 -translate-x-1/2 top-full pt-6 z-50">
                    <div className="w-[900px] bg-white shadow-2xl rounded-2xl p-8 flex gap-12">
                      {/* LEFT SIDE */}
                      <div className=" w-[50%]">
                        <h3 className="text-[2rem] font-bold text-black mb-4 tracking-wide border-b border-gray-400">
                          Science
                        </h3>

                        <div className="flex flex-col gap-4 text-black pt-2">
                          <Link href="#" className="hover:text-gray-600 transition">
                            Super-Exo Technology
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            The PDRN Engine
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            Biomimetic Peptides
                          </Link>

                        </div>
                      </div>

                      {/* RIGHT SIDE IMAGE */}
                      <div className="relative w-full h-auto">
                        <div className="rounded-xl overflow-hidden">
                          <Image
                            src="/Clinical-img1.png"
                            alt="Science"
                            fill
                            className="object-contain rounded-xl"
                            sizes="(max-width: 100vh) 100vw, 600px"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {/* <a href="#insights" className=" white-nav-underline transition-all ">
                Insights
              </a> */}
               <div
                className="relative"
                onMouseEnter={() => setActiveMegaMenu('insights')}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className="flex items-center gap-2 hover:text-gray-600 white-nav-underline transition-all">
                  Insights
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* MEGA MENU */}
                {activeMegaMenu === 'insights' && (
                  <div className="absolute left-0 right-0 -translate-x-1/2 top-full pt-6 z-50">
                    <div className="w-[900px] bg-white shadow-2xl rounded-2xl p-8 flex gap-12">
                      {/* LEFT SIDE */}
                      <div className=" w-[50%]">
                        <h3 className="text-[2rem] font-bold text-black mb-4 tracking-wide border-b border-gray-400">
                          Insights
                        </h3>

                        <div className="flex flex-col gap-4 text-black pt-2">
                          <Link href="#" className="hover:text-gray-600 transition">
                            Blogs
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            White Papers
                          </Link>

                        </div>
                      </div>

                      {/* RIGHT SIDE IMAGE */}
                      <div className="relative w-full h-auto">
                        <div className="rounded-xl overflow-hidden">
                          <Image
                            src="/Clinical-img1.png"
                            alt="Insights"
                            fill
                            className="object-contain rounded-xl"
                            sizes="(max-width: 100vh) 100vw, 600px"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <a href="#become-vm" className=" white-nav-underline transition-all ">
                Become a VM
              </a>

              <a href="#about" className=" white-nav-underline transition-all ">
                About
              </a>
              {/* <a href="#legal" className=" white-nav-underline transition-all ">
                Legal
              </a> */}
              <div
                className="relative"
                onMouseEnter={() => setActiveMegaMenu('legal')}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className="flex items-center gap-2 hover:text-gray-600 white-nav-underline transition-all">
                  Legal
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* MEGA MENU */}
                {activeMegaMenu === 'legal' && (
                  <div className="absolute left-0 right-0 -translate-x-1/2 top-full pt-6 z-50">
                    <div className="w-[900px] bg-white shadow-2xl rounded-2xl p-8 flex gap-12">
                      {/* LEFT SIDE */}
                      <div className=" w-[50%]">
                        <h3 className="text-[2rem] font-bold text-black mb-4 tracking-wide border-b border-gray-400">
                          Legal
                        </h3>

                        <div className="flex flex-col gap-4 text-black pt-2">
                          <Link href="#" className="hover:text-gray-600 transition">
                            Privacy Policy
                          </Link>
                          <Link href="#" className="hover:text-gray-600 transition">
                            Terms And Conditions
                          </Link>

                        </div>
                      </div>

                      {/* RIGHT SIDE IMAGE */}
                      <div className="relative w-full h-auto">
                        <div className="rounded-xl overflow-hidden">
                          <Image
                            src="/Clinical-img1.png"
                            alt="Legal"
                            fill
                            className="object-contain rounded-xl"
                            sizes="(max-width: 100vh) 100vw, 600px"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
          </div>
          <div className="flex items-center xl:gap-6 2xl:gap-8">
            {/* Search Icon - Hidden below XL if you want more space */}
            <div className="hidden xl:flex cursor-pointer items-center xl:gap-4 2xl:gap-6 text-black">
              <button className="transition-colors cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="22"
                  viewBox="0 0 25 22"
                  fill="none"
                  className="xl:w-6 xl:h-6"
                >
                  <path
                    d="M9.34616 0.00103823C4.19227 0.00103823 0 4.19308 0 9.34669C0 14.5003 4.19227 18.6923 9.34616 18.6923C11.6997 18.6923 13.8526 17.8174 15.4964 16.3778L20.7441 21.6252C20.9874 21.8685 21.3817 21.8685 21.6251 21.6252C21.8686 21.3818 21.8685 20.9875 21.6251 20.7429L16.3775 15.4956C17.8184 13.8504 18.6909 11.6987 18.6909 9.34565C18.6909 4.19204 14.4987 0 9.34478 0L9.34616 0.00103823ZM9.34616 1.24712C13.8271 1.24712 17.4462 4.86597 17.4462 9.34669C17.4462 13.8274 13.8271 17.4463 9.34616 17.4463C4.86519 17.4463 1.24615 13.8274 1.24615 9.34669C1.24615 4.86597 4.86519 1.24712 9.34616 1.24712Z"
                    fill="black"
                  />
                </svg>
              </button>
              <button className="hover:text-gray-300 cursor-pointer transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="25"
                  viewBox="0 0 19 25"
                  fill="none"
                  className="xl:w-6 xl:h-6"
                >
                  <path
                    d="M8.51575 23.9408C7.74025 22.6105 6.61764 21.1667 5.45275 19.6674C2.83402 16.2982 0 12.6531 0 8.93212C0 6.46653 1.01035 4.23223 2.64268 2.61632C4.27503 1.00034 6.53069 0 9.02209 0C11.5125 0 13.7693 1.00027 15.4015 2.61632C17.0338 4.2324 18.0442 6.46556 18.0442 8.93212C18.0442 12.6541 15.2114 16.2979 12.5927 19.6674C11.4277 21.1667 10.3051 22.6103 9.52966 23.9408C9.36929 24.2175 9.01188 24.3127 8.73239 24.154C8.6396 24.1007 8.56629 24.0269 8.51703 23.9408H8.51575ZM9.02173 4.86551C10.1558 4.86551 11.1833 5.32142 11.9269 6.05745L11.9578 6.09033C12.6829 6.82409 13.1308 7.82774 13.1308 8.93359C13.1308 10.0563 12.6703 11.0736 11.9269 11.8098C11.1834 12.5459 10.1559 13.0017 9.02172 13.0017C7.88997 13.0017 6.86244 12.5458 6.11903 11.8098C5.37329 11.0737 4.91282 10.0565 4.91282 8.93359C4.91282 7.81313 5.37332 6.79585 6.11676 6.05985C6.86019 5.32155 7.88756 4.86551 9.02173 4.86551ZM11.0974 6.87851C10.567 6.35343 9.83276 6.02795 9.02173 6.02795C8.2107 6.02795 7.47645 6.35343 6.94605 6.87851C6.41454 7.40359 6.08693 8.13054 6.08693 8.93349C6.08693 9.73643 6.41568 10.4634 6.94605 10.9885C7.47642 11.5147 8.2107 11.839 9.02173 11.839C9.83276 11.839 10.567 11.5135 11.0974 10.9885C11.6278 10.4634 11.9565 9.73643 11.9565 8.93349C11.9565 8.14303 11.6392 7.42629 11.1237 6.90348L11.0963 6.87853L11.0974 6.87851ZM6.37778 18.9609C7.33657 20.1948 8.26673 21.3912 9.02168 22.5479C9.77658 21.3911 10.7067 20.1935 11.6666 18.9597C14.166 15.7446 16.8705 12.265 16.8705 8.93329C16.8705 6.78759 15.9919 4.84502 14.5726 3.43863C13.1534 2.03351 11.19 1.16366 9.02263 1.16366C6.85527 1.16366 4.89318 2.03351 3.47262 3.43863C2.05334 4.84376 1.17474 6.78754 1.17474 8.93329C1.17474 12.2662 3.87924 15.7446 6.37871 18.9609H6.37778Z"
                    fill="black"
                  />
                </svg>
              </button>
            </div>

            {/* Navbar Contact Button - Visible only on XL+ */}
            <button className="white-nav-btn-hover hidden xl:flex bg-black text-white px-4 py-2 rounded-lg transition-all duration-500 font-medium items-center gap-4.5 cursor-pointer text-sm md:text-[1.25rem] xl:text-[1rem] 2xl:text-[1.25rem]">
              CONTACT US
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 17 17"
                fill="none"
                className="xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z"
                  fill="currentColor"
                />
              </svg>
            </button>

            {/* Hamburger Button - Visible below XL */}
            <button
              className="xl:hidden text-black"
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
          </div>
        </nav>

        {/* Mobile Menu Overlay - Full Width & Full Height */}
        {isMobileMenuOpen && (
          <div className="pt-95">
            <div className="fixed pt-15 inset-0 z-20 bg-white flex flex-col items-center justify-center text-center">
              <div className="flex flex-col gap-8 text-black text-xl font-medium">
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
                <a href="#legal" onClick={() => setIsMobileMenuOpen(false)}>
                  Legal
                </a>

                {/* Contact Us inside Hamburger */}
                <button className="white-nav-btn-hover flex bg-black text-white px-4 py-2 rounded-lg transition-all duration-500 font-medium items-center gap-4.5 cursor-pointer text-sm md:text-[1.25rem] xl:text-[1rem] 2xl:text-[1.25rem]">
                  CONTACT US
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 17 17"
                    fill="none"
                    className="w-3 h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4"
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
    </div>
  )
}

export default WhiteHeader

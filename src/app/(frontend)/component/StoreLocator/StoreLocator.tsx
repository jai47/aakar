import { MapPin, Phone, ChevronDown } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState, useMemo } from 'react'

const storeLocatorData = [
  {
    name: 'Kaff Kitchen Appliances & Hardware Brand Store',
    address: {
      line1: 'GROUND FLOOR, UNIT NO ANCHOR 2, City Emporium, 143 A INDUSTRIAL AREA PHASE 1',
      state: 'Chandigarh',
      city: 'Chandigarh',
      pinCode: '160002',
    },
    phone: '9051317265',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'Kaff Kitchen Appliances Brand Store',
    address: {
      line1: '318, 3rd Floor, SS Plaza, Sector-47, Opp. Hotel Hilton Garden Inn',
      state: 'Haryana',
      city: 'Gurgaon',
      pinCode: '122002',
    },
    phone: '9910990140',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'Chandgi Ram & Company ( KAFF Exclusive Gallery)',
    address: {
      line1: 'C 12, SECTOR 18, NOIDA, Gautam Buddha Nagar',
      state: 'Uttar Pradesh',
      city: 'Noida',
      pinCode: '201301',
    },
    phone: '9971433440',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'KAFF Kitchen Appliances Brand Store (Kohinoor Lifestyle)- Mahim West',
    address: {
      line1: '109, Dimple Bldg, L J Road, Nr Victoria Church',
      state: 'Maharashtra',
      city: 'Mahim West',
      pinCode: '400016',
    },
    phone: '9167773171',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'Kaff Exclusive Brand Store',
    address: {
      line1:
        'Shop No 2, Sri Rama Complex, Near New Vision College, Chaitanya Nagar Colony, By Pass Road',
      state: 'Telangana',
      city: 'Khammam',
      pinCode: '507001',
    },
    phone: '9133022004',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'KAFF Kitchen Appliances Brand Store (S V R Enterprises)- Sainikpuri',
    address: {
      line1: 'House No 37 & 72/9, Neredmet Cross Roads',
      state: 'Telangana',
      city: 'Hyderabad',
      pinCode: '500091',
    },
    phone: '9441998768',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'KAFF Kitchen Appliances Brand Store (S V R Enterprises)- Sainikpuri',
    address: {
      line1: 'House No 37 & 72/9, Neredmet Cross Roads',
      state: 'Telangana',
      city: 'Banglore',
      pinCode: '500091',
    },
    phone: '9441998768',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'KAFF Kitchen Appliances Brand Store (S V R Enterprises)- Sainikpuri',
    address: {
      line1: 'House No 37 & 72/9, Neredmet Cross Roads',
      state: 'Telangana',
      city: 'Banglore',
      pinCode: '500091',
    },
    phone: '9441998768',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'KAFF Kitchen Appliances Brand Store (S V R Enterprises)- Sainikpuri',
    address: {
      line1: 'House No 37 & 72/9, Neredmet Cross Roads',
      state: 'Telangana',
      city: 'Banglore',
      pinCode: '500091',
    },
    phone: '9441998768',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'Kaff Brand Store - Mohali',
    address: {
      line1: 'Plot No 234, Phase 9, Industrial Area',
      state: 'Punjab',
      city: 'Mohali',
      pinCode: '160062',
    },
    phone: '9876543210',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'Kaff Experience Center - Bangalore',
    address: {
      line1: '12th Main Rd, HAL 2nd Stage, Indiranagar',
      state: 'Karnataka',
      city: 'Bangalore',
      pinCode: '560038',
    },
    phone: '8012345678',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'Kaff Gallery - Pune',
    address: {
      line1: 'Senapati Bapat Rd, Near Chaturshringi Temple',
      state: 'Maharashtra',
      city: 'Pune',
      pinCode: '411016',
    },
    phone: '2098765432',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
  {
    name: 'Kaff Boutique - Chennai',
    address: {
      line1: 'Old No 45, New No 82, G N Chetty Rd, T. Nagar',
      state: 'Tamil Nadu',
      city: 'Chennai',
      pinCode: '600017',
    },
    phone: '4455667788',
    map: 'https://maps.app.goo.gl/23mH2QmEDFQjr1fr8',
  },
]

const StoreLocator = () => {
  const [selectedState, setSelectedState] = useState('Select State')
  const [selectedCity, setSelectedCity] = useState('Select City')
  const [filteredStores, setFilteredStores] = useState(storeLocatorData)
  const [visibleCount, setVisibleCount] = useState(6)

  const states = useMemo(() => {
    const uniqueStates = [...new Set(storeLocatorData.map((s) => s.address.state))].sort()
    return ['Select State', ...uniqueStates]
  }, [])

  const cities = useMemo(() => {
    if (selectedState === 'Select State') return ['Select City']
    const stateCities = storeLocatorData
      .filter((s) => s.address.state === selectedState)
      .map((s) => s.address.city)
    const uniqueCities = [...new Set(stateCities)].sort()
    return ['Select City', ...uniqueCities]
  }, [selectedState])

  const handleSearch = () => {
    let result = storeLocatorData
    if (selectedState !== 'Select State') {
      result = result.filter((s) => s.address.state === selectedState)
    }
    if (selectedCity !== 'Select City') {
      result = result.filter((s) => s.address.city === selectedCity)
    }
    setFilteredStores(result)
    setVisibleCount(6) // Reset visible count on search
  }

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedState(e.target.value)
    setSelectedCity('Select City')
  }

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 3)
  }

  const displayedStores = useMemo(() => {
    return filteredStores.slice(0, visibleCount)
  }, [filteredStores, visibleCount])

  return (
    <div className="w-full pt-24 lg:pt-32 pb-8 font-acumin bg-gray-50/30 overflow-x-hidden">
      <div className="mb-12 bg-gray-100/50 min-h-[300px] lg:h-[40vh] flex flex-col items-center">
        <div className="w-[90%] flex flex-col h-full">
          {/* Breadcrums */}
          <div className="flex items-center text-sm text-gray-500 py-6 lg:py-8 self-start">
            <Link href="/">
              <span>
                <Image src="/HomeIcon.png" alt="Home Icon" width={26} height={26} />
              </span>
            </Link>
            <span className="px-1">
              <svg
                className="w-5 h-5 text-[#6E6E6E]"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                  d="m9 5 7 7-7 7"
                />
              </svg>
            </span>
            <span className="text-[1rem] md:text-[1.125rem] text-[#000000]">Store Locator</span>
          </div>

          <div className="flex-grow flex flex-col justify-center">
            <h1 className="text-3xl md:text-[40px] font-bold mb-8 text-black text-center lg:text-left">
              Find a VM Clinic
            </h1>
            <div className="max-w-4xl flex flex-col lg:flex-row flex-wrap gap-4 items-center rounded-lg w-full lg:w-full mx-auto lg:mx-0">
              <div className="relative w-full md:min-w-[240px] flex-1">
                <select
                  value={selectedState}
                  onChange={handleStateChange}
                  className="w-full appearance-none bg-white border border-gray-300 rounded-md py-3 px-4 pr-10 text-gray-700 outline-none"
                >
                  {states.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 w-5 h-5" />
              </div>

              <div className="relative w-full md:min-w-[240px] flex-1">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-300 rounded-md py-3 px-4 pr-10 text-gray-700 outline-none"
                >
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 w-5 h-5" />
              </div>

              <button
                onClick={handleSearch}
                className="w-full lg:w-auto bg-black text-white px-10 py-3 rounded-md font-bold hover:bg-black/90 transition-colors"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center items-center px-4 md:px-0">
        <div className="w-full md:w-[90%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 py-6 md:py-10">
          {displayedStores.length > 0 ? (
            displayedStores.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 md:p-8 rounded-xl border border-gray-200 flex flex-col h-full shadow-sm"
              >
                <h2 className="text-black text-xl md:text-[22px] font-bold mb-6 leading-tight min-h-[3rem] md:min-h-[3.5rem]">
                  {item.name}
                </h2>

                <div className="space-y-4 mb-8 flex-grow text-gray-700">
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 shrink-0 mt-1 " />
                    <p className="text-base md:text-[17px] leading-relaxed">
                      {item.address.line1 +
                        ', ' +
                        item.address.city +
                        ', ' +
                        item.address.state +
                        ', ' +
                        item.address.pinCode}
                    </p>
                  </div>
                  <div className="flex gap-4 items-center">
                    <Phone className="w-5 h-5 md:w-6 md:h-6 shrink-0" />
                    <p className="text-base md:text-[17px]">{item.phone}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full justify-between">
                  <Link
                    href={item.map}
                    target="_blank"
                    className="flex-1 text-center py-2 px-6 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center"
                  >
                    Map
                  </Link>
                  <button className="flex-[2] px-6 py-2 flex justify-center items-center bg-black text-white rounded-lg transition-all gap-2 cursor-pointer text-base hover:bg-white hover:text-black border border-black">
                    Request a Call Back
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-xl text-gray-500">No dealers found matching your selection.</p>
              <button
                onClick={() => {
                  setSelectedState('Select State')
                  setSelectedCity('Select City')
                  setFilteredStores(storeLocatorData)
                  setVisibleCount(3)
                }}
                className="mt-4 text-black underline font-bold"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {visibleCount < filteredStores.length && (
        <div className="flex justify-center mb-16 px-4">
          <button
            onClick={handleLoadMore}
            className="w-full sm:w-auto bg-[#2D3131] text-white px-12 py-3 rounded-sm font-semibold hover:bg-[#1E2121] transition-colors uppercase text-sm tracking-wider"
          >
            Load More
          </button>
        </div>
      )}

      <div className="w-full flex justify-center items-center px-4 md:px-0">
        <div className="w-full md:w-[90%] bg-black text-white rounded-[20px] md:rounded-[40px] p-10 md:p-16 lg:p-24 flex flex-col lg:flex-row justify-around items-center gap-10">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-4">Do you need help?</h2>
          </div>
          <div className="w-full lg:w-auto text-center lg:text-left">
            <p className="text-lg md:text-[22px] mb-8 text-gray-300">
              Contact us using your preferred method
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start">
              <Link
                href="/contact"
                className="bg-white text-black px-10 py-4 rounded-md font-bold min-w-[180px] text-center hover:bg-gray-100 transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="#"
                className="border border-white text-white px-10 py-4 rounded-md font-bold min-w-[180px] text-center hover:bg-white/10 transition-colors"
              >
                Find a Reseller
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoreLocator

'use client';


const White = () => {
  const papers = [
    {
      title: 'Effectiveness and Safety of The Cosmetic Product "V-tech Serum" of Vm Corporation',
    },
    {
      title: 'Effectiveness and Safety of The Cosmetic Product "v-tech System" of Vm Corporation',
    },
    {
      title: 'Effectiveness and Safety of A Galenic Preparation Based on Syntetic Exosomes Enriched',
    },
    {
      title: 'Description Of The Production Technique Of Synthetic Exosomes Using "Superexoformation"',
    },
  ];

  return (
    <section className="relative max-w-full container-bottom container bg-white overflow-hidden">
      {/* Container with responsive padding */}
      <div className="">
        <div className="">

          {/* Heading */}
          <h2 className="text-[1.85rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem] 2xl:text-[6rem] text-[#000000] font-medium leading-[6.6rem] pb-[1rem] md:pb-[4rem]">
            White Paper
          </h2>

          {/* Grid of Papers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 lg:gap-x-12 xl:gap-x-16 2xl:gap-x-10 gap-y-12 sm:gap-y-16 md:gap-y-18 lg:gap-y-20 xl:gap-y-18">
            {papers.map((paper, index) => (
              <div key={index} className="space-y-4 sm:space-y-4 md:space-y-4 lg:space-y-6">
                <a href="#">
                  <h3 className="text-[1rem] sm:text-[1rem] md:text-[1.125rem] lg:text-[1.125rem] xl:text-[1.8rem] 2xl:text-[1.5rem] font-medium text-[#000000] leading-tight lg:leading-7 xl:leading-[2.625rem] w-full max-w-none lg:max-w-[80%] xl:max-w-[43.5rem]">
                    <span className="block md:inline">
                      {paper.title}
                    </span>
                  </h3>

                  {/* Learn More Link */}
                  <div className="pt-5 group inline-flex items-center gap-2 text-[1rem] md:text-[1rem] xl:text-[1.25rem] 2xl:text-[1.25rem] font-medium text-[#000000] transition-colors duration-300 underline decoration-1"
                  >
                    LEARN MORE
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 17 17" fill="none" className="w-3 h-3 lg:w-3 lg:h-3 ml-2 xl:w-3.5 xl:h-3.5 2xl:w-4.5 2xl:h-4.5">
                      <path fillRule="evenodd" clipRule="evenodd" d="M14.9288 3.53534L1.46423 17L2.56016e-07 15.5358L13.4646 2.0711L1.46433 2.0711L1.46433 -1.65132e-06L17 1.06503e-06L17 15.5358L14.9289 15.5358L14.9288 3.53534Z" fill="black" />
                    </svg>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default White;

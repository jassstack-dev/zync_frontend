import React from 'react'
import brandAmbassder from "../../../src/assets/images/brandAmbassder.png"


const PromoBanner = () => {
  return (
    <section className="relative w-full bg-[#f4f4f4] border-y border-zinc-200/80 overflow-hidden select-none">
      {/* Subtle Light Editorial Watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="text-[120px] sm:text-[180px] md:text-[230px] font-black tracking-[0.22em] text-black/[0.03] uppercase leading-none">
          ZYNQ
        </span>
      </div>

      <a
        href="#zynq-bestsellers"
        className="group relative z-10 max-w-7xl mx-auto px-6 md:px-14 grid grid-cols-1 md:grid-cols-12 items-center min-h-[300px] md:min-h-[360px] pt-8 md:pt-0"
      >
        {/* Left: Clean Editorial Headline */}
        <div className="md:col-span-5 text-center md:text-right md:pr-6 space-y-2">
          <span className="inline-block text-[10px] font-semibold tracking-[0.24em] text-[#c87d65] uppercase">
            ZYNQ SEASON EDIT
          </span>
          <h2 className="text-black text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.05] tracking-[-0.02em] uppercase">
            LAST FEW
            <span className="block font-medium">BESTSELLERS</span>
            <span className="block font-normal">LEFT</span>
          </h2>
        </div>

        {/* Center: Model Image */}
        <div className="md:col-span-4 h-[310px] sm:h-[340px] md:h-[380px] flex items-end justify-center self-end order-last md:order-none relative overflow-hidden">
  <img
    src={brandAmbassder}
    alt="ZYNQ Bestsellers"
    className="w-[250px] sm:w-[270px] md:w-[290px] h-full object-cover object-[50%_15%] mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-500"
  />
</div>

        {/* Right: Offer Callout & CTA */}
        <div className="md:col-span-3 flex flex-col items-center md:items-start md:pl-6 text-center md:text-left my-6 md:my-0">
          <span className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase mb-1">
            LIMITED STOCK
          </span>
          <p className="text-black text-3xl sm:text-4xl lg:text-[40px] font-bold leading-none tracking-[-0.02em] uppercase">
            UP TO 30% OFF
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-black uppercase border-b border-black pb-1 group-hover:text-[#c87d65] group-hover:border-[#c87d65] transition-colors">
            <span>SHOP NOW</span>
            <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1">
              &rsaquo;
            </span>
          </span>
        </div>
      </a>
    </section>
  )
}

export default PromoBanner
import React, { useEffect, useState } from 'react'

const collections = [
  {
    id: 1,
    titleLine1: 'HAND',
    titleLine2: 'EMBROIDERED',
    subLine1: 'TEXTURE THAT DOES',
    subLine2: 'THE TALKING.',
    image:
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop',
    href: '#hand-embroidered',
  },
  {
    id: 2,
    titleLine1: 'JACQUARD',
    titleLine2: 'SHIRTS',
    subLine1: 'WOVEN PATTERNS.',
    subLine2: 'RICH TEXTURE.',
    image:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop',
    href: '#jacquard-shirts',
  },
  {
    id: 3,
    titleLine1: 'STRIPED',
    titleLine2: 'SHIRTS',
    subLine1: 'TIMELESS LINES,',
    subLine2: 'ALWAYS IN STYLE.',
    image:
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1000&auto=format&fit=crop',
    href: '#striped-shirts',
  },
  {
    id: 4,
    titleLine1: 'LINEN',
    titleLine2: 'RESORT',
    subLine1: 'BREATHABLE WEAVES.',
    subLine2: 'EFFORTLESS DRAPE.',
    image:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
    href: '#linen-resort',
  },
  {
    id: 5,
    titleLine1: 'OVERSIZED',
    titleLine2: 'STREET TEES',
    subLine1: 'HEAVYWEIGHT COTTON.',
    subLine2: 'RELAXED SILHOUETTE.',
    image:
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
    href: '#oversized-tees',
  },
  {
    id: 6,
    titleLine1: 'BAGGY',
    titleLine2: 'DENIMS',
    subLine1: 'VINTAGE WASHES.',
    subLine2: 'BUILT FOR MOVEMENT.',
    image:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1000&auto=format&fit=crop',
    href: '#baggy-denims',
  },
  {
    id: 7,
    titleLine1: 'CROCHET',
    titleLine2: 'KNITS',
    subLine1: 'OPEN-WEAVE CRAFT.',
    subLine2: 'SUMMER LAYERING.',
    image:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop',
    href: '#crochet-knits',
  },
  {
    id: 8,
    titleLine1: 'UTILITY',
    titleLine2: 'CARGOS',
    subLine1: 'MULTI-POCKET EDGE.',
    subLine2: 'RUGGED PRECISION.',
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop',
    href: '#utility-cargos',
  },
  {
    id: 9,
    titleLine1: 'CUBAN',
    titleLine2: 'COLLARS',
    subLine1: 'RETRO NECKLINES.',
    subLine2: 'MODERN ATTITUDE.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
    href: '#cuban-collars',
  },
  {
    id: 10,
    titleLine1: 'SUEDE',
    titleLine2: 'OVERSHIRTS',
    subLine1: 'SOFT MATTE FINISH.',
    subLine2: 'ELEVATED LAYERS.',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1000&auto=format&fit=crop',
    href: '#suede-overshirts',
  },
  {
    id: 11,
    titleLine1: 'KOREAN',
    titleLine2: 'TROUSERS',
    subLine1: 'PLEATED TAILORING.',
    subLine2: 'CLEAN FALL.',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
    href: '#korean-trousers',
  },
  {
    id: 12,
    titleLine1: 'HEAVYWEIGHT',
    titleLine2: 'HOODIES',
    subLine1: '400 GSM FLEECE.',
    subLine2: 'ALL-DAY STRUCTURE.',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
    href: '#heavyweight-hoodies',
  },
  {
    id: 13,
    titleLine1: 'VARSITY',
    titleLine2: 'JACKETS',
    subLine1: 'COLLEGIATE ROOTS.',
    subLine2: 'BOLD CONTRAST.',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    href: '#varsity-jackets',
  },
  {
    id: 14,
    titleLine1: 'CO-ORD',
    titleLine2: 'SETS',
    subLine1: 'MATCHED PRECISION.',
    subLine2: 'ZERO EFFORT.',
    image:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000&auto=format&fit=crop',
    href: '#coord-sets',
  },
  {
    id: 15,
    titleLine1: 'MONOCHROME',
    titleLine2: 'EDIT',
    subLine1: 'BLACK & WHITE.',
    subLine2: 'PURE MINIMALISM.',
    image:
      'https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1000&auto=format&fit=crop',
    href: '#monochrome-edit',
  },
  {
    id: 16,
    titleLine1: 'POLO',
    titleLine2: 'KNITS',
    subLine1: 'SMART CASUAL.',
    subLine2: 'REFINED COMFORT.',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
    href: '#polo-knits',
  },
  {
    id: 17,
    titleLine1: 'ACID WASH',
    titleLine2: 'DENIM',
    subLine1: 'DISTRESSED CHARM.',
    subLine2: 'STREET READY.',
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop',
    href: '#acid-wash-denim',
  },
  {
    id: 18,
    titleLine1: 'BOXY',
    titleLine2: 'SHACKETS',
    subLine1: 'SHIRT MEETS JACKET.',
    subLine2: 'TRANSITIONAL FIT.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
    href: '#boxy-shackets',
  },
  {
    id: 19,
    titleLine1: 'WAFFLE',
    titleLine2: 'TEXTURES',
    subLine1: 'THERMAL KNIT.',
    subLine2: 'TACTILE DETAIL.',
    image:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop',
    href: '#waffle-textures',
  },
  {
    id: 20,
    titleLine1: 'AFTER',
    titleLine2: 'HOURS',
    subLine1: 'MIDNIGHT TAILORING.',
    subLine2: 'SHARP SILHOUETTES.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop',
    href: '#after-hours',
  },
]



const FeaturedCollections = () => {

  const [isActiveIndex, setisActiveIndex] = useState(0)
const [isPaused, setisPaused] = useState(false)

const totalCollection = collections.length

const nextcollection = ()=>{
  setisActiveIndex((prev)=> (prev+1)% totalCollection)
}

const prevCollection = ()=>{
  setisActiveIndex((prev)=>(prev-1 + totalCollection)% totalCollection)
}

useEffect(()=>{
  if(isPaused) return
  const timer = setInterval(()=>{
    nextcollection()
  },3500)

  return ()=>clearInterval(timer)
}, [isPaused])

const cardWidth = window.innerWidth < 640
  ? window.innerWidth
  : window.innerWidth < 768
    ? window.innerWidth / 2
    : window.innerWidth / 3

const translateDistance = isActiveIndex * cardWidth





  return (
    <section className="relative w-full bg-white overflow-hidden select-none">
      {/* Left Navigation Arrow Button */}
      <button
        type="button"
        onClick={prevCollection}
        aria-label="Previous"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 flex items-center justify-center text-white/90 hover:text-white transition cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Right Navigation Arrow Button */}
      <button
        type="button"
        onClick={nextcollection}
        aria-label="Next"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 flex items-center justify-center text-white/90 hover:text-white transition cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* 3-Column Split Editorial Showcase */}
      <div className="w-full overflow-hidden">
  <div
    style={{
      transform: `translateX(-${translateDistance}px)`,
    }}
    className="flex w-max transition-transform duration-700 ease-in-out "
  >
    {collections.map((item) => (
      <a
        key={item.id}
        href={item.href}
        onMouseEnter={() => setisPaused(true)}
        onMouseLeave={() => setisPaused(false)}
        className="group relative shrink-0 w-screen sm:w-[50vw] md:w-[33.3333vw] h-[480px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-zinc-900 block"
      >
        {/* Background Model Image */}
        <img
          src={item.image}
          alt={`${item.titleLine1} ${item.titleLine2}`}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Subtle Center-to-Bottom Gradient for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />

        {/* Overlay Typography Row */}
        <div className="absolute inset-x-0 top-[56%] -translate-y-1/2 px-5 lg:px-7 flex items-end justify-between gap-3 text-white z-10">
          {/* Left Bold Title */}
          <h3 className="text-xl sm:text-2xl xl:text-[26px] font-bold leading-[1.05] tracking-[0.02em] uppercase drop-shadow-sm">
            <span className="block">{item.titleLine1}</span>
            <span className="block">{item.titleLine2}</span>
          </h3>

          {/* Right Subtitle Tagline */}
          <p className="text-[10px] sm:text-[11px] font-medium leading-[1.3] tracking-[0.06em] uppercase text-right text-white/95 shrink-0 drop-shadow-sm">
            <span className="block">{item.subLine1}</span>
            <span className="block">{item.subLine2}</span>
          </p>
        </div>
      </a>
    ))}
  </div>
</div>
    </section>
  )
}

export default FeaturedCollections
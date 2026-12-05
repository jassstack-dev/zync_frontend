

import React, { useEffect, useState } from 'react'

// ...keep your `banners` array here...

const banners = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1887&auto=format&fit=crop',
    alt: 'Hoodies and Chillout Collection',
    heading: 'HOODIES & CHILLOUT',
    description: 'Heavyweight fleece hoodies and relaxed street layers built for everyday comfort and bold movement.',
    cta: 'SHOP NOW',
    href: '#hoodies',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1887&auto=format&fit=crop',
    alt: 'Urban Outerwear Drop',
    heading: 'URBAN OUTERWEAR',
    description: 'Structured jackets and windbreakers engineered with sharp silhouettes for late-night city runs.',
    cta: 'EXPLORE DROP',
    href: '#outerwear',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1888&auto=format&fit=crop',
    alt: 'Core Essentials',
    heading: 'CORE ESSENTIALS',
    description: 'Clean monochrome staples and breathable knits designed to anchor your daily rotation.',
    cta: 'VIEW COLLECTION',
    href: '#essentials',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1770&auto=format&fit=crop',
    alt: 'Graphic Tees Edit',
    heading: 'GRAPHIC TEES EDIT',
    description: 'Oversized cotton tees with high-density prints inspired by underground culture.',
    cta: 'SHOP TEES',
    href: '#tees',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1887&auto=format&fit=crop',
    alt: 'Nightfall Capsule',
    heading: 'NIGHTFALL CAPSULE',
    description: 'Dark-toned utility pieces crafted for clean contrast and all-day structure.',
    cta: 'DISCOVER MORE',
    href: '#nightfall',
  },
]

const ProductBanner = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const totalSlides = banners.length

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  useEffect(() => {
    if (isPaused) return

    const timer = setInterval(() => {
      nextSlide()
    }, 3500)

    return () => clearInterval(timer)
  }, [isPaused, totalSlides])

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#070708]"
    >
      {/* Sliding Track */}
      <div
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        className="flex w-full transition-transform duration-700 ease-in-out"
      >
        {banners.map((item) => (
          <div
            key={item.id}
            className="relative shrink-0 w-full h-[75vh] min-h-[440px] md:h-[85vh] md:min-h-[520px] overflow-hidden bg-[#111112]"
          >
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover object-top block"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/5" />
            <div className="absolute bottom-8 left-6 right-6 md:bottom-12 md:left-12 md:right-auto max-w-[540px] text-white z-10">
              <h2 className="text-2xl md:text-4xl font-bold tracking-[0.1em] md:tracking-[0.14em] uppercase mb-3">
                {item.heading}
              </h2>
              <p className="text-[13px] md:text-sm leading-relaxed text-zinc-200 mb-6">
                {item.description}
              </p>
              <a
                href={item.href}
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-white text-[#070708] text-xs font-semibold tracking-[0.14em] uppercase rounded hover:bg-zinc-200 hover:-translate-y-0.5 transition"
              >
                <span>{item.cta}</span>
                <span className="text-base leading-none">&rsaquo;</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Prev / Next Buttons */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/80 transition absolute left-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
      >
        &lsaquo;
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/80 transition absolute right-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
      >
        &rsaquo;
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-5 right-6 md:bottom-8 md:right-12 flex items-center gap-2 z-20">
        {banners.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              activeIndex === index ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductBanner
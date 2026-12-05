import React, { useEffect, useRef, useState } from "react";

const categories = [
  {
    id: 1,
    name: "T-SHIRTS",
    image:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=900&auto=format&fit=crop",
    href: "#t-shirts",
  },
  {
    id: 2,
    name: "JEANS",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=900&auto=format&fit=crop",
    href: "#jeans",
  },
  {
    id: 3,
    name: "SWEATERS",
    image:
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=900&auto=format&fit=crop",
    href: "#sweaters",
  },
  {
    id: 4,
    name: "JACKETS",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=900&auto=format&fit=crop",
    href: "#jackets",
  },
  {
    id: 5,
    name: "SHIRTS",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=900&auto=format&fit=crop",
    href: "#shirts",
  },
  {
    id: 6,
    name: "HOODIES",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=900&auto=format&fit=crop",
    href: "#hoodies",
  },
  {
    id: 7,
    name: "TROUSERS",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=900&auto=format&fit=crop",
    href: "#trousers",
  },
  {
    id: 8,
    name: "CARGOS",
    image:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=900&auto=format&fit=crop",
    href: "#cargos",
  },
  {
    id: 9,
    name: "POLOS",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=900&auto=format&fit=crop",
    href: "#polos",
  },
  {
    id: 10,
    name: "OVERSHIRTS",
    image:
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=900&auto=format&fit=crop",
    href: "#overshirts",
  },
  {
    id: 11,
    name: "CO-ORD SETS",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=900&auto=format&fit=crop",
    href: "#coord-sets",
  },
  {
    id: 12,
    name: "SHORTS",
    image:
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=900&auto=format&fit=crop",
    href: "#shorts",
  },
  {
    id: 13,
    name: "BLAZERS",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=900&auto=format&fit=crop",
    href: "#blazers",
  },
  {
    id: 14,
    name: "SWEATSHIRTS",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop",
    href: "#sweatshirts",
  },
  {
    id: 15,
    name: "ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=900&auto=format&fit=crop",
    href: "#accessories",
  },
  {
    id: 16,
    name: "FOOTWEAR",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=900&auto=format&fit=crop",
    href: "#footwear",
  },
  {
    id: 17,
    name: "ACTIVEWEAR",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=900&auto=format&fit=crop",
    href: "#activewear",
  },
];

const totalCategory = categories.length;

const ShopByCategory = () => {
  const [isActive, setIsActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [stepDistance, setStepDistance] = useState(312);

  const trackRef = useRef(null);
  const firstItemRef = useRef(null);

  useEffect(() => {
    const updateStep = () => {
      if (!trackRef.current || !firstItemRef.current) return;
      const itemWidth = firstItemRef.current.getBoundingClientRect().width;
      const computedStyle = window.getComputedStyle(trackRef.current);
      const gap = parseFloat(computedStyle.columnGap || computedStyle.gap || "0");
      setStepDistance(itemWidth + gap);
    };

    updateStep();
    window.addEventListener("resize", updateStep);
    return () => window.removeEventListener("resize", updateStep);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setIsActive((prev) => (prev + 1) % totalCategory);
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const translateValue = isActive * stepDistance;

  return (
    <section className="relative w-full bg-white py-12 md:py-16 px-6 md:px-14">
      {/* Heading & Accent Divider */}
      <div className="mb-12 md:mb-16">
        <h2 className="text-black text-3xl md:text-4xl leading-[1.08] tracking-tight uppercase">
          <span className="block font-light">SHOP BY</span>
          <span className="block font-bold">CATEGORY</span>
        </h2>
        <div className="w-64 md:w-80 h-[1.5px] bg-[#c87d65] mt-4" />
      </div>

      {/* Viewport Wrapper */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="w-full overflow-hidden pb-6"
      >
        {/* Sliding Track */}
        <div
          ref={trackRef}
          style={{
            transform: `translateX(-${translateValue}px)`,
          }}
          className="flex w-max items-start gap-10 md:gap-14 transition-transform duration-700 ease-in-out"
        >
          {categories.map((category, index) => (
            <a
              key={category.id}
              ref={index === 0 ? firstItemRef : null}
              href={category.href}
              className="group shrink-0 w-48 sm:w-56 md:w-64 flex flex-col items-center text-center"
            >
              <h3 className="text-black text-base md:text-lg font-medium tracking-[0.04em] uppercase mb-6 group-hover:opacity-70 transition">
                {category.name}
              </h3>
              <div className="w-full h-56 sm:h-64 md:h-72 flex items-center justify-center overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  onError={(e) => {
                    console.log("Image failed:", category.name, category.image);
                  }}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom-Right Floating Stores Badge */}
      <a
        href="#stores"
        className="fixed bottom-5 right-5 z-40 w-16 h-16 bg-white border border-zinc-200/80 rounded-lg shadow-md flex flex-col items-center justify-center gap-1 text-zinc-700 hover:text-black hover:shadow-lg transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <path d="M3 9l1.5-5h15L21 9" />
          <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
          <path d="M5 11v9h14v-9" />
        </svg>
        <span className="text-[11px] font-medium">Stores</span>
      </a>
    </section>
  );
};

export default ShopByCategory;
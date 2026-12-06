import ProductSkeleton from "./ProductSkeleton";
import Pagination from "../components/Pagination";
import { productHook } from "../hooks/ProductsHook";
import { useSelector } from "react-redux";
import { useState } from "react";




const Products = () => {



  
    const {
    totalPage,
    products,
    data,
    isLoading,
    error,
    isError,
    isFetching,
    currentPage,
    setcurrentPage,
    isLoadingData,
    setIsLoadingData,
    uniqueCategories,
    selectCategory, setSelectCategory
  } = productHook()

  console.log('total product is --->', totalPage)

  const {searchData} = useSelector((store)=> store.search)
  console.log('SEARCH DATA FROM PRODUCTS', searchData)

 const displayProducts = searchData
  ? searchData.product || []
  : products || [];
  console.log('product length-->', searchData?.product?.length)


  



  return (
    <section className="w-full bg-white py-10 md:py-16 px-4 sm:px-6 lg:px-0 select-none">
      <div className="w-full">
        {/* Sticky Header */}
        <div className="sticky top-16 md:top-[72px] z-30 bg-white pt-3 pb-1 mb-7 md:mb-9">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4 px-1 lg:px-4">
            <div>
              <span className="block text-[11px] font-semibold tracking-[0.22em] text-[#c87d65] uppercase mb-1">
                ZYNQ CURATED EDIT
              </span>
              <h2 className="text-black text-3xl md:text-4xl font-bold tracking-tight uppercase">
                TRENDING
              </h2>
            </div>

            <p className="text-xs tracking-[0.12em] text-zinc-500 uppercase">
              {displayProducts.length} STYLES AVAILABLE
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-6 sm:gap-8 overflow-x-auto border-b border-zinc-200 px-1 lg:px-4">
            {uniqueCategories.map((tab, index) => (
              <button
                key={tab}
                onClick={()=>{setSelectCategory(tab),
                   setcurrentPage(1);
                }}
                
                type="button"
                className={`shrink-0 text-xs tracking-[0.08em] uppercase pb-3 border-b-2 transition cursor-pointer ${
                  selectCategory === tab
                    ? "text-black font-semibold border-black"
                    : "text-zinc-500 font-medium border-transparent hover:text-black"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product Showcase Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3.5 sm:gap-x-5 lg:gap-x-6 gap-y-7 sm:gap-y-10 lg:gap-y-14 px-0 lg:px-10">
          {isLoading
            ? Array.from({ length: 8 }).map((_, index) => (
                <ProductSkeleton key={index} />
              ))
            :  searchData !== null && displayProducts.length === 0 ? (

    <div className="col-span-full flex flex-col items-center justify-center py-20">
      <h2 className="text-lg font-semibold text-zinc-900">
        Product Not Found
      </h2>
      <p className="text-sm text-zinc-500 mt-2">
        Try searching with a different keyword.
      </p>
    </div>

  ) : (displayProducts.map((product) => (
                <div key={product._id} className="group flex flex-col">
                  {/* Image Container */}
                  <div className="relative w-full aspect-[3/4] bg-[#f2f2f2] overflow-hidden">
                    {/* Optional Top-Left Tag */}
                    {product.tag && (
                      <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-white/95 text-black text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] uppercase">
                        {product.tag}
                      </span>
                    )}

                    {/* Top-Right Wishlist Button */}
                    <button
                      type="button"
                      aria-label="Add to wishlist"
                      className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-black hover:bg-white hover:scale-105 transition cursor-pointer"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
                      </svg>
                    </button>

                    {/* Product Image */}
                    <a
                      href={product.href || "#"}
                      className="block w-full h-full"
                    >
                      <img
                        src={product.images?.[0]}
                        alt={product.title || "Product"}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    </a>

                    {/* Hover Quick-Size Strip */}
                    <div className="hidden sm:flex absolute inset-x-3 bottom-3 z-20 py-2 px-3 bg-white/95 backdrop-blur-sm items-center justify-center gap-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      {product.variants?.map((variant) => (
                        <span
                          key={variant.size}
                          className="text-[11px] font-medium text-zinc-700 hover:text-black"
                        >
                          {variant.size}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Product Meta */}
                  <div className="pt-2.5 sm:pt-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-3">
                    <div className="min-w-0">
                      <a
                        href={product.href || "#"}
                        className="text-xs sm:text-sm font-medium text-zinc-900 hover:underline underline-offset-4 line-clamp-1"
                      >
                        {product.title}
                      </a>

                      <p className="text-[10px] sm:text-[11px] tracking-[0.08em] text-zinc-400 uppercase mt-0.5">
                        {product.category}
                      </p>
                    </div>

                    <span className="text-xs sm:text-sm font-semibold text-black shrink-0">
                      {product.price?.amount} {product.price?.currency}
                    </span>
                  </div>
                </div>
              )))}
        </div>

        {/* pagination components */}
        {!searchData && (
  <Pagination
    currentPage={currentPage}
    setcurrentPage={setcurrentPage}
    totalPage={totalPage}
  />
)}
      </div>
    </section>
  );
};

export default Products;

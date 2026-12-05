import React from "react";
import { productHook } from "../hooks/ProductsHook";

const Pagination = ({currentPage, setcurrentPage, totalPage}) => {
   
    console.log('total product is ---> ', totalPage)
    console.log('current page is', currentPage)
  

    const nextPage = ()=>{
        setcurrentPage((prev)=>prev+1)
        window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
    }

    const prevPage = ()=>{
        setcurrentPage((prev)=> prev-1)
        window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
    }

  return (
    <div className="flex items-center py-10 justify-center gap-4 sm:gap-6 select-none">
      <button
        type="button"
        disabled={currentPage <=1}
        onClick={prevPage}
        className="disabled:bg-[#e8c8bc] disabled:border-[#e8c8bc] disabled:text-[#795548] px-4 sm:px-5 py-2.5 border border-zinc-300 text-black text-xs font-medium tracking-[0.14em] uppercase hover:border-black transition cursor-pointer"
      >
        Prev
      </button>

      <span className="text-xs sm:text-sm tracking-[0.12em] uppercase text-zinc-700">
        Page <span className="font-semibold text-black">{currentPage}</span> of{" "}
        <span className="font-semibold text-black">{totalPage}</span>
      </span>

      <button
        type="button"
        disabled={currentPage >= totalPage}
        onClick={nextPage}
        className="disabled:bg-[#e8c8bc] disabled:border-[#e8c8bc] disabled:text-[#795548] px-4 sm:px-5 py-2.5 border border-black bg-black text-white text-xs font-medium tracking-[0.14em] uppercase hover:bg-zinc-800 transition cursor-pointer"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;

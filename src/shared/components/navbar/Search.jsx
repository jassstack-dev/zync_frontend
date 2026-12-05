import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useRef, useState } from "react";
import { searchApi } from "../../../feature/products/apis/productApis";
import productSearchHook from "../../hooks/ProductsearchHook";
import { useDispatch } from "react-redux";
import { setSearchData } from "../../state/searchSlice";

const Search = () => {
const { isOpen,
    setIsOpen,
    containerRef,
    inputRef,
    search,
    setSearch,
    debouncing,
    data,
    isLoading,
    error,
    isFetching} = productSearchHook()

    const dispatch = useDispatch()

   

useEffect(() => {
  if (debouncing.trim()) {
    if (data) {
      dispatch(setSearchData(data));
    }
  } else {
    dispatch(setSearchData(null));
  }
}, [data, debouncing, dispatch]);



  return (
    <div ref={containerRef} className="relative flex items-center">
      {!isOpen ? (
        <button
          type="button"
          aria-label="Search"
          onClick={() => setIsOpen(true)}
          className="text-black hover:opacity-70 transition cursor-pointer p-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-[21px] h-[21px]"
          >
            <circle cx="11" cy="11" r="7.5" />
            <line x1="16.65" y1="16.65" x2="21" y2="21" />
          </svg>
        </button>
      ) : (
        <div className="flex items-center gap-2 border-b border-black/80 bg-white pb-1 w-44 sm:w-56 md:w-64 transition-all duration-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 text-zinc-500 shrink-0"
          >
            <circle cx="11" cy="11" r="7.5" />
            <line x1="16.65" y1="16.65" x2="21" y2="21" />
          </svg>

          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ZYNQ..."
            className="w-full bg-transparent text-xs sm:text-sm text-black placeholder:text-zinc-400 focus:outline-none"
          />
        </div>
      )}
    </div>
  );
};

export default Search;

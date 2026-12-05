import { useQuery } from '@tanstack/react-query'
import React, { useEffect, useRef, useState } from 'react'
import { filterApi } from '../../../feature/products/apis/productApis'



const Search = () => {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)
  const inputRef = useRef(null)

  const [search, setSearch] = useState('')
  const [debouncing, setDebouncing] = useState(null)

 useEffect(()=>{
    const timer = setTimeout(()=>{
        setDebouncing(search.trim())
    }, 350)

    return ()=> clearTimeout(timer)
 }, [search])


 


        const {data = null, isLoading, error, isFetching} = useQuery({
            queryKey: ['productFilter', search],
            queryFn: ()=>filterApi({ search }),
            enabled: Boolean(search.trim()) 
        })

        console.log(data)

   




  useEffect(() => {
    if (!isOpen) return

    inputRef.current?.focus()

    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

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
            onChange={(e)=>setSearch(e.target.value)}
            placeholder="Search ZYNQ..."
            className="w-full bg-transparent text-xs sm:text-sm text-black placeholder:text-zinc-400 focus:outline-none"
          />
        </div>
      )}
    </div>
  )
}

export default Search
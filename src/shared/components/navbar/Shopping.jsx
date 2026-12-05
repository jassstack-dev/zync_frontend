import React from 'react'

const Shopping = () => {
  return (

       <button
          type="button"
          aria-label="Bag"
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
            <path d="M5 8h14l-.8 12.5a1 1 0 0 1-1 .9H6.8a1 1 0 0 1-1-.9L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
        </button>

  )
}

export default Shopping
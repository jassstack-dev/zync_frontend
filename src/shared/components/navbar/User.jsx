import React from 'react'

const User = () => {
  return (
    <button
          type="button"
          aria-label="Account"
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
            <circle cx="12" cy="8" r="3.8" />
            <path d="M5.5 20.5a6.5 6.5 0 0 1 13 0" />
          </svg>
        </button>
  )
}

export default User
import React from 'react'

const Left = () => {
  return (
    <div className="flex items-center">
        <button
          type="button"
          aria-label="Menu"
          className="text-black hover:opacity-70 transition cursor-pointer p-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            className="w-6 h-6"
          >
            <line x1="3" y1="7" x2="21" y2="7" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="17" x2="21" y2="17" />
          </svg>
        </button>
      </div>
  )
}

export default Left
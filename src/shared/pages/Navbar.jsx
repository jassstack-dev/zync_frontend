import React from 'react'
import Left from '../components/navbar/Left'
import Center from '../components/navbar/Center'
import Search from '../components/navbar/Search'
import Shopping from '../components/navbar/Shopping'
import Wishlist from '../components/navbar/Wishlist'
import User from '../components/navbar/User'

const Navbar = () => {
  return (
    <header className="w-full h-16 md:h-20 bg-white border-b border-zinc-100 px-3.5 sm:px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
      {/* Left Hamburger Menu */}
      <div className="flex items-center">
        <Left />
      </div>

      {/* Center Brand Logo */}
      <div className="flex items-center justify-center">
        <Center />
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-2.5 sm:gap-5 md:gap-7">
        {/* Search Icon -> Click pe full-width navbar overlay */}
        <Search />

        {/* Wishlist Heart Icon (chhoti mobile screen pe hide taaki logo ko space mile) */}
        <div className="hidden sm:flex items-center">
          <Wishlist />
        </div>

        {/* Shopping Bag Icon */}
        <Shopping />

        {/* User Profile Icon */}
        <User />
      </div>
    </header>
  )
}

export default Navbar
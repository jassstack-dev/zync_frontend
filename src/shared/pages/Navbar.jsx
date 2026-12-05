import React from 'react'
import Left from '../components/navbar/Left'
import Center from '../components/navbar/Center'
import Search from '../components/navbar/Search'
import Shopping from '../components/navbar/Shopping'
import Wishlist from '../components/navbar/Wishlist'
import User from '../components/navbar/User'

const Navbar = () => {
  return (
    <header className="w-full h-16 md:h-20 bg-white border-b border-zinc-100 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
      {/* Left Hamburger Menu */}
      <Left/>

      {/* Center Brand Logo */}
     <Center/>
      {/* Right Action Icons */}
      <div className="flex items-center gap-4 sm:gap-6 md:gap-7">
        {/* Search Icon */}
        <Search/>

        {/* Shopping Bag Icon */}
        <Shopping/>

        {/* Wishlist Heart Icon */}
        <Wishlist/>

        {/* User Profile Icon */}
        <User/>
      </div>
    </header>
  )
}

export default Navbar
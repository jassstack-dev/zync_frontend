import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../shared/pages/Navbar'
import ProductBanner from '../shared/pages/ProductBanner'
import ShopByCategory from '../shared/pages/ShopByCategory'
import PromoBanner from '../shared/pages/PromoBanner'
import FeaturedCollections from '../shared/pages/FeaturedCollections'


const MainLayout = () => {
  return (
    <div>
        <Navbar/>
       <ProductBanner/>
       <ShopByCategory/>
       <PromoBanner/>
       <FeaturedCollections/>
        <Outlet/>
    </div>
  )
}

export default MainLayout
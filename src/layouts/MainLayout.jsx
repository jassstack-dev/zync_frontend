import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../shared/pages/Navbar'


const MainLayout = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>
    </div>
  )
}

export default MainLayout
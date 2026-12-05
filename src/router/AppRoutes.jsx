import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import Products from '../feature/products/pages/Products'

const AppRoutes = () => {

    const router = createBrowserRouter([
        {
            path:'/',
            element:<MainLayout/>,
            children:[
                {
                    path:'',
                    element:<Products/>
                }
            ]
            
        }
    ])

  return <RouterProvider router={router} />
}

export default AppRoutes
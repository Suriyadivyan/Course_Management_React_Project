import React from 'react'
import './css/App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import CourseList from './pages/CourseList'
import UpdateCourse from './pages/UpdateCourse'
import AddCourse from './pages/AddCourse'
import Login from './pages/Login'
import Cart from './pages/Cart'
import SignUp from './pages/Signup'
import ProtectedRoutes from './route/ProdectedRoute'
const App = () => {
   let myRouter = createBrowserRouter([
        {
            path:'/',
            element:<Layout/>,
            children:[
               { 
                path:'/',
                element:<ProtectedRoutes>
                    <CourseList/>
                </ProtectedRoutes>
               },
               { 
                path:'/login',
                element:<Login/>
               },
               { 
                path:'/signup',
                element:<SignUp/>
               },
               { 
                path:'/cart',
                element:<ProtectedRoutes>
                    <Cart/>
                </ProtectedRoutes>
               },
               { 
                path:'/update',
                element:<UpdateCourse/>
               },
               { 
                path:'/add',
                element:<AddCourse/>
               }
            ]
        }
    ])
  return (
    <RouterProvider router={myRouter}></RouterProvider>
  )
}

export default App
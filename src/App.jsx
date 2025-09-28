import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import {createBrowserRouter,RouterProvider, } from "react-router-dom";
import { NavBar } from './Components/NavBar';
import { Home } from './Components/Home';
import { ViewPaste } from './Components/ViewPaste';
import { Paste } from './Components/Paste';


function App() {
  let router = createBrowserRouter([
    {path : '/',
     element : (
      <div>
        <NavBar/>
        <Home/>
      </div>
     )
    },
    {
      path : '/paste',
      element :(
      <div>
        <NavBar/>
        <Paste/>
      </div>
     )
    },
    {
      path : '/paste/:id',
      element :(
      <div>
        <NavBar/>
        <ViewPaste/>
      </div>
     )
    }
  ])


  return (
    <>
  <RouterProvider router={router}/>
    </>
  )
}

export default App

import React from 'react'
import { NavLink } from 'react-router-dom'
import './NavBar.css'


export const NavBar = () => {
  return (
    <div className='container'>
    <div className='nav' >
    <NavLink  to='/'>Home</NavLink>
    <NavLink to = '/paste'>Paste</NavLink>
    {/* <NavLink to = '/paste/:id'>View Paste</NavLink> */}
    </div>
  </div>
  )
}

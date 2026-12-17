import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='nav'>
        <h2>Harsh</h2>
        <div className='navcompo'>
            <Link className='links' to='/'>Home</Link>
            <Link className='links' to='/contact'>Contact</Link>
            <Link className='links' to='/about'>About</Link>
        </div>
    </div>
  )
}

export default Navbar
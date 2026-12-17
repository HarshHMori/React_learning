import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center py-4 px-8 bg-cyan-900'>
      <h2 className='text-2xl font-bold'>Harsh</h2>
      <div className='flex gap-10 '>
        <a href="/" className='text-lg font-medium'>Home</a>
        <a href="/about" className='text-lg font-medium'>About</a>
        <a href="/product" className='text-lg font-medium'>Product</a>
      </div>
    </div>
  )
}

export default Navbar
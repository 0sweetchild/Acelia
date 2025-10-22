import React from 'react'

function Navbar() {
  return (
  <div className='flex justify-evenly bg-black text-white p-5 items-center w-full ' >
    <h1 className='font-semibold text-2xl'>Acelia</h1>
    <nav>
        <ul className='flex gap-10'>
            <li>Home</li>
            <li>Service</li>
            <li>About Us</li>
            <li>More Links</li>
        </ul>

    </nav>
    <button className='bg-white text-black p-3 rounded-sm font-medium'>Get Started</button>
  </div>
  )
}

export default Navbar
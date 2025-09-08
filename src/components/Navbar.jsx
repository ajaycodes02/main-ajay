import React, { useState } from 'react'
import { navItems } from "../Data/data"


const Navbar = () => {
  const [isActive, setOnActive] = useState('home');
  return (
    <div className='fixed bottom-4 left-1/2 transform -translate-x-1/2 py-1 z-50 lg:w-1/4 md:w-1/2 sm:1-1/2 w-10/12 bg-white/10 
    border border-white/20 rounded-full flex justify-center shadow-xl transition-all'>
      <ul className='flex justify-around w-full text-white'>
        {
          navItems.map((item) => (
            <li>
              <button className={`flex item-center cursor-pointer justify-center p-3 h-10 w-10 rounded-full transition-all 
              duration-300 ${isActive === item.id ? "bg-teal-500/30 text-teal-300" : "bg-white/10 hover:bg-white/30"}`}>
                {item.icon}
              </button>
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default Navbar

import React from 'react'
import Image from 'next/image'

export default function Header() {
  return (
    <div className='flex justify-between py-1.5 bg-[#181A20] items-center px-1 ' >
        <div className='flex items-center gap-3'>
            <div className='bg-[url("https://i.pinimg.com/736x/85/61/98/8561985bacec7121a94c572257b4b6ca.jpg")] bg-cover bg-center rounded-full h-12 w-12 border-2 border-white'></div>
            <p className='font-bold'>Dashboard</p>
        </div>
        <input className='p-2 py-1.5 border bg-[#272a32] border-gray-500 rounded-xl w-[290px] text-[15px]'  type="text" name="" id="" placeholder='Search item by id...'/>
    </div>
  )
}

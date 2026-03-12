import React from 'react'

export default function Menu() {
  return (
    <div className='flex flex-col gap-3 bg-[#181A20] px-2 border border-gray-900 rounded-xl h-300'>
      <p className='text-[13px] mt-2'>Menu</p>
      <button className='w-[200px] bg-[#272a32] py-2 rounded-xl text-start px-3'>Overview</button>
      <button className='w-[200px] bg-[#272a32] py-2 rounded-xl text-start px-3'>Items</button>
      <button className='w-[200px] bg-[#272a32] py-2 rounded-xl text-start px-3'>Orders</button>
      <button className='w-[200px] bg-[#272a32] py-2 rounded-xl text-start px-3'>Customers</button>
      <button className='w-[200px] bg-[#272a32] py-2 rounded-xl text-start px-3'>Settings</button>


    </div>
  )
}

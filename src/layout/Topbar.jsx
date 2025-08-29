import React from 'react'
import { topbar } from '../assets'

function Topbar() {
  return (
   <div className="font-[Poppins] w-full flex justify-between items-center px-6">
    <div className='flex gap-4 items-center justify-center'>
      <div>
        <img src={topbar} alt="Welcome Emoji" />
      </div>
      <div className='flex flex-col gap-1'>
        <h2 className='font-medium text-2xl text-[#000000]'>Welcome <span className='text-[#B6163A] font-semibold'>Paula</span></h2>
        <h3 className='text-[#32323299] text-base font-normal'>Welcome back. Manage all zones of your fitness business here.</h3>
        </div>
    </div>

    <div className='border border-[#A8A8A899] rounded-full w-48 px-4'>
      <select name="" id="" className=' w-full focus:outline-none  py-2 text-[#000000] font-normal text-base outline-none'>
        <option value="All zones" className=''>All zones</option>
      </select>
    </div>
    </div>
  )
}

export default Topbar

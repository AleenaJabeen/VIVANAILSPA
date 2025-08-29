import React from 'react'
import { starIcon } from '../../assets'

function SpecialistsCards({specialist}) {
  return (
    <div className='flex flex-col gap-2 cursor-pointer shadow-[#8D8D8D40] shadow-3xl p-4'>
        <div className='relative h-[210px] w-[220px]'>
            <img src={specialist.image} className="rounded-xl" alt="Specialist" />
            <button className='absolute rounded-md py-2 px-3 bottom-2 right-3 font-[DM_Sans] bg-[#B6163A] text-[#FFFFFF] text-[19px]' onClick={()=>onOpen(specialist)}>More Info</button>
        </div>
        <h3 className='text-[#000000] text-[17px] font-normal font-[DM_Serif_Display]'>{specialist.name}</h3>
        <div className='flex justify-start items-center gap-1'>
            <img src={starIcon} alt="Ratings Icon" />
            <h4 className='font-medium font-[Inter] text-[#797979] text-[17px]'>{specialist.rating || 4.5}</h4>
        </div>
        


      
    </div>
  )
}

export default SpecialistsCards

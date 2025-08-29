import React from 'react'
import { editIcon, serviceRating } from '../../assets';


function ServiceCard({service,serviceDetail,onEdit}) {
  return (
    <div className='bg-[#FFFFFF] rounded-3xl p-2 flex flex-col gap-1'>
        <div className='flex justify-between items-center'>
        <h3 className='font-[DM_Serif_Display] font-normal  text-base text-[#1C1C28]'>{service.service}</h3>
        <img src={editIcon} alt="Edit" className='cursor-pointer'  onClick={onEdit}/>
        </div>
      <img src={service.coverImage} alt="Cover Image" className='w-[310px] h-[175px] rounded-[13px]'/>
      <h4 className='text-[#8F90A6] font-[DM_Sans] font-bold text-[11px]'>{service.serviceFor}</h4>
      <h3 className='font-[DM_Serif_Display] text-[#1C1C28] text-xl font-normal'>{serviceDetail.description}</h3>
      <div className='flex items-center gap-1'>
      <h3 className='font-[DM_Sans] text-[#8F90A6] text-sm font-normal'>{service.branchNo} </h3>
      <div className='flex items-center gap-2 ps-1'>
        <div className='w-[4.27px] h-[4.27px] rounded-full bg-[#C4C4C4]'></div>
       <p className='text-[#8F90A6] text-[12.82px] flex items-center font-bold gap-1'><img src={serviceRating} alt="Ratings" />{serviceDetail.serviceRating}</p> 
       </div>
     
      </div>
    
       <div className='flex items-center'>
          {service.branchLocation &&
       <h3 className='text-[#8F90A6] text-[13.82px] font-normal'>{service.branchLocation}  </h3> }
       <div className='flex items-center gap-1 ps-1'>
        <div className='w-[4.27px] h-[4.27px] rounded-full bg-[#C4C4C4]'></div>
        <p className='text-[#8F90A6] text-[13.82px] font-normal flex items-center'>5.0 Kms</p>
       </div>
        <div className='flex items-center gap-1 ps-1'>
        <div className='w-[4.27px] h-[4.27px] rounded-full bg-[#C4C4C4]'></div>
        <p className='text-[#8F90A6] text-[13.82px] font-normal flex items-center'>$$</p>
       </div>
       </div>

       

     
      
    </div>
  )
}

export default ServiceCard

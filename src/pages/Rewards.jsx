import React from 'react'
import { addIcon } from '../assets'
import RewardsWrapper from '../components/rewards/RewardsWrapper'

function Rewards() {
  return (
    <div className='px-6 py-4'>
      <div className="flex justify-between items-center py-2">
              <h2 className="font-semibold text-2xl text-[#000000] font-[Poppins]">
                Rewards
              </h2>
              <div className="flex gap-4 items-center">
                <button className="flex gap-2 items-center rounded-md text-[#FFFFFF] font-[DM_Sans] text-[21px] font-normal bg-[#B6163A] p-2">
                  Add New Reward <img src={addIcon} alt="Add Icon" />
                </button>
              </div>
            </div>
            <RewardsWrapper/>
      
    </div>
  )
}

export default Rewards

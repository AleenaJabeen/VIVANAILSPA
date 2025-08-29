import React from 'react';
import { rewardIcon } from '../../assets';

function RewardCard({ reward, onDelete, onEdit }) {
  return (
    <div className='h-[262px] w-[201px] pt-4 border-[#B6163A] rounded-[29px] border-[1.2px] bg-[#F9ECEF] flex flex-col gap-2 justify-center items-center mb-12'>
      <div className='relative bg-[#B6163A] w-[173px] h-[125px] flex flex-col justify-center items-center rounded-[15px]'>
        <div className='absolute top-[-4.5rem]'>
          <img src={rewardIcon} alt="Reward Icon" />
        </div>
        <h2 className='flex justify-center items-end text-[#ffffff] font-[DM_Serif_Display] text-2xl text-center font-normal mt-4'>
          {reward.rewardName}
        </h2>
      </div>

      <h3 className='text-[#000000] font-[DM_Serif_Display] text-2xl text-center font-normal'>
        {reward.rewardPoints} Points
      </h3>

      <div className='text-lg pt-2 font-[DM_Sans] font-normal flex justify-center items-center gap-2 text-[#FFFFFF]'>
        <button
          className='bg-[#B6163A] py-1 px-4 rounded-md'
          onClick={() => onEdit(reward)}
        >
          Edit
        </button>
        <button
          className='bg-[#B6163A] py-1 px-4 rounded-md'
          onClick={() => onDelete(reward.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default RewardCard;

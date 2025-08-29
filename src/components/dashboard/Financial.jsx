import React from 'react'
import FinancialChart from './FinancialChart'

function Financial() {
  return (
    <div className='px-2 py-4 w-[50%]'>
              <h2 className="font-semibold font-[Poppins] text-2xl text-[#000000] py-6">Financial</h2>
              <div className='max-w-[324px] flex flex-col my-2 border-[0.5px] border-[#00000026] rounded-lg py-6 px-4'>
              <FinancialChart/>
              <div className='w-full flex justify-between text-[#505050] font-[Inter]  py-2'>
                <div><h3 className='text-base font-semibold'>Total Customers</h3>
                <p className='text-xl font-medium'>5,000</p></div>
                <div>
                  <h3 className='text-base font-semibold'>This month</h3>
                  <p className='text-xl font-medium'>500</p>
                </div>
              </div>
              </div>
              

      
    </div>
  )
}

export default Financial

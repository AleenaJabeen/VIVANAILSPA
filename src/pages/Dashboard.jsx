import React from 'react'
import Features from '../components/dashboard/Features'
import Specialist from '../components/dashboard/Specialist'
import OverallAppointments from '../components/dashboard/OverallAppointments'
import Financial from '../components/dashboard/Financial'
import UpcomingAppointments from '../components/dashboard/UpcomingAppointments'

function Dashboard() {
  return (
    <div className='py-8 px-8 flex gap-4'>
      <div className='w-[65%]'>
  <Features/>
  <OverallAppointments/>
  <div className='w-full flex justify-between gap-2 items-stretch'>
  <Specialist/>
  <Financial/>
  </div>
  </div>
  <div className='w-[34%]'>
    <UpcomingAppointments/>
  </div>
    </div>
  )
}

export default Dashboard

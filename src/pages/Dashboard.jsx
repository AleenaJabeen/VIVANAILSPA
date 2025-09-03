import Features from '../components/dashboard/Features'
import Specialist from '../components/dashboard/Specialist'
import OverallAppointments from '../components/dashboard/OverallAppointments'
import Financial from '../components/dashboard/Financial'
import UpcomingAppointments from '../components/dashboard/UpcomingAppointments'

function Dashboard() {
  return (
    <div className="py-8 px-8 grid gap-4 
      grid-cols-1 
      lg:grid-cols-3
      auto-rows-max"
    >
      {/* Main Content (Features + Appointments + Specialist/Financial) */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        <Features />
        <OverallAppointments />
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Specialist />
          <Financial />
        </div>
      </div>

      {/* Sidebar (Upcoming Appointments) */}
      <div className="lg:col-span-1">
        <UpcomingAppointments />
      </div>
    </div>
  )
}

export default Dashboard

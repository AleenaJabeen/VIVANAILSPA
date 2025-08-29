import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar';
import Topbar from './Topbar';

function Layout() {
  return (
   <div className="flex min-h-screen w-full bg-white overflow-x-hidden font-[Poppins]">
      {/* Sidebar */}
      <div className="w-[18%] min-w-[250px] flex flex-col items-center bg-[#B6163A] h-auto">
        <Sidebar />
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <header className="h-[120px] bg-white flex items-center px-4">
          <Topbar/>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout

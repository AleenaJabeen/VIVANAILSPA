import React from 'react'
import { Link ,useLocation} from 'react-router-dom';
import { dashboard1 ,logo2,users2,rewards2,appointments2,dashboard2,services2,specialists2,finance2,users1,services1,specialists1,rewards1,appointments1,finance1} from '../assets';


function Sidebar() {
      const location = useLocation();
     const options = [
    { name: "Dashboard", path: "/dashboard", image: dashboard1, image2: dashboard2 },
     { name: "Users", path: "/users", image: users1, image2: users2 },
      { name: "Appointments", path: "/appointments", image: appointments1, image2: appointments2 },
       { name: "Services", path: "/services", image: services1, image2: services2 },
        { name: "Specialists", path: "/specialists", image: specialists1, image2: specialists2 },
         { name: "Rewards", path: "/rewards", image: rewards1, image2: rewards2 },
              { name: "Finance", path: "/finance", image: finance1, image2: finance2 },

  ];
  return (
      <>
      <div className="w-full flex justify-center items-center mb-4 pt-4">
        <img src={logo2} alt="Logo" className="w-[108px] h-[108px]" />
      </div>
      <hr className=' text-[#FFFFFF26] w-full h-[1px] my-2'/>

      <div className="w-full flex flex-col gap-4 justify-center items-center mt-2">
        {options.map((option, index) => {
            const isActive = window.location.pathname === option.path;

          return (
            <Link to={option.path} key={index} className=''>
              <div className={`w-full ${isActive?"border-e-[4px] px-[18px]  border-white":""}`}>
              <div
                className={`flex gap-4 justify-start items-center w-[210px] h-[35px] px-6 py-6 rounded-xl ${
                  isActive
                    ? "bg-[#FFFFFF] font-medium text-[#B6163A]"
                    : "text-[#FFFFFF] font-medium"
                }`}
              >
                <img
                  src={isActive ? option.image : option.image2}
                  alt={option.name}
                />
                <h2 className="font-[Poppins] text-base font-medium">
                  {option.name}
                </h2>
              </div>
              </div>
            </Link>
          );
        })}
        
      </div>
            <div className='text-center flex items-end justify-center mt-auto  py-8 px-4 text-[#FFFFFFCC] text-sm font-medium'><p>© 2025 Viva Nail Spa | All Rights Reserved</p></div>

    </>
  )
}

export default Sidebar

import React from "react";
import { starIcon, specialistimg,moreIcon } from "../../assets";

function Specialist() {
  const specialists = [
    {
      id: 1,
      name: "Kathryn Murphy",
      image: specialistimg,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Kathryn Murphy",
      image: specialistimg,
      rating: 4.8,
    },
    {
      id: 3,
      name: "Kathryn Murphy",
      image: specialistimg,
      rating: 4.8,
    },
    {
      id: 4,
      name: "Kathryn Murphy",
      image: specialistimg,
      rating: 4.8,
    }

  ];

  return (
    <div className="px-2 py-4 w-[50%]">
      <h2 className="font-semibold font-[Poppins] text-2xl text-[#000000] py-6">Specialists</h2>
      <div className="w-full flex flex-col gap-4 my-2 border-[0.5px] border-[#00000026] rounded-lg  p-4">
        {specialists.map((specialist) => {
          return (
            <div className="flex item-center gap-2 p-2 max-w-[317px] shadow-lg shadow-[#CACACA40]">
              <div className="w-[63px] h-[60px] rounded-lg">
                <img src={specialist.image} alt="Specialist Image" />
              </div>
              <div className="w-full flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <h3 className="font-bold font-[Poppins] text-[#000000]">{specialist.name}</h3>
                  <div className="flex items-center gap-1">
<img src={starIcon} alt="Rating Icon" />
                  <p className="font-[Inter] text-xs font-medium text-[#797979]">{specialist.rating}</p>
                  </div>
                  
                </div>
                <div className="w-[25px] h-[25px] rounded-full bg-[#B6163A] flex justify-center items-center">
                  <img src={moreIcon} alt="Learn more" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Specialist;

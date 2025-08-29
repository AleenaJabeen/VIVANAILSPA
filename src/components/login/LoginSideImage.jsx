import React from "react";
import {img1,img2,img3,img4,img5,img6,img7,img8,img9} from '../../assets';

function LoginSideImage() {
  const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

  return (
    // <div className="w-[53%] columns-3 flex flex-wrap">
    //   <div>
    //   {images.map((img, index) => (
    //     <img
    //       key={index}
    //       src={img}
    //       alt={`nail-${index}`}
    //       className="block w-full h-auto"
    //     />
    //   ))}
    //   </div>
    // </div>
    <>
    <div className="w-[53%]">
  <div className="columns-3  gap-0">
    <img className="w-full  break-inside-avoid h-[356px]" src={img1} />
    <img className="w-full  break-inside-avoid h-[412px]" src={img4} />
    <img className="w-full  break-inside-avoid h-[253px]" src={img7} />
     <img className="w-full  break-inside-avoid h-[359px]" src={img2} />
    <img className="w-full  break-inside-avoid h-[412px]" src={img5} />
    <img className="w-full  break-inside-avoid h-[253px]" src={img8} />
     <img className="w-full  break-inside-avoid h-[456px]" src={img3} />
    <img className="w-full  break-inside-avoid h-[315px]" src={img6} />
    <img className="w-full  break-inside-avoid h-[253px]" src={img9} />
  </div>
</div>

    </>
  );
}

export default LoginSideImage;

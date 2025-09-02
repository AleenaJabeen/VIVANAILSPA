import React,{useState} from 'react'
import SpecialistsCards from './SpecialistsCards'
import SpecialistDialogBox from './SpecialistDialogBox';


function SpecialistWrapper({specialists}) {

  return (
    <div className='grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 py-8'>
  {specialists.map((specialist)=>{
    return (
      
        <SpecialistsCards key={specialist.id} specialist={specialist}/>

  )
})}

      
    </div>
  )
}

export default SpecialistWrapper

import React,{useState} from 'react'
import SpecialistsCards from './SpecialistsCards'
import SpecialistDialogBox from './SpecialistDialogBox';


function SpecialistWrapper({specialists}) {

  return (
    <div className='grid grid-cols-4 gap-6 py-8'>
  {specialists.map((specialist)=>{
    return (
      
        <SpecialistsCards key={specialist.id} specialist={specialist}/>

  )
})}

      
    </div>
  )
}

export default SpecialistWrapper

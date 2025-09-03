import React from 'react';
import { EngagementRate,AppointmentIcon,DashboardIcon,ServicesIcon } from '../../assets';
import FeatureCard from './FeatureCard';

function Features() {
  const features=[
    {
      id:1,
      name:"Users",
      icon:DashboardIcon,
      number:635,
      percentage:2.17
    },
     {
       id:2,
      name:"Services",
      icon:ServicesIcon,
      number:123,
      percentage:4.399
    },
     {
      id:3,
      name:"Appointments",
      icon:AppointmentIcon,
      number:23,
      percentage:-7.9
    },
     {
      id:4,
      name:"Av. Engagement rate",
      icon:EngagementRate,
      number:23,
      percentage:-7.9
    }
  ]
  return (
    <div className='grid lg:grid-cols-2 grid-cols-1 gap-4'>
      {features.map((feature)=>{
        return (<FeatureCard key={feature.id} feature={feature}/>);
      })}

      
    </div>
  )
}

export default Features;

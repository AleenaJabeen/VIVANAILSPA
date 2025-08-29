import React from 'react'
import AppointmentWrapper from '../components/appointments/AppointmentWrapper';
import { Upcomingappointments } from '../assets';

function Appointments() {

   const appointments = [
      {
        id: 1,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "27.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Done"
      },
        {
        id: 2,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "27.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Done"
      },
        {
        id:3 ,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "29.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Cancelled"
      },
        {
        id: 4,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "27.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Done"
      }
      ,
        {
        id: 5,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "28.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Cancelled"
      }
      ,
        {
        id: 6,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "27.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments,
        },
        status: "Cancelled"
      }
      ,
        {
        id: 7,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "27.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Cancelled"
      },
       ,
        {
        id: 8,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "27.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Done"
      },
        {
        id: 9,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "27.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Done"
      },
        {
        id: 10,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "27.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Done"
      },
       {
        id: 11,
        appointmentInfo: {
          appointmentID: "#1234",
          service: "Acrylic Extensions",
          time: "10:00 AM - 11:00 AM",
          branchNo: 1,
          Date: "27.08.2025",
          branchLocation: "Main St Clinic",
          Specialist: "Maria"
        },
        customerInfo: {
          name: "John Doe",
          StartDate: "27.11.2023",
          BirthDate: "12.05.1990",
          Telefon: "+1234567890",
          VəsiqəNömrəsi: 123456789,
          FIN: 1234567,
          profile: Upcomingappointments
        },
        status: "Done"
      }
      
      
    ];
  return (
    <>
    <AppointmentWrapper appointments={appointments}/>
      
    </>
  )
}

export default Appointments

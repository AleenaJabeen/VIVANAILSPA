import React from "react";
import WeeklyCalendar from "./WeeklyCalendar";
import { Upcomingappointments } from "../../assets";

function UpcomingAppointments() {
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
        Specialist: "Maria",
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
      status: "Done",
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
        Specialist: "Maria",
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
      status: "Done",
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
        Specialist: "Maria",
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
      status: "Done",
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
        Specialist: "Maria",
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
      status: "Done",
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
        profile: Upcomingappointments,
      },
      status: "Done"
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
      status: "Done"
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
        profile: Upcomingappointments,
      },
      status: "Done"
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
        profile: Upcomingappointments,
      },
      status: "Done"
    },
     ,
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
        profile: Upcomingappointments,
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
        profile: Upcomingappointments,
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
        profile: Upcomingappointments,
      },
      status: "Done"
    }
    
    
  ];
  return (
    <div className="border-[0.5px] border-[#00000026] rounded-lg p-2 py-4">
      <h2 className="text-xl font-semibold font-[Poppins] px-2">
        Upcoming Appointments
      </h2>
      <WeeklyCalendar  appointments={appointments}/>
    </div>
  );
}

export default UpcomingAppointments;

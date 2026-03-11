import { MdDashboard } from "react-icons/md";
import { FaCalendarCheck } from "react-icons/fa";
import { GiStabbedNote } from "react-icons/gi";
import { RiBillLine } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";


export const patientMenu = [
  { name: "Dashboard", icon: MdDashboard, path: "/patient" },
  {
    name: "Appointments",
    icon: FaCalendarCheck,
    children: [
      {
        name: "Book Appointment",
        path: "/patient/book",
      },
      {
        name: "Today Appointment",
        path: "/patient/today",
      },
      {
        name: "Upcoming Appointment",
        path: "/patient/up",
      },
    ],
  },
  {
    name: "Prescription",
    icon: GiStabbedNote,
    path: "/patient/Prescription",
  },
  {
    name: "Billing",
    icon: RiBillLine,
    path: "/patient/bill",
  },
  {
    name: "Profile",
    icon: CgProfile,
    path: "/patient/profile",
  }
];

import React from 'react'
import SideBar from './SideBar'
import { patientMenu } from './SideBarData'
import { Outlet } from 'react-router-dom'


const PatientLayout = ({mobileOpen,open}) => {
  return (
    <>
     <SideBar menu={patientMenu} open={open} mobileOpen={mobileOpen} title="Patient" /> 
     <div>
      <Outlet />
     </div>
    </>
  )
}

export default PatientLayout

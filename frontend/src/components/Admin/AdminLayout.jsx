import React, { useState } from 'react'
import { FaBars } from 'react-icons/fa';
import AdminSideBar from './AdminSideBar';
import { Outlet } from 'react-router-dom';

const AdminLayout = () => {
  const [isSidebarOpen , setSidebarOpen]= useState(false);

  const toggleSidebar = ()=>{
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className='min-h-screen flex flex-col md:flex-row relative'>
      {/* Mobile Toggle Button */}

      <div className='flex md:hidden p-4 bg-pink-900 text-white z-20'>
        <button onClick={toggleSidebar}>
            <FaBars size={24}/>
        </button>
        <h1 className='ml-4 text-xl font-medium '>Admin DashBoard</h1>
      </div>

      {/* Overlay for mobile sidebar    */}
      {isSidebarOpen && (
        <div className='fixed inset-0 z-20 bg-black/40 md:hidden ' onClick={toggleSidebar}></div>
      )}

      {/* SideBar */}
      <div className={`bg-pink-900 w-64 min-h-screen text-white absolute md:relative transform 
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        transition-transform duration-300 md:translate-x-0 md:static md:block z-30`}>

            {/* Side Bar Component */}
            <AdminSideBar/>

      </div>

      {/* Mian Content */}
      <div className='grow p-6 overflow-auto'>
        <Outlet/>
      </div>
    </div>
  )
}

export default AdminLayout

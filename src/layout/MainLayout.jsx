// import { Outlet } from "react-router-dom";

// import Sidebar from "../components/sidebar/Sidebar";
// import Navbar from "../components/navbar/Navbar";

// function MainLayout() {
//   return (
//     <div className="flex bg-gray-100">

//       <Sidebar />

//       <div className="flex-1">

//         <Navbar />

//         <div className="p-6">
//           <Outlet />
//         </div>

//       </div>

//     </div>
//   );
// }

// export default MainLayout;

import { Outlet } from "react-router-dom";

import { useState } from "react";

import Sidebar from "../components/sidebar/Sidebar";

import Navbar from "../components/navbar/Navbar";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [isCollapsed, setIsCollapsed] =
    useState(false);

  return (
    <div className="h-screen bg-[#f5f5f0] overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={
          setSidebarOpen
        }
        isCollapsed={isCollapsed}
      />

      {/* MAIN */}
      <div
        className={`h-screen flex flex-col transition-all duration-300 ${
          isCollapsed
            ? "lg:ml-[90px]"
            : "lg:ml-[250px]"
        }`}
      >

        {/* NAVBAR */}
        <Navbar
          setSidebarOpen={
            setSidebarOpen
          }
          isCollapsed={isCollapsed}
          setIsCollapsed={
            setIsCollapsed
          }
        />

        {/* PAGE */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">

          <Outlet />

        </main>

      </div>

    </div>
  );
}

export default MainLayout;
// import {
//   Bell,
//   Search,
// } from "lucide-react";

// function Navbar() {
//   return (
//     <header className="sticky top-0 z-50 h-[78px] bg-[#f5f5f0]/95 backdrop-blur-md border-b border-stone-200 px-6 flex items-center justify-between">

//       {/* LEFT */}
//       <div>

//         <h1 className="text-2xl font-bold text-stone-800">
//           Good Morning 🌿
//         </h1>

//         <p className="text-sm text-stone-500 mt-1">
//           Welcome back to your
//           grain shop dashboard
//         </p>

//       </div>

//       {/* RIGHT */}
//       <div className="flex items-center gap-5">

//         {/* SEARCH */}
//         <div className="hidden md:flex items-center gap-3 h-12 px-4 rounded-2xl border border-green-100 bg-green-50 w-[320px]">

//           <Search
//             size={18}
//             className="text-stone-500"
//           />

//           <input
//             type="text"
//             placeholder="Search products, orders..."
//             className="bg-transparent outline-none text-sm w-full placeholder:text-stone-400"
//           />

//         </div>

//         {/* NOTIFICATION */}
//         <button className="relative w-12 h-12 rounded-2xl border border-stone-200 bg-white flex items-center justify-center hover:bg-stone-50 transition">

//           <Bell
//             size={20}
//             className="text-stone-700"
//           />

//           <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-red-500"></span>

//         </button>

//         {/* PROFILE */}
//         <div className="flex items-center gap-3 pl-2">

//           <div className="w-12 h-12 rounded-full bg-[#9c6b3f] text-white flex items-center justify-center font-bold text-lg shadow-sm">
//             A
//           </div>

//           <div className="hidden sm:block">

//             <h4 className="font-semibold text-stone-800 leading-none">
//               Admin
//             </h4>

//             <p className="text-sm text-stone-500 mt-1">
//               Owner
//             </p>

//           </div>

//         </div>

//       </div>

//     </header>
//   );
// }

// export default Navbar;


import { useState } from "react";

import {
  Menu,
  PanelLeft,
  Search,
  Bell,
} from "lucide-react";

function Navbar({
  setSidebarOpen,
  isCollapsed,
  setIsCollapsed,
}) {
  const [showProfile, setShowProfile] =
    useState(false);

  return (
    <div
      className="
        sticky
        top-0
        z-40
        bg-[#f5f5f0]/95
        backdrop-blur-md
        border-b
        border-stone-200
      "
    >

      <div
        className="
          h-[78px]
          flex
          items-center
          justify-between
          px-4
          md:px-6
        "
      >

        {/* LEFT */}
        <div className="flex items-center gap-3">

          {/* MOBILE MENU */}
          <button
            className="
              lg:hidden
              w-11
              h-11
              rounded-2xl
              flex
              items-center
              justify-center
              border
              border-stone-200
              bg-white
              hover:bg-stone-50
              transition
            "
            onClick={() =>
              setSidebarOpen(true)
            }
          >

            <Menu
              size={22}
              className="text-stone-700"
            />

          </button>

          {/* DESKTOP COLLAPSE */}
          <button
            onClick={() =>
              setIsCollapsed(
                !isCollapsed
              )
            }
            className="
              hidden
              lg:flex
              w-11
              h-11
              rounded-2xl
              items-center
              justify-center
              border
              border-stone-200
              bg-white
              hover:bg-stone-50
              transition
            "
          >

            <PanelLeft
              size={20}
              className="text-stone-700"
            />

          </button>

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3 md:gap-4">

          {/* SEARCH */}
          <div
            className="
              hidden
              md:flex
              items-center
              gap-3
              h-11
              px-4
              rounded-2xl
              border
              border-green-100
              bg-green-50
              w-[250px]
              lg:w-[320px]
            "
          >

            <Search
              size={18}
              className="text-stone-500"
            />

            <input
              type="text"
              placeholder="Search products..."
              className="
                bg-transparent
                outline-none
                text-sm
                w-full
                placeholder:text-stone-400
              "
            />

          </div>

          {/* NOTIFICATION */}
          <button
            className="
              relative
              w-11
              h-11
              rounded-2xl
              border
              border-stone-200
              bg-white
              flex
              items-center
              justify-center
              hover:bg-stone-50
              transition
            "
          >

            <Bell
              size={20}
              className="text-stone-700"
            />

            <span
              className="
                absolute
                top-3
                right-3
                w-2.5
                h-2.5
                rounded-full
                bg-red-500
              "
            ></span>

          </button>

          {/* PROFILE */}
          <div className="relative">

            <button
              onClick={() =>
                setShowProfile(
                  !showProfile
                )
              }
              className="
                flex
                items-center
                gap-2
              "
            >

              {/* IMAGE */}
              <div
                className="
                  w-11
                  h-11
                  rounded-full
                  overflow-hidden
                  border
                  border-stone-200
                "
              >

                <img
                  src="https://static.vecteezy.com/system/resources/previews/009/749/643/non_2x/woman-profile-mascot-illustration-female-avatar-character-icon-cartoon-girl-head-face-business-user-logo-free-vector.jpg"
                  alt="profile"
                  className="
                    w-full
                    h-full
                    object-cover
                  "
                />

              </div>

              {/* DROPDOWN ICON */}
              <div
                className="
                  hidden
                  sm:flex
                  items-center
                  justify-center
                "
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-stone-500"
                >

                  <path d="m6 9 6 6 6-6" />

                </svg>

              </div>

            </button>

            {/* DROPDOWN */}
            {showProfile && (

              <div
                className="
                  absolute
                  right-0
                  top-14
                  w-52
                  bg-white
                  rounded-2xl
                  border
                  border-stone-200
                  shadow-lg
                  p-2
                "
              >

                <button
                  className="
                    w-full
                    text-left
                    px-4
                    py-3
                    rounded-xl
                    hover:bg-stone-100
                    text-sm
                    text-stone-700
                    transition
                  "
                >
                  Profile
                </button>

                <button
                  className="
                    w-full
                    text-left
                    px-4
                    py-3
                    rounded-xl
                    hover:bg-stone-100
                    text-sm
                    text-red-600
                    transition
                  "
                >
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Navbar;
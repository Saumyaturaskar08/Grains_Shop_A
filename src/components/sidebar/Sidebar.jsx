import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  BarChart3,
  Boxes,
  LogOut,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menus = [
  {
    title: "MAIN",
    items: [
      {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },

      {
        name: "Products",
        path: "/products",
        icon: Package,
      },

      {
        name: "Orders",
        path: "/orders",
        icon: ShoppingCart,
      },

      {
        name: "Customers",
        path: "/customers",
        icon: Users,
      },
    ],
  },

  {
    title: "REPORTS",
    items: [
      {
        name: "Analytics",
        path: "/analytics",
        icon: BarChart3,
      },

      {
        name: "Inventory",
        path: "/inventory",
        icon: Boxes,
      },
    ],
  },

  {
    title: "SETTINGS",
    items: [
      {
        name: "Settings",
        path: "/settings",
        icon: Settings,
      },

      {
        name: "Logout",
        path: "/",
        icon: LogOut,
      },
    ],
  },
];

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  isCollapsed,
}) {
  return (
    <>
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() =>
            setSidebarOpen(false)
          }
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed
          top-0
          left-0
          z-50
          h-screen
          bg-green-950
          border-r
          border-white/10
          flex
          flex-col
          transition-all
          duration-300

          ${
            isCollapsed
              ? "lg:w-[90px]"
              : "lg:w-[250px]"
          }

          w-[250px]

          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >

        {/* LOGO */}
        <div
          className={`
            h-[78px]
            border-b
            border-white/10
            flex
            items-center
            justify-between
            ${
              isCollapsed
                ? "px-4"
                : "px-5"
            }
          `}
        >

          <div className="flex items-center gap-3 overflow-hidden">

            <div
              className="
                min-w-[48px]
                w-12
                h-12
                rounded-2xl
                bg-green-700
                flex
                items-center
                justify-center
                text-2xl
              "
            >
              🌾
            </div>

            {!isCollapsed && (

              <div>

                <h1 className="text-white text-2 font-bold whitespace-nowrap">
                  Anaj Bhandar
                </h1>

                <p className="text-green-200 text-sm whitespace-nowrap">
                  Since 1962
                </p>

              </div>
            )}

          </div>

          {/* MOBILE CLOSE */}
          <button
            onClick={() =>
              setSidebarOpen(false)
            }
            className="lg:hidden text-white"
          >
            <X size={22} />
          </button>

        </div>

        {/* MENUS */}
        <div className="flex-1 px-3 py-6 overflow-y-auto  scrollbar-hide">

          {menus.map((section) => (
            <div
              key={section.title}
              className="mb-8"
            >

              {!isCollapsed && (

                <h3
                  className="
                    text-xs
                    uppercase
                    tracking-[3px]
                    text-white/40
                    font-semibold
                    px-3
                    mb-4
                  "
                >
                  {section.title}
                </h3>
              )}

              <div className="space-y-2">

                {section.items.map(
                  (menu) => {
                    const Icon =
                      menu.icon;

                    return (
                      <NavLink
                        key={menu.name}
                        to={menu.path}
                        className={({
                          isActive,
                        }) =>
                          `
                          flex
                          items-center
                          ${
                            isCollapsed
                              ? "justify-center"
                              : "gap-4"
                          }
                          px-4
                          py-3
                          rounded-2xl
                          transition-all

                          ${
                            isActive
                              ? "bg-green-800 text-white"
                              : "text-white/70 hover:bg-white/5 hover:text-white"
                          }
                        `
                        }
                      >
                        <Icon
                          size={20}
                        />

                        {!isCollapsed && (

                          <span className="font-medium text-sm whitespace-nowrap">
                            {menu.name}
                          </span>
                        )}

                      </NavLink>
                    );
                  }
                )}

              </div>

            </div>
          ))}

        </div>

        {/* FOOTER */}
        <div className="p-4 border-t border-white/10">

          <div
            className={`
              bg-white/5
              rounded-2xl
              p-3
              flex
              items-center
              ${
                isCollapsed
                  ? "justify-center"
                  : "gap-3"
              }
            `}
          >

            <div
              className="
                min-w-[44px]
                w-11
                h-11
                rounded-full
                bg-green-700
                flex
                items-center
                justify-center
                text-white
                font-bold
              "
            >
              A
            </div>

            {!isCollapsed && (

              <div>

                <h4 className="text-white font-semibold text-sm">
                  Admin
                </h4>

                <p className="text-green-200 text-xs mt-1">
                  Super Admin
                </p>

              </div>
            )}

          </div>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;
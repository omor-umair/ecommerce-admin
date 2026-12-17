// "use client";

// import React from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import {
//   LuLayoutDashboard,
//   LuShoppingBag,
//   LuUsers,
//   LuBox,
//   LuSettings,
//   LuLogOut,
// } from "react-icons/lu";
// import { FaUsers } from "react-icons/fa";
// import {
//   MdDashboard,
//   MdSlideshow,
//   MdCategory,
//   MdInventory,
//   MdList,
//   MdShoppingCart,
//   MdFlag,
//   MdStar,
//   MdLogout,
//   MdClose,
// } from "react-icons/md";
// import { IoBagHandle } from 'react-icons/io5';

// const NAV_ITEMS = [
//   { name: "Dashboard", href: "/dashboard", icon: LuLayoutDashboard },
//   { name: "Home Slides", href: "/home-slides", icon: MdSlideshow },
//   { name: "Category", href: "/category", icon: MdCategory },
//   { name: "Products", href: "/products", icon: LuShoppingBag },
//   { name: "Orders", href: "/orders", icon: LuBox },
//   { name: "Users", href: "/users", icon: LuUsers },
//   { name: "Banners", href: "/banners", icon: MdFlag },
//   // { name: "Product List", href: "/product-list", icon: MdList },
//   { name: "Reviews", href: "/reviews", icon: MdStar },
//   { name: "Settings", href: "/settings", icon: LuSettings },
// ];

// const Sidebar = () => {
//   const pathname = usePathname();
//   return (
//     <aside className="flex flex-col w-full h-full bg-white border-r border-gray-200">
//       {/* Logo */}
//       <Link
//             href="/dashboard"
//             className="flex items-center h-16 border-b border-gray-200 px-6 shrink-0"
//           >
//             <span className="text-xl font-bold text-[#00a878] tracking-tight"></span>
//             <IoBagHandle className="text-3xl text-[#00a878]  text-primary mr-1 md:mr-2" />
//             <span className="text-xl whitespace-nowrap text-[#00a878] font-bold">
//               Star Market
//             </span>
//           </Link>
//       {/* <div className="flex items-center h-16 border-b border-gray-200 px-6 shrink-0">
//         <span className="text-xl font-bold text-[#00a878] tracking-tight">
//           BoroBazar
//         </span>
//       </div> */}

//       {/* Navigation */}
//       <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
//         {NAV_ITEMS?.map((item) => {
//           const Icon = item.icon;
//           const isActive = pathname === item.href;

//           return (
//             <Link
//               key={item.name}
//               href={item.href}
//               className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
//                 isActive
//                   ? "bg-[#00a878]/10 text-[#00a878]"
//                   : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
//               }`}
//             >
//               <Icon
//                 className={`w-5 h-5 ${isActive ? "text-[#00a878]" : "text-gray-500"}`}
//               />
//               <span>{item.name}</span>
//             </Link>
//           );
//         })}
//       </nav>

//       {/* Logout */}
//       <div className="p-4 border-t border-gray-200 shrink-0">
//         <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
//           <LuLogOut className="w-5 h-5" />
//           <span>Logout</span>
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

















"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebarStore } from "@/store/zustand/useSidebarStore";
import {
  LuLayoutDashboard,
  LuShoppingBag,
  LuUsers,
  LuBox,
  LuSettings,
  LuLogOut,
  LuChevronDown,
  LuChevronRight
} from "react-icons/lu";
import { MdSlideshow, MdCategory, MdFlag, MdStar } from "react-icons/md";
import { IoBagHandle } from 'react-icons/io5';

// ✅ নেভিগেশন আইটেম (সাব-মেনু সহ)
const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: LuLayoutDashboard },
  // {
  //   name: "Home Slides",
  //   icon: MdSlideshow,
  //   // ✅ সাব-মেনু
  //   subItems: [
  //     { name: "All Slides", href: "/home-slides" },
  //     { name: "Add New Slide", href: "/home-slides/add" },
  //   ]
  // },
  {
    name: "Category",
    icon: MdCategory,
    subItems: [
      { name: "All Categories", href: "/categories" },
      { name: "Add Category", href: "/category/add" },
    ]
  },
  {
    name: "Products",
    icon: LuShoppingBag,
    subItems: [
      { name: "Product List", href: "/products" },
      { name: "Add Product", href: "/products/add" },
    ]
  },
  { name: "Orders", href: "/orders", icon: LuBox },
  { name: "Profile", href: "/profile", icon: LuUsers },
  // { name: "Users", href: "/users", icon: LuUsers },
  // { name: "Banners", href: "/banners", icon: MdFlag },
  // { name: "Reviews", href: "/reviews", icon: MdStar },
  // { name: "Settings", href: "/settings", icon: LuSettings },
];

export default function Sidebar() {
  const pathname = usePathname();
  // const { openSubmenu, setOpenSubmenu, closeSidebar } = useSidebarStore();
  const closeSidebar = useSidebarStore((state) => state.closeSidebar);
  const openSubmenu = useSidebarStore((state) => state.openSubmenu);
  const setOpenSubmenu = useSidebarStore((state) => state.setOpenSubmenu);

  // ✅ সাব-মেনু ওপেন/ক্লোজ টগল
  const toggleSubmenu = (name) => {
    setOpenSubmenu(name);
  };

  return (
    <aside className="flex flex-col w-full h-full bg-white border-r border-gray-200">
      {/* Logo */}
      <Link
        href="/dashboard"
        className="flex items-center h-16 border-b border-gray-200 px-6 shrink-0"
      >
        <IoBagHandle className="text-3xl text-[#00a878] mr-2" />
        <span className="text-xl whitespace-nowrap text-[#00a878] font-bold">
          Star Market
        </span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const hasSubItems = item.subItems && item.subItems.length > 0;

          // ✅ অ্যাক্টিভ চেক (যদি সাব-মেনু থাকে, তবে URL শুরু হলেই অ্যাক্টিভ)
          const isActive = hasSubItems
            ? item.subItems.some(sub => pathname.startsWith(sub.href))
            : pathname === item.href;

          // ✅ সাব-মেনু ওপেন কিনা
          const isSubmenuOpen = openSubmenu === item.name;

          return (
            <div key={item.name}>
              {/* মেইন মেনু বাটন */}
              {hasSubItems ? (
                <button
                  onClick={() => toggleSubmenu(item.name)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive
                      ? "bg-[#00a878]/10 text-[#00a878] border-l-4 border-[#00a878]" // ✅ গাঢ় সবুজ দাগ
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 border-l-4 border-transparent"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? "text-[#00a878]" : "text-gray-500"}`} />
                    <span>{item.name}</span>
                  </div>
                  {isSubmenuOpen ? (
                    <LuChevronDown className="w-4 h-4 text-gray-400" />
                  ) : (
                    <LuChevronRight className="w-4 h-4 text-gray-400" />
                  )}
                </button>
              ) : (
                <Link
                  href={item.href}
                  onClick={closeSidebar}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive
                      ? "bg-[#00a878]/10 text-[#00a878] border-l-4 border-[#00a878]" // ✅ গাঢ় সবুজ দাগ
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 border-l-4 border-transparent"
                    }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-[#00a878]" : "text-gray-500"}`} />
                  <span>{item.name}</span>
                </Link>
              )}

              {/* ✅ সাব-মেনু লিস্ট (যদি ওপেন থাকে) */}
              {hasSubItems && isSubmenuOpen && (
                <div className="mt-1 ml-4 pl-4 border-l border-gray-300 space-y-1">
                  {item.subItems.map((sub) => {
                    const isSubActive = pathname === sub.href;
                    return (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={closeSidebar}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${isSubActive
                            ? "text-[#00a878] font-semibold bg-[#00a878]/10 border border-[#00a878]/10"
                            : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${isSubActive ? "bg-[#00a878]" : "bg-slate-400"
                            }`}
                        />
                        <span>{sub.name}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-200 shrink-0">
        <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
          <LuLogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
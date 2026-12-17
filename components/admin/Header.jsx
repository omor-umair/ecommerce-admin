"use client";

import React from "react";
import { LuMenu, LuBell, LuSearch, LuUser } from "react-icons/lu";
import { useSidebarStore } from "@/store/zustand/useSidebarStore";
import rawProfile from "@/features/dashboard/data/adminProfileDummy.json";
import Link from "next/link";

console.log(rawProfile)

const Header = () => {
  // const { toggleSidebar } = useSidebarStore();
  const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between bg-white border-b border-gray-200 px-4 sm:px-6">
      {/* Mobile Menu & Search */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-md cursor-pointer"
        >
          <LuMenu className="w-6 h-6" />
        </button>

        {/* <div className="hidden sm:flex items-center relative w-64">
          <LuSearch className="absolute left-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:border-[#00a878] focus:bg-white transition-all"
          />
        </div> */}
      </div>

      {/* Notifications & Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full cursor-pointer relative">
          <LuBell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </button>

        <div className="h-8 w-px bg-gray-200 mx-1"></div> */}

        <Link href="/profile" className="flex items-center gap-3 cursor-pointer p-1 pr-2 hover:bg-gray-50 rounded-full transition-colors">
          <div className="w-9 h-9 rounded-full bg-[#00a878]/10 flex items-center justify-center text-[#00a878]">
            {rawProfile?.avatar ? (
              <img
                src={rawProfile.avatar}
                alt={rawProfile?.fullName || "User Avatar"}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <LuUser className="w-5 h-5" />
              </div>
            )}
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-semibold text-gray-800 leading-tight">{rawProfile.fullName}</span>
            <span className="text-xs text-gray-500">{rawProfile.role}</span>
          </div>
        </Link>
      </div>
    </header>
  )
}

export default Header
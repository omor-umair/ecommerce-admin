"use client";

import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useSidebarStore } from "@/store/zustand/useSidebarStore";

const AdminShell = ({ children }) => {
  // const { isOpen, closeSidebar } = useSidebarStore();
  const isOpen = useSidebarStore((state) => state.isOpen);
  const closeSidebar = useSidebarStore((state) => state.closeSidebar);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-63 md:flex-col md:fixed md:inset-y-0 z-30">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm"
            onClick={closeSidebar}
          />
          <div className="relative flex w-63 max-w-xs flex-col bg-white h-full shadow-xl">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 w-full md:pl-63">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 sm:px-5 sm:py-3">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminShell;
import { create } from "zustand";

export const useSidebarStore = create((set) => ({
  // মোবাইলের জন্য সাইডবার স্টেট
  isOpen: false,
  toggleSidebar: () => set((state) => ({ isOpen: !state.isOpen })),
  closeSidebar: () => set({ isOpen: false }),

  // ✅ সাব-মেনু ওপেন/ক্লোজ করার স্টেট (নতুন যোগ করা হলো)
  openSubmenu: null, 
  setOpenSubmenu: (name) => set((state) => ({ 
    openSubmenu: state.openSubmenu === name ? null : name 
  })),
}));
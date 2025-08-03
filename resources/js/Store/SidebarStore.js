import { create } from 'zustand';

const useSidebarStore = create((set) => ({
    isSidebarClosed: false,
    toggleSidebar: () => set((state) => ({ isSidebarClosed: !state.isSidebarClosed })),
}));

export default useSidebarStore;

import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("TalkBit-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("TalkBit-theme", theme);
    set({ theme });
  },
}));

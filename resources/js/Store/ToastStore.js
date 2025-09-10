// toastStore.js
import { create } from "zustand";
import Swal from "sweetalert2";

// Buat fungsi helper untuk bikin mixin agar tidak duplikatif
const createToast = (icon, color, titleColor) =>
  Swal.mixin({
    toast: true,
    position: "top-end",
    icon,
    iconColor: color,
    showConfirmButton: false,
    showCloseButton: true,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      popup: "rounded-lg shadow-md bg-white px-3 py-3 flex items-center",
      title: `text-sm font-bold ${titleColor}`,
      htmlContainer: "!text-xs font-regular text-black",
      closeButton: "text-black hover:text-gray-600",
    },
    didOpen: (toast) => {
      toast.addEventListener("mouseenter", Swal.stopTimer);
      toast.addEventListener("mouseleave", Swal.resumeTimer);
    },
  });

export const useToastStore = create(() => ({
  success: createToast("success", "blue", "text-blue-700"),
  error: createToast("error", "red", "text-red-700"),
  warning: createToast("warning", "orange", "text-orange-700"),
}));

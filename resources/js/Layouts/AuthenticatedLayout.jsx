import { usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import Header from "./Components/Header";
import clsx from "clsx";
import Sidebar from "./Components/Sidebar";
import Swal from "sweetalert2";
import useSidebarStore from "@/Store/SidebarStore";
import Pusher from "pusher-js";
import Echo from "laravel-echo";

export default function AuthenticatedLayout({ children }) {
    const user = usePage().props.auth.user;

    const { props } = usePage();
    const { success, error } = props.flash || {};

    useEffect(() => {
        if (success) {
            Swal.fire({
                icon: "success",
                title: "Success",
                text: success,
                toast: true,
                position: "top-end",
                timer: 3000,
                showConfirmButton: false,
            });
        }

        if (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error,
                toast: true,
                position: "top-end",
                timer: 3000,
                showConfirmButton: false,
            });
        }
    }, [success, error]);

    const name = "Coffee";

    const { isSidebarClosed, toggleSidebar } = useSidebarStore();

    const [message, setMessage] = useState("");
    const [hasNewNotification, setHasNewNotification] = useState(false);


    useEffect(() => {
        window.Pusher = Pusher;

        window.Echo = new Echo({
            broadcaster: "pusher",
            key: import.meta.env.VITE_PUSHER_APP_KEY,
            cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER,
            forceTLS: true,
            encrypted: true,
        });

        const channel = window.Echo.channel("payment-channel");

        channel.listen(".payment-success", (e) => {
            const newMessage = `Transaksi baru atas nama ${e.nama_pelanggan}!`;
            setMessage(newMessage);
            setHasNewNotification(true);

            Swal.fire({
                title: "🚀 Transaksi Baru Diterima!",
                html: `<strong>${newMessage}</strong>`,
                icon: "success",
                background: "#f0f9ff",
                color: "#333",
                showConfirmButton: true,
                confirmButtonText: "Lihat Detail",
                customClass: {
                    popup: "rounded-xl shadow-lg border border-blue-200",
                    title: "text-lg font-semibold",
                    confirmButton:
                        "bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md",
                },
                timer: 5000,
                timerProgressBar: true,
            });
        });

        return () => {
            window.Echo.leave("payment-channel");
        };
    }, []);

    return (
        <div
            className={clsx(
                "relative overflow-x-hidden md:h-screen lg:grid grid-cols-1 gap-3 max-w-screen-sm md:max-w-full bg-white transition-all duration-1000",
                isSidebarClosed ? "md:pl-20 lg:pl-28" : "md:pl-56 lg:pl-72"
            )}
        >
            <Sidebar
                name={name}
                user={user}
                isSidebarClosed={isSidebarClosed}
                toggleSidebar={toggleSidebar}
            />

            <div className="bg-transparent p-5 lg:min-h-[50vh]">
                <Header
                    name={name}
                    user={user}
                    isSidebarClosed={isSidebarClosed}
                    isNewMessageReceive={hasNewNotification}
                    onNotificationRead={() => setHasNewNotification(false)}
                />
                {children}
            </div>

            {/* <BottomNav isDarkMode={isDarkMode} /> */}
        </div>
    );
}

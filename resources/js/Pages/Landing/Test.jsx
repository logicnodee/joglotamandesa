import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { useEffect, useState } from "react";
// import echo from "../utils/echo"; // contoh path

export default function Test() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        window.Pusher = Pusher;

        console.log("Connecting to Pusher...");

        window.Echo = new Echo({
            broadcaster: "pusher",
            key: import.meta.env.VITE_PUSHER_APP_KEY,
            cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER,
            forceTLS: true,
            encrypted: true,
        });

        window.Echo.channel("payment-channel").listen(
            ".payment-success",
            (e) => {
                console.log("Data event diterima di React:", e);
                setMessage(`Transaksi #${e.transactionId} berhasil!`);
            }
        );

        return () => {
            window.Echo.leave("payment-channel");
        };
    }, []);

    // useEffect(() => {
    //     const channel = echo.channel("payment-channel").listen(".payment-success", (e) => {
    //         console.log("Data event:", e);
    //         setMessage(`Transaksi #${e.transactionId} berhasil!`);
    //     });

    //     return () => {
    //         channel.unsubscribe();
    //     };
    // }, []);

    return (
        <div className="p-4">
            <h1 className="text-lg font-bold">Test Pusher Notification</h1>
            {message && (
                <div className="mt-4 p-3 bg-green-500 text-white rounded-md">
                    {message}
                </div>
            )}
        </div>
    );
}

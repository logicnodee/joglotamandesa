import React from "react";

export default function Aborted() {
    return (
        <div className="relative h-screen w-screen bg-black overflow-hidden text-green-500 font-mono">
            {/* Matrix Code Rain Background */}
            <div className="absolute inset-0 z-0 matrix-animation"></div>

            {/* Intimidating Message */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 uppercase tracking-widest animate-pulse">
                    ACCESS DENIED
                </h1>
                <p className="text-lg md:text-2xl max-w-2xl mb-6">
                    Kami mendeteksi aktivitas mencurigakan dari permintaan Anda.
                    Sistem telah membatalkan permintaan ini untuk melindungi
                    integritas data. Jika Anda berniat melakukan serangan,
                    ketahuilah: *Kami memantau Anda.*
                </p>
                <p className="text-sm md:text-md text-green-400">
                    IP Anda, fingerprint browser, dan seluruh jejak digital
                    telah direkam. Dunia maya tak seleluasa yang Anda kira.
                </p>
            </div>
        </div>
    );
}

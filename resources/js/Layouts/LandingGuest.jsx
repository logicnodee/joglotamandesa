import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react"; // ikon dari lucide-react
import { Toaster } from "react-hot-toast";
import clsx from "clsx";

export default function LandingGuest({ children }) {
    const [isOpen, setIsOpen] = useState(false);

        const { url } = usePage();


    // mudah dikelola: cukup tambah/edit disini
    const navLinks = [
        { name: "Home", href: route("index"), url: "/" },
        { name: "About", href: route("about"), url: "/about" },
        { name: "Menu", href: route("menues"), url: "/menu" },
        { name: "Gallery", href: route("gallery"), url: "/gallery" },
        { name: "Terms & Condition", href: route("terms"), url: "/terms-and-condition" },
        { name: "Privacy Policy", href: route("privacy"), url: "/privacy-policy" },
    ];

    return (
        <>
        <Toaster position="top-right" reverseOrder={false} />
            <nav className="sticky top-0 w-full bg-white z-50 shadow">
                <div className="flex items-center justify-between md:px-20 px-5 py-3">
                    {/* Logo */}
                    <Link
                        href={route("index")}
                        className="flex items-center gap-2"
                    >
                        <div className="w-[50px] h-[50px] flex items-center justify-center overflow-hidden rounded-full">
                            <img
                                src={import.meta.env.VITE_APP_LOGO || "/assets/cinamon-logo.png"}
                                className="w-full h-full object-cover"
                                alt="Joglo Taman Desa Logo"
                            />
                        </div>
                        <h1 className="text-sm font-bold text-redbrown">
                            Joglo Taman Desa{" "}
                            <span className="block text-xs font-regular text-black">
                                
                            </span>
                        </h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={clsx("text-sm font-bold transition-colors border-b border-transparent", url == link.url ? "text-redbrown !border-redbrown" : "text-black")}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                    

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-redbrown"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="md:hidden bg-white px-5 pb-5 pt-5 shadow"
                        >
                            <div className="flex flex-col gap-3">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="text-sm font-bold text-redbrown hover:text-black transition-colors"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Reservation Bar */}
                {url != '/products' && url != '/menu' && (
                    <div className="py-4 px-5 flex items-center gap-2 justify-center bg-redbrown">
                    <h1 className="md:text-sm hidden md:flex text-xs font-bold text-white text-center">
                        Hubungi kami untuk melakukan reservasi atau bertanya!
                    </h1>
                    <h1 className="md:text-sm md:hidden text-xs font-bold text-white text-center">
                        Lakukan Reservasi
                    </h1>
                    <a
                        href={`https://wa.me/62${(import.meta.env.VITE_APP_WA || "81233884553").replace(/^0+/, '')}`}
                        className="px-5 py-1 rounded-xl bg-white md:text-sm text-xs md:font-bold text-redbrown hover:bg-gray-100 transition-colors"
                    >
                        Reservasi
                    </a>
                </div>
                )}
            </nav>
            {children}
        </>
    );
}

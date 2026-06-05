/* eslint-disable react/prop-types */
import clsx from "clsx";
import {
    BiCategoryAlt,
    BiChevronDown,
    BiChevronLeft,
    BiChevronRight,
} from "react-icons/bi";
import { BsBoxSeam, BsDatabase, BsGear } from "react-icons/bs";
import {
    PiChartBarDuotone,
    PiChartLineUp,
    PiChartPieDuotone,
    PiHandCoins,
    PiUser,
} from "react-icons/pi";
import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";

const Sidebar = ({ isSidebarClosed, toggleSidebar, user, name }) => {
    const { url } = usePage();

    const [openDropdowns, setOpenDropdowns] = useState({
        manajemen: url.startsWith('/dashboard/user') || url.startsWith('/dashboard/categorie') || url.startsWith('/dashboard/product'),
    });
    const toggleDropdown = (key) => {
        setOpenDropdowns((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    return (
        <nav
            id="navbar"
            className={clsx(
                " bg-white relative h-full py-5 shadow-xl transition-all duration-700 md:flex flex-col justify-between hidden z-[49]",
                isSidebarClosed
                    ? "w-max"
                    : "w-[300px]"
            )}
        >
            <div
                className={clsx(
                    "overflow-y-auto overflow-x-hidden",
                    isSidebarClosed ? "md:px-2 lg:px-5" : "px-5"
                )}
            >
                <div className="flex items-center gap-1 pl-1">
                    <img src={import.meta.env.VITE_APP_LOGO || "/assets/cinamon-logo.png"} width={50} className="rounded-full" alt="" />
                    {!isSidebarClosed && (
                        <h1
                            className={clsx(
                                "text-sm text-black font-bold tracking-wide"
                            )}
                        >
                            {name}
                            <span className="block font-regular text-black text-xs">Restoran</span>
                        </h1>
                    )}
                </div>
                <ul
                    className={clsx(
                        "mt-10 flex flex-col gap-2",
                        isSidebarClosed ? "items-center" : ""
                    )}
                >
                    {/* link to dashboard */}
                    <li>
                        <Link
                            href={route("dashboard")}
                            className={clsx(
                                "flex items-center gap-2 transition rounded-md font-bold group hover:text-redbrown",
                                isSidebarClosed ? "p-2" : "pl-2",
                                url == "/dashboard" &&
                                    "!text-redbrown "
                            )}
                        >
                            <span className="">
                                <PiChartPieDuotone className="w-5 h-5" />
                            </span>
                            {!isSidebarClosed && (
                                <span className="text-sm py-2">
                                    Dashboard
                                </span>
                            )}
                        </Link>
                    </li>


                    <li>
                        <button
                            onClick={() => toggleDropdown("manajemen")}
                            className={clsx(
                                "flex items-center relative font-bold justify-between gap-2 transition rounded-md group w-full text-start hover:text-redbrown",
                                isSidebarClosed ? "p-2" : "pl-2 pr-2"
                            )}
                        >
                            <div className="flex items-center gap-2">
                                <span>
                                    <BsDatabase className="w-5 h-5" />
                                </span>
                                {!isSidebarClosed && (
                                    <span className="text-sm py-2">
                                        Kelola Data
                                    </span>
                                )}
                            </div>

                            <span className="absolute top-2 text-black -right-2">
                                {openDropdowns.manajemen ? (
                                    <BiChevronDown />
                                ) : (
                                    <BiChevronRight />
                                )}
                            </span>
                        </button>
                    </li>

                    {openDropdowns.manajemen && (
                        <div
                            className={clsx(
                                
                                isSidebarClosed
                                    ? "!bg-transparent flex flex-col gap-2"
                                    : "rounded-md pl-2"
                            )}
                        >
                            {user?.role == "admin" && (
                                <li>
                                    <Link
                                        href={"/dashboard/users"}
                                        className={clsx(
                                            "flex items-center gap-2 transition rounded-md group font-bold hover:text-redbrown",
                                            isSidebarClosed
                                                ? "p-2 hover:bg-base-200 hover:!text-dark"
                                                : "pl-2",
                                            url == "/dashboard/users" &&
                                                "!text-redbrown "
                                        )}
                                    >
                                        <span className="">
                                            <PiUser className="w-5 h-5" />
                                        </span>
                                        {!isSidebarClosed && (
                                            <span className="text-sm py-2">
                                                Pengguna
                                            </span>
                                        )}
                                    </Link>
                                </li>
                            )}
                            <li>
                                <Link
                                    href={"/dashboard/categories"}
                                    className={clsx(
                                        "flex items-center gap-2 transition rounded-md group font-bold hover:text-redbrown",
                                        isSidebarClosed
                                            ? "p-2 hover:bg-base-200 hover:!text-dark"
                                            : "pl-2",
                                        url == "/dashboard/categories" &&
                                            "!text-redbrown "
                                    )}
                                >
                                    <span className="">
                                        <BiCategoryAlt className="w-5 h-5" />
                                    </span>
                                    {!isSidebarClosed && (
                                        <span className="text-sm py-2">
                                            Kategori Produk
                                        </span>
                                    )}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={"/dashboard/products"}
                                    className={clsx(
                                        "flex items-center gap-2 transition rounded-md group font-bold hover:text-redbrown",
                                        isSidebarClosed
                                            ? "p-2 hover:bg-base-200 hover:!text-dark"
                                            : "pl-2",
                                        url == "/dashboard/products" &&
                                            "!text-redbrown "
                                    )}
                                >
                                    <span className="">
                                        <BsBoxSeam className="w-5 h-5" />
                                    </span>
                                    {!isSidebarClosed && (
                                        <span className="text-sm py-2">
                                            Produk
                                        </span>
                                    )}
                                </Link>
                            </li>
                        </div>
                    )}

                    {/* link to transaction */}
                    {/* <li>
                        <Link
                            href={route("dashboard.transactions.add")}
                            className={clsx(
                                "flex items-center gap-2 transition rounded-md group font-bold hover:text-redbrown",
                                isSidebarClosed ? "p-2" : "pl-2",
                                url == "/dashboard/transactions/create" &&
                                    "!text-redbrown "
                            )}
                        >
                            <span className="">
                                <PiNotePencilDuotone className="w-5 h-5" />
                            </span>
                            {!isSidebarClosed && (
                                <span className="text-sm py-2">
                                    Transaksi Baru
                                </span>
                            )}
                        </Link>
                    </li> */}
                    <li>
                        <Link
                            href={route("dashboard.transactions")}
                            className={clsx(
                                "flex items-center gap-2 transition rounded-md group font-bold hover:text-redbrown",
                                isSidebarClosed ? "p-2" : "pl-2",
                                url == "/dashboard/transactions" &&
                                    "!text-redbrown "
                            )}
                        >
                            <span className="">
                                <PiHandCoins className="w-5 h-5" />
                            </span>
                            {!isSidebarClosed && (
                                <span className="text-sm py-2">
                                    Transaksi
                                </span>
                            )}
                        </Link>
                    </li>

                    {/* laporan penjualan */}
                    <li>
                        <Link
                            href={route("dashboard.reviews.transaction")}
                            className={clsx(
                                "flex items-center gap-2 transition rounded-md group font-bold hover:text-redbrown",
                                isSidebarClosed ? "p-2" : "pl-2",
                                url == "/dashboard/review/transactions" &&
                                    "!text-redbrown "
                            )}
                        >
                            <span className="">
                                <PiChartBarDuotone className="w-5 h-5" />
                            </span>
                            {!isSidebarClosed && (
                                <span className="text-sm py-2">
                                    Laporan Penjualan
                                </span>
                            )}
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={route("dashboard.reviews.product")}
                            className={clsx(
                                "flex items-center gap-2 transition rounded-md group font-bold hover:text-redbrown",
                                isSidebarClosed ? "p-2" : "pl-2",
                                url == "/dashboard/review/products" &&
                                    "!text-redbrown "
                            )}
                        >
                            <span className="">
                                <PiChartLineUp className="w-5 h-5" />
                            </span>
                            {!isSidebarClosed && (
                                <span className="text-sm py-2">
                                    Review Produk
                                </span>
                            )}
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={route("dashboard.settings")}
                            className={clsx(
                                "flex items-center gap-2 transition rounded-md group font-bold hover:text-redbrown",
                                isSidebarClosed ? "p-2" : "pl-2",
                                url == "/dashboard/setting" &&
                                    "!text-redbrown "
                            )}
                        >
                            <span className="">
                                <BsGear className="w-5 h-5" />
                            </span>
                            {!isSidebarClosed && (
                                <span className="text-sm py-2">
                                    Setting
                                </span>
                            )}
                        </Link>
                    </li>
                </ul>
            </div>


            <div className="absolute top-3 -right-4 ">
                <button
                    id="closeSidebar"
                    onClick={toggleSidebar}
                    className=" bg-redbrown text-white p-1 rounded-full shadow-xl"
                >
                    {isSidebarClosed ? (
                        <BiChevronRight className="w-5 h-5" />
                    ) : (
                        <BiChevronLeft className="w-5 h-5" />
                    )}
                </button>
            </div>
        </nav>
    );
};

export default Sidebar;

import { Link, usePage } from "@inertiajs/react";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import useSidebarStore from "@/Store/SidebarStore";
import axios from "axios";
import { useEffect, useState } from "react";

export default function AuthenticatedLayout({ children }) {
    const user = usePage().props.auth.user;

    const name = "Joglo Taman Desa";

    const { isSidebarClosed, toggleSidebar } = useSidebarStore();

    const [lowStockProducts, setLowStockProducts] = useState([]);

    useEffect(() => {
        axios.get("/api/check/stock").then((res) => {
            setLowStockProducts(res.data);
        });
    }, []);

    const handleUpdate = async (product, e) => {
        e.preventDefault();
        try {
            await axios.post(`/api/products/${product.id}/deactivate`);
            setLowStockProducts((prev) =>
                prev.filter((p) => p.id !== product.id)
            );
        } catch (err) {
            console.error(err);
        }
    };
    

    return (
        <div className="w-full h-screen overflow-hidden flex bg-gray-200/50">
            <Sidebar
                name={name}
                user={user}
                isSidebarClosed={isSidebarClosed}
                toggleSidebar={toggleSidebar}
            />

            <div className="bg-transparent h-screen overflow-y-auto w-full">
                <Header
                    name={name}
                    user={user}
                    isSidebarClosed={isSidebarClosed}
                />
                <div className="px-5">{children}</div>
            </div>

            {lowStockProducts.length > 0 && (
                <div className="fixed right-5 bottom-5 w-[350px] bg-white rounded-xl shadow-xl p-4 space-y-2">
                    {lowStockProducts.map((product) => (
                        <div
                            key={product.id}
                            className="flex items-center justify-between border-b pb-2 last:border-b-0"
                        >
                            <div className="flex items-start gap-2">
                                <div className="w-10 h-10 flex items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                                    <img
                                        src={import.meta.env.VITE_APP_LOGO || "/assets/cinamon-logo.png"}
                                        alt="Logo"
                                    />
                                </div>
                                <h1 className="text-sm font-bold text-black">
                                    {product.name}
                                    <span className="block text-sm font-bold text-red-800">
                                        Stok Tersisa {product.stock}
                                    </span>
                                </h1>
                            </div>
                            <div className="flex items-center gap-2">
                                <Link
                                    className="text-xs font-normal bg-indigo-700 text-white px-2 py-1 rounded-xl"
                                    href={route("dashboard.products.edit", product.id)}
                                >
                                    Update
                                </Link>
                                <button
                                    className="text-xs font-normal bg-red-700 text-white px-2 py-1 rounded-xl"
                                    onClick={(e) => handleUpdate(product, e)}
                                >
                                    Nonaktifkan
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

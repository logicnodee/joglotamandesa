import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";
import clsx from "clsx";
import { useMemo, useState } from "react";
import { BiSearch } from "react-icons/bi";
import Swal from "sweetalert2";
const Index = ({ auth, categories }) => {
    const [search, setSearch] = useState("");
    const [selectedIds, setSelectedIds] = useState([]);
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    // fitur bulk delete
    const handleSelect = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
    };

    const isSelected = (id) => selectedIds.includes(id);

    const handleBulkDelete = () => {
        Swal.fire({
            title: "Hapus Data Terpilih?",
            text: "Tindakan ini akan menghapus secara permanen kategori produk dan semua produk yang terkait kategori ini!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, Hapus",
            cancelButtonText: "Batal",
            reverseButtons: true,
            confirmButtonColor: "#ef4444", // Tailwind red-500
            cancelButtonColor: "#9ca3af", // Tailwind gray-400
            customClass: {
                popup: "rounded-lg shadow-lg",
                title: "text-xl font-semibold text-gray-800",
                htmlContainer: "text-gray-600",
                confirmButton:
                    "bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600",
                cancelButton:
                    "bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400",
            },
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(
                    route("dashboard.categories.bulkDelete"),
                    { ids: selectedIds },
                    {
                        preserveScroll: true,
                        onSuccess: () => {
                            setSelectedIds([]);
                            Swal.fire({
                                title: "Berhasil!",
                                text: "Data berhasil dihapus.",
                                icon: "success",
                                confirmButtonText: "OK",
                                customClass: {
                                    popup: "rounded-lg shadow",
                                    title: "text-lg font-semibold",
                                    confirmButton:
                                        "bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700",
                                },
                            });
                        },
                    }
                );
            }
        });
    };

    // fungsi single delete
    const handleSingleDelete = (id) => {
        Swal.fire({
            title: "Yakin ingin menghapus data ini?",
            text: "Tindakan ini akan menghapus secara permanen kategori produk dan semua produk yang terkait kategori ini!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, Hapus",
            cancelButtonText: "Batal",
            reverseButtons: true,
            confirmButtonColor: "#ef4444", // Tailwind red-500
            cancelButtonColor: "#9ca3af", // Tailwind gray-400
            customClass: {
                popup: "rounded-lg shadow-lg",
                title: "text-xl font-semibold text-gray-800",
                htmlContainer: "text-gray-600",
                confirmButton:
                    "bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600",
                cancelButton:
                    "bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400",
            },
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route("dashboard.categories.destroy", id), {
                    preserveScroll: true,
                    onSuccess: () => {
                        Swal.fire(
                            "Terhapus!",
                            "Data berhasil dihapus.",
                            "success"
                        );
                    },
                });
            }
        });
    };

    // fitur pencarian client side
    const filteredCategories = useMemo(() => {
        return categories.filter((category) =>
            [category.category_name]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [search, categories]);

    // fitur pagination

    const paginatedCategories = useMemo(() => {
        const start = (currentPage - 1) * perPage;
        return filteredCategories.slice(start, start + perPage);
    }, [filteredCategories, currentPage, perPage]);

    const totalPages = Math.ceil(filteredCategories.length / perPage);

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Kategori Produk" />

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20">
                <div className="md:flex items-center justify-between">
                    <h1 className="text-xl font-bold text-black">Kategori Produk</h1>
                    <span className="md:text-sm text-xs font-normal text-black/70">
                        Dashboard &gt;{" "}
                        <span className="font-medium text-black">Categories</span>
                    </span>
                </div>
                <div className="w-full h-full border rounded-md mt-5 overflow-hidden">
                    <div className="flex items-center justify-between p-4">
                        <h1 className="text-xl font-medium text-black">Data</h1>
                        <Link
                            href={route("dashboard.categories.add")}
                            className="primary-button-sm"
                        >
                            Buat baru
                        </Link>
                    </div>
                    <div className="w-full h-full border-y">
                        {/* Heading */}
                        <div className="flex md:flex-row flex-col md:items-center md:justify-between p-5 ">
                            <div className="flex items-center gap-3 md:mb-0 mb-2">
                                <span className="text-xs md:text-sm font-normal text-black">
                                    Show
                                </span>
                                <select
                                    value={perPage}
                                    onChange={(e) => {
                                        setPerPage(parseInt(e.target.value));
                                        setCurrentPage(1);
                                    }}
                                    className="rounded-md text-xs md:text-sm font-bold text-black"
                                >
                                    <option value="10">10</option>
                                    <option value="50">50</option>
                                    <option value="100">100</option>
                                </select>
                                <span className="text-xs md:text-sm font-normal text-black">
                                    Entries
                                </span>
                            </div>
                            <div className="flex md:flex-row flex-col md:items-center gap-3">
                                {selectedIds.length > 0 && (
                                    <button
                                        className="danger-button-sm md:order-1 order-2"
                                        onClick={() => handleBulkDelete()}
                                    >
                                        Hapus Pilihan
                                    </button>
                                )}
                                <form className="pl-3 pr-2 py-1.5 md:order-2 order-1 shadow bg-neutral-50 flex items-center rounded-md gap-2">
                                    <label htmlFor="search">
                                        <BiSearch width={8} height={8} />
                                    </label>
                                    <input
                                        type="text"
                                        id="search"
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="py-1.5 bg-transparent text-sm w-full font-normal text-black outline-none"
                                        placeholder="Search.."
                                        autoComplete="off"
                                    />
                                </form>
                            </div>
                        </div>

                        <div className="w-full overflow-x-auto">
                            {/* table */}
                            <table className="w-full">
                                <tr className="">
                                    <th className="border border-neutral-100 py-3 text-center px-3 text-sm font-medium text-black">
                                        {""}
                                    </th>
                                    <th className="border border-neutral-100 py-3 text-start px-3 text-sm font-medium text-black">
                                        #
                                    </th>
                                    <th className="border border-neutral-100 py-3 text-start px-3 text-sm font-medium text-black">
                                        Kategori Produk
                                    </th>
                                    
                                    <th className="border border-neutral-100 py-3 text-start px-3 text-sm font-medium text-black">
                                        Action
                                    </th>
                                </tr>
                                {paginatedCategories?.map((category, i) => (
                                    <tr key={i} className="">
                                        <td className=" capitalize py-3 text-center px-3 text-sm font-normal text-black">
                                            <input
                                                type="checkbox"
                                                checked={isSelected(
                                                    category.id
                                                )}
                                                onChange={() =>
                                                    handleSelect(category.id)
                                                }
                                            />
                                        </td>
                                        <td className=" capitalize py-3 text-start px-3 text-sm font-normal text-black">
                                            {(currentPage - 1) * perPage +
                                                i +
                                                1}
                                        </td>
                                        <td className=" capitalize py-3 text-start px-3 text-sm font-normal text-black">
                                            {category.category_name}
                                        </td>
                                        
                                        <td className=" py-3 text-start px-3 text-sm font-normal text-black flex items-center gap-2">
                                            <Link
                                                href={route("dashboard.categories.edit" , category.id)}
                                                className="primary-button-xs"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                            className="danger-button-xs"
                                                onClick={() =>
                                                    handleSingleDelete(category.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </table>
                        </div>

                        {/* footer pagination */}
                        <div className="flex justify-end items-center gap-2 px-4 py-2 border-t">
                            {Array.from(
                                { length: totalPages },
                                (_, i) => i + 1
                            ).map((page) => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={clsx(
                                        "px-4 py-2 border rounded text-sm font-medium",
                                        currentPage === page
                                            ? "bg-blue-100 border border-transparent text-blue-700"
                                            : "bg-white border border-transparent text-black hover:bg-blue-100 hover:text-blue-700 transition"
                                    )}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Index;

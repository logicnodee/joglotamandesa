import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";
import clsx from "clsx";
import { useMemo, useState } from "react";
import { BiSearch } from "react-icons/bi";
import Swal from "sweetalert2";
const Index = ({ auth, users }) => {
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
            text: "Tindakan ini tidak dapat dibatalkan!",
            showCancelButton: true,
            confirmButtonText: "Ya, Hapus",
            cancelButtonText: "Batal",
            reverseButtons: true,
            customClass: {
                popup: "rounded-lg shadow-lg pt-5",
                title: "text-sm font-semibold text-gray-800",
                htmlContainer: "text-gray-600 text-xs",
                confirmButton:
                    "bg-black px-5 py-2 rounded-xl text-white text-sm hover:bg-red-500",
                cancelButton:
                    "bg-neutral-50 !border border-black text-sm px-5 py-2 rounded-xl text-black hover:bg-black hover:text-white",
            },
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(
                    route("dashboard.users.bulkDelete"),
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
            text: "Tindakan ini tidak dapat dibatalkan!",
            showCancelButton: true,
            confirmButtonText: "Ya, Hapus",
            cancelButtonText: "Batal",
            reverseButtons: true,
            customClass: {
                popup: "rounded-lg shadow-lg pt-5",
                title: "text-sm font-semibold text-gray-800",
                htmlContainer: "text-gray-600 text-xs",
                confirmButton:
                    "bg-black px-5 py-2 rounded-xl text-white text-sm hover:bg-red-500",
                cancelButton:
                    "bg-neutral-50 !border border-black text-sm px-5 py-2 rounded-xl text-black hover:bg-black hover:text-white",
            },
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route("dashboard.users.destroy", id), {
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
    const filteredUsers = useMemo(() => {
        return users.filter((user) =>
            [user.name, user.username, user.role, user.department]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [search, users]);

    // fitur pagination

    const paginatedUsers = useMemo(() => {
        const start = (currentPage - 1) * perPage;
        return filteredUsers.slice(start, start + perPage);
    }, [filteredUsers, currentPage, perPage]);

    const totalPages = Math.ceil(filteredUsers.length / perPage);

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Data Pengguna" />

            <div className="w-full px-2 pb-32">
                
                <div className="w-full h-full rounded-xl mt-5 overflow-hidden bg-white shadow-xl shadow-xl">
                    <div className="flex items-center justify-between p-4">
                        <h1 className="text-xl font-medium text-black">Data Pengguna</h1>
                        <Link
                            href={route("dashboard.users.add")}
                            className="text-xs font-bold text-white bg-black px-5 py-2 rounded-3xl"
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
                                        className="text-xs font-medium text-red-500 border border-red-500 rounded-3xl px-5 py-2 md:order-1 order-2 hover:bg-red-500 hover:text-white transition"
                                        onClick={() => handleBulkDelete()}
                                    >
                                        Hapus Pilihan
                                    </button>
                                )}
                                <form className="flex items-center gap-2">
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
                                        Name
                                    </th>
                                    <th className="border border-neutral-100 py-3 text-start px-3 text-sm font-medium text-black">
                                        Username
                                    </th>
                                    <th className="border border-neutral-100 py-3 text-start px-3 text-sm font-medium text-black">
                                        Role
                                    </th>
                                    <th className="border border-neutral-100 py-3 text-start px-3 text-sm font-medium text-black">
                                        Department
                                    </th>
                                    <th className="border border-neutral-100 py-3 text-start px-3 text-sm font-medium text-black">
                                        Action
                                    </th>
                                </tr>
                                {paginatedUsers?.map((user, i) => (
                                    <tr key={i} className="">
                                        <td className=" capitalize py-3 text-center px-3 text-sm font-normal text-black">
                                            {user.id !== auth.user.id && (
                                                <input
                                                    type="checkbox"
                                                    checked={isSelected(
                                                        user.id
                                                    )}
                                                    onChange={() =>
                                                        handleSelect(user.id)
                                                    }
                                                />
                                            )}
                                        </td>
                                        <td className=" capitalize py-3 text-start px-3 text-sm font-normal text-black">
                                            {(currentPage - 1) * perPage +
                                                i +
                                                1}
                                        </td>
                                        <td className=" capitalize py-3 text-start px-3 text-sm font-normal text-black">
                                            {user.name}
                                        </td>
                                        <td className=" py-3 text-start px-3 text-sm font-normal text-black">
                                            {user.username}
                                        </td>
                                        <td className=" capitalize py-3 text-start px-3 text-sm font-normal">
                                            
                                                {user.role}
                                        </td>
                                        <td className=" capitalize py-3 text-start px-3 text-sm font-normal text-black">
                                            {user.department}
                                        </td>
                                        <td className=" py-3 text-start px-3 text-sm font-normal text-black flex items-center gap-2">
                                            <Link
                                                href={route("dashboard.users.edit" , user.id)}
                                                className="primary-button-sm"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                            className="danger-button-sm"
                                                onClick={() =>
                                                    handleSingleDelete(user.id)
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

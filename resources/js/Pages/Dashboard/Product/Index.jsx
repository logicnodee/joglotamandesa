import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";
import { BiSearch } from "react-icons/bi";
import Swal from "sweetalert2";
import { PencilIcon, TrashIcon } from "@heroicons/react/16/solid";
import axios from "axios";
import debounce from "lodash.debounce";
import { Spinner } from "@radix-ui/themes";

const Index = ({ auth }) => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);

    const [selectedIds, setSelectedIds] = useState([]);
    const handleSelect = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
    };
    const isSelected = (id) => selectedIds.includes(id);

    // STOCK modal (single)
    const [showStockModal, setShowStockModal] = useState(false);
    const [stockForm, setStockForm] = useState({
        id: null,
        name: "",
        stock: "",
        min_stock: "",
    });
    const [modalLoading, setModalLoading] = useState(false);

    const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    showCloseButton: true,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
        popup: "rounded-lg shadow-md text-xs font-medium",
        title: "text-xs",
        closeButton: "text-xs",
    },
});

const openStockModal = (product, e) => {
    if (e) e.stopPropagation();
    setStockForm({
        id: product.id,
        name: product.name,
        stock: product.stock ?? 0,
        min_stock: product.min_stock ?? 0,
    });
    setShowStockModal(true);
};
const closeStockModal = () => {
    setShowStockModal(false);
    setStockForm({ id: null, name: "", stock: "", min_stock: "" });
    setModalLoading(false);
};

const submitStockUpdate = async () => {
    const stockVal = parseInt(stockForm.stock, 10);
    const minStockVal = parseInt(stockForm.min_stock, 10);

    if (Number.isNaN(stockVal) || stockVal < 0) {
        Toast.fire({
            icon: "error",
            title: "Stok tidak boleh kurang dari 0",
        });
        return;
    }
    if (Number.isNaN(minStockVal) || minStockVal < 0) {
        Toast.fire({
            icon: "error",
            title: "Stok minimum tidak boleh kurang dari 0",
        });
        return;
    }

    try {
        setModalLoading(true);
        await axios.patch(`/api/products/${stockForm.id}`, {
            stock: stockVal,
            min_stock: minStockVal,
        });
        Toast.fire({
            icon: "success",
            title: "Stok berhasil diperbarui",
        });
        closeStockModal();
        fetchProducts();
    } catch (err) {
        console.error(err);
        Toast.fire({
            icon: "error",
            title: "Terjadi kesalahan saat memperbarui stok",
        });
    } finally {
        setModalLoading(false);
    }
};

// BULK stock modal
const [showBulkStockModal, setShowBulkStockModal] = useState(false);
const [bulkStockForm, setBulkStockForm] = useState({
    stock: "",
    min_stock: "",
});
const [bulkLoading, setBulkLoading] = useState(false);

const openBulkStockModal = (e) => {
    if (e) e.stopPropagation();
    if (selectedIds.length === 0) {
        Toast.fire({
            icon: "info",
            title: "Pilih produk terlebih dahulu",
        });
        return;
    }
    setBulkStockForm({ stock: "", min_stock: "" });
    setShowBulkStockModal(true);
};
const submitBulkStockUpdate = async () => {
    const stockVal =
        bulkStockForm.stock === "" ? null : parseInt(bulkStockForm.stock, 10);
    const minStockVal =
        bulkStockForm.min_stock === "" ? null : parseInt(bulkStockForm.min_stock, 10);

    if (stockVal !== null && (Number.isNaN(stockVal) || stockVal < 0)) {
        Toast.fire({
            icon: "error",
            title: "Stok tidak boleh kurang dari 0",
        });
        return;
    }
    if (minStockVal !== null && (Number.isNaN(minStockVal) || minStockVal < 0)) {
        Toast.fire({
            icon: "error",
            title: "Stok minimum tidak boleh kurang dari 0",
        });
        return;
    }
    if (stockVal === null && minStockVal === null) {
        Toast.fire({
            icon: "info",
            title: "Masukkan nilai stok atau stok minimum untuk diupdate",
        });
        return;
    }

    try {
        setBulkLoading(true);
        await axios.post("/api/products/bulk-update-stock", {
            ids: selectedIds,
            stock: stockVal,
            min_stock: minStockVal,
        });
        Toast.fire({
            icon: "success",
            title: "Berhasil mengupdate stok",
        });
        setSelectedIds([]);
        setShowBulkStockModal(false);
        fetchProducts();
    } catch (err) {
        console.error(err);
        Toast.fire({
            icon: "error",
            title: "Terjadi Kesalahan saat mengupdate stok",
        });
    } finally {
        setBulkLoading(false);
    }
};

const Confirm = (title, text, confirmText = "Ya", cancelText = "Batal") => {
    return Swal.fire({
        title: title,
        text: text,
        // icon: "warning",
        showCancelButton: true,
        confirmButtonText: confirmText,
        cancelButtonText: cancelText,
        reverseButtons: true,
        customClass: {
            popup: "rounded-xl shadow-lg p-5",
            title: "text-sm font-semibold text-gray-800",
            htmlContainer: "text-xs text-gray-600",
            confirmButton:
                "bg-black text-white text-xs px-4 py-2 rounded-lg hover:bg-gray-800",
            cancelButton:
                "bg-gray-100 text-gray-800 text-xs px-4 py-2 rounded-lg hover:bg-gray-200",
        },
    });
};

// Toggle availability (single)
const handleToggleAvailability = async (product, e) => {
    if (e) e.stopPropagation();
    const newValue = product.is_stock_available == 0 ? 1 : 0;
    const actionText = newValue == 0 ? "Aktifkan" : "Nonaktifkan";

    const confirm = await Confirm(
        `${actionText} produk?`,
        `Anda akan ${actionText.toLowerCase()} ketersediaan produk "${product.name}"`,
        actionText,
        "Batal"
    );
    if (!confirm.isConfirmed) return;

    try {
        await axios.patch(`/api/products/${product.id}`, {
            is_stock_available: newValue,
        });
        Toast.fire({
            icon: "success",
            title: `Produk berhasil Di ${actionText.toLowerCase()}`,
        });
        fetchProducts();
    } catch (err) {
        console.error(err);
        Toast.fire({
            icon: "error",
            title: "Terjadi Kesalahan saat mengubah data",
        });
    }
};

// Bulk toggle availability
const handleBulkToggleAvailability = async (newValue) => {
    if (selectedIds.length === 0) {
        Toast.fire({
            icon: "info",
            title: "Pilih produk terlebih dahulu",
        });
        return;
    }
    const actionText = newValue == 0 ? "Aktifkan" : "Nonaktifkan";
    const confirm = await Confirm(
        `${actionText} produk terpilih?`,
        `Anda akan ${actionText.toLowerCase()} ${selectedIds.length} produk.`,
        actionText,
        "Batal"
    );
    if (!confirm.isConfirmed) return;

    try {
        await axios.post("/api/products/bulk-toggle-availability", {
            ids: selectedIds,
            is_stock_available: newValue,
        });
        Toast.fire({
            icon: "success",
            title: `Produk berhasil ${actionText.toLowerCase()}`,
        });
        setSelectedIds([]);
        fetchProducts();
    } catch (err) {
        console.error(err);
        Toast.fire({
            icon: "error",
            title: "Terjadi kesalahan saat bulk toggle availability",
        });
    }
};

const formatRupiah = (value) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value);
};

const fetchProducts = async (params = {}) => {
    try {
        setLoading(true);
        const res = await axios.get("/api/products/data", {
            params: {
                search,
                page: currentPage,
                per_page: perPage,
                ...params,
            },
        });
        setProducts(res.data.data);
        setTotalPages(res.data.last_page ?? 1);
    } catch (err) {
        console.error(err);
        Toast.fire({
            icon: "error",
            title: "Tidak dapat memuat produk",
        });
    } finally {
        setLoading(false);
    }
};

const debouncedFetch = useMemo(
    () => debounce(fetchProducts, 500),
    [search, perPage, currentPage]
);

useEffect(() => {
    debouncedFetch();
    return () => debouncedFetch.cancel();
}, [search, perPage, currentPage]);

// existing delete functions (tidy kept)
const handleBulkDelete = () => {
    Confirm(
        "Hapus Data Terpilih?",
        "Tindakan ini tidak dapat dibatalkan!",
        "Ya, Hapus",
        "Batal"
    ).then((result) => {
        if (result.isConfirmed) {
            router.post(
                route("dashboard.products.bulkDelete"),
                { ids: selectedIds },
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        setSelectedIds([]);
                        Toast.fire({
                            icon: "success",
                            title: "Data berhasil dihapus",
                        });
                        fetchProducts();
                    },
                    onError: () => {
                        Toast.fire({
                            icon: "error",
                            title: "Gagal menghapus data",
                        });
                    },
                }
            );
        }
    });
};

const handleSingleDelete = (id, e) => {
    if (e) e.stopPropagation();
    Confirm(
        "Yakin ingin menghapus data ini?",
        "Tindakan ini tidak dapat dibatalkan!",
        "Ya, Hapus",
        "Batal"
    ).then((result) => {
        if (result.isConfirmed) {
            router.delete(route("dashboard.products.destroy", id), {
                preserveScroll: true,
                onSuccess: () => {
                    Toast.fire({
                        icon: "success",
                        title: "Data berhasil dihapus",
                    });
                    fetchProducts();
                },
                onError: () => {
                    Toast.fire({
                        icon: "error",
                        title: "Gagal menghapus data",
                    });
                },
            });
        }
    });
};


    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Data Produk " />

            <div className="w-full bg-white rounded-xl shadow-xl p-5 mt-5">
                <div className="flex items-center justify-between md:border-b md:p-4 pb-4">
                    <h1 className="text-xl font-bold text-black">
                        Daftar Produk
                    </h1>
                    <Link
                        href={route("dashboard.products.add")}
                        className="bg-black text-white text-xs font-bold px-5 py-2 rounded-xl"
                    >
                        Buat baru
                    </Link>
                </div>

                <div className="w-full h-full">
                    {/* Heading / toolbar */}
                    <div className="flex md:flex-row flex-col md:items-center md:justify-between md:p-5 pb-5 gap-4">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-normal text-black">
                                Tampilkan
                            </span>
                            <select
                                value={perPage}
                                onChange={(e) =>
                                    setPerPage(parseInt(e.target.value))
                                }
                                className="rounded-md text-xs font-bold text-black border px-2 py-1"
                            >
                                <option value="10">10</option>
                                <option value="50">50</option>
                                <option value="100">100</option>
                            </select>
                            <span className="text-xs font-normal text-black">
                                Data
                            </span>
                        </div>

                        <div className="flex md:flex-row flex-col md:items-center gap-3">
                            <div className="flex items-center gap-2">
                                {selectedIds.length > 0 ? (
                                    <>
                                        <button
                                            className="text-xs font-medium text-red-700"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleBulkDelete();
                                            }}
                                        >
                                            <span>
                                                Hapus Pilihan (
                                                {selectedIds.length})
                                            </span>
                                        </button>

                                        <button
                                            className="text-xs font-medium text-blue-700"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openBulkStockModal(e);
                                            }}
                                        >
                                            Atur Stok (Bulk)
                                        </button>

                                        <button
                                            className="text-xs font-medium text-blue-700"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleBulkToggleAvailability(0);
                                            }}
                                        >
                                            Aktifkan
                                        </button>

                                        <button
                                            className="text-xs font-medium text-blue-700"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleBulkToggleAvailability(1);
                                            }}
                                        >
                                            Nonaktifkan
                                        </button>
                                    </>
                                ) : (
                                    <span className="text-xs">Dipilih (0)</span>
                                )}
                            </div>

                            <form className="pl-3 pr-2 md:order-2 order-1 border bg-white flex items-center rounded-3xl gap-2">
                                <label htmlFor="search" className="pl-2">
                                    <BiSearch />
                                </label>
                                <input
                                    type="text"
                                    id="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="py-1.5 bg-transparent text-xs w-full font-normal text-black outline-none"
                                    placeholder="Search.."
                                    autoComplete="off"
                                />
                            </form>
                        </div>
                    </div>

                    {loading ? (
                        <div className="w-full h-[50vh] flex items-center gap-2 justify-center">
                            <Spinner size={3} />{" "}
                            <span className="text-sm">Sedang Mencari..</span>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto md:px-5">
                                <table className="w-full text-sm border-collapse">
                                    <thead>
                                        <tr className="border-b border-neutral-200 text-xs text-nowrap">
                                            <th className="py-2 px-4 text-left uppercase font-medium">
                                                {""}
                                            </th>
                                            <th className="py-2 px-4 text-left uppercase font-medium">
                                                #
                                            </th>
                                            <th className="py-2 px-4 text-left uppercase font-medium">
                                                Foto
                                            </th>
                                            <th className="py-2 px-4 text-left uppercase font-medium">
                                                Produk
                                            </th>
                                            <th className="py-2 px-4 text-left uppercase font-medium">
                                                Harga
                                            </th>
                                            <th className="py-2 px-4 text-center uppercase font-medium">
                                                Diskon
                                            </th>
                                            <th className="py-2 px-4 text-left uppercase font-medium">
                                                Harga Jual
                                            </th>
                                            <th className="py-2 px-4 text-center uppercase font-medium">
                                                Stok
                                            </th>
                                            <th className="py-2 px-4 text-center uppercase font-medium">
                                                Stok Minimum
                                            </th>
                                            <th className="py-2 px-4 text-left uppercase font-medium">
                                                Varian
                                            </th>
                                            <th className="py-2 px-4 text-left uppercase font-medium">
                                                Ketersediaan
                                            </th>
                                            <th className="py-2 px-4 text-left uppercase font-medium">
                                                Opsi
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map((product, i) => {
                                            return (
                                                <tr
                                                    key={product.id}
                                                    onClick={() =>
                                                        handleSelect(product.id)
                                                    }
                                                    className={clsx(
                                                        "border-b border-neutral-100 cursor-pointer transition",
                                                        isSelected(product.id)
                                                            ? "bg-blue-700"
                                                            : "bg-white"
                                                    )}
                                                >
                                                    <td className="capitalize py-3 text-center px-3 text-sm font-normal text-black">
                                                        <input
                                                            type="checkbox"
                                                            checked={isSelected(
                                                                product.id
                                                            )}
                                                            onChange={(e) => {
                                                                e.stopPropagation();
                                                                handleSelect(
                                                                    product.id
                                                                );
                                                            }}
                                                            className="w-4 h-4"
                                                        />
                                                    </td>
                                                    <td
                                                        className={clsx(
                                                            "capitalize py-3 text-start px-3 text-sm font-normal text-black",
                                                            isSelected(
                                                                product.id
                                                            ) &&
                                                                "!text-white !font-medium"
                                                        )}
                                                    >
                                                        {(currentPage - 1) *
                                                            perPage +
                                                            i +
                                                            1}
                                                    </td>
                                                    <td className="capitalize py-3 text-start px-3 text-sm font-normal text-black">
                                                        <div className="w-[50px] h-[50px] flex items-center border justify-center overflow-hidden rounded-full">
                                                            <img
                                                                src={`/storage/${product.image}`}
                                                                alt={
                                                                    product.name
                                                                }
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </div>
                                                    </td>
                                                    <td
                                                        className={clsx(
                                                            "capitalize py-3 text-start px-3 text-sm font-normal text-black",
                                                            isSelected(
                                                                product.id
                                                            ) &&
                                                                "!text-white !font-medium"
                                                        )}
                                                    >
                                                        {product.name}
                                                        <span className="block text-xs px-2 py-1 rounded-md bg-orange-100 text-orange-700 w-max">
                                                            {
                                                                product
                                                                    ?.category
                                                                    ?.category_name
                                                            }
                                                        </span>
                                                    </td>
                                                    <td
                                                        className={clsx(
                                                            "py-3 text-start px-3 text-sm font-normal text-black",
                                                            isSelected(
                                                                product.id
                                                            ) &&
                                                                "!text-white !font-medium"
                                                        )}
                                                    >
                                                        {formatRupiah(
                                                            product.price
                                                        )}
                                                    </td>

                                                    <td
                                                        className={clsx(
                                                            "capitalize py-3 text-center px-3 text-sm font-normal text-black",
                                                            isSelected(
                                                                product.id
                                                            ) &&
                                                                "!text-white !font-medium"
                                                        )}
                                                    >
                                                        {product.discount}%
                                                    </td>

                                                    <td
                                                        className={clsx(
                                                            "capitalize py-3 text-start px-3 text-sm font-normal text-black",
                                                            isSelected(
                                                                product.id
                                                            ) &&
                                                                "!text-white !font-medium"
                                                        )}
                                                    >
                                                        {formatRupiah(
                                                            product.total_price
                                                        )}
                                                    </td>

                                                    <td className="capitalize py-3 text-center px-3 text-sm">
                                                        <span
                                                            className={clsx(
                                                                "px-2 py-1 rounded-full text-xs font-medium",
                                                                product.stock <=
                                                                    product.min_stock
                                                                    ? "bg-red-100 text-red-700"
                                                                    : "bg-blue-100 text-blue-700"
                                                            )}
                                                        >
                                                            {product.stock}
                                                        </span>
                                                    </td>
                                                    <td
                                                        className={clsx(
                                                            "capitalize py-3 text-center px-3 text-sm font-normal text-black",
                                                            isSelected(
                                                                product.id
                                                            ) &&
                                                                "!text-white !font-medium"
                                                        )}
                                                    >
                                                        {product.min_stock}
                                                    </td>

                                                    <td
                                                        className={clsx(
                                                            "capitalize py-3 text-start px-3 text-sm font-normal text-black",
                                                            isSelected(
                                                                product.id
                                                            ) &&
                                                                "!text-white !font-medium"
                                                        )}
                                                    >
                                                        {product.is_serving_temperature_on ==
                                                            0 && "Hot/Iced"}
                                                    </td>

                                                    <td className="capitalize py-3 text-center px-3 text-sm">
                                                        <span
                                                            className={clsx(
                                                                "px-2 py-1 rounded-full text-xs font-medium",
                                                                product.is_stock_available == 0
                                                                    ? "bg-green-100 text-green-700"
                                                                    : "bg-gray-200 text-gray-600"
                                                            )}
                                                        >
                                                            {product.is_stock_available == 0
                                                                ? "Aktif"
                                                                : "Nonaktif"}
                                                        </span>
                                                    </td>

                                                    <td
                                                        className="p-2 text-nowrap"
                                                        onClick={(e) =>
                                                            e.stopPropagation()
                                                        }
                                                    >
                                                        <div className="flex items-center gap-1.5">
                                                            <button
                                                                className={clsx(
                                                                    "text-xs py-1.5 px-3 rounded border transition font-bold",
                                                                    "bg-white border-neutral-200 hover:bg-black hover:text-white"
                                                                )}
                                                                onClick={(e) =>
                                                                    openStockModal(
                                                                        product,
                                                                        e
                                                                    )
                                                                }
                                                            >
                                                                Atur Stok
                                                            </button>

                                                            <button
                                                                onClick={(e) =>
                                                                    handleToggleAvailability(
                                                                        product,
                                                                        e
                                                                    )
                                                                }
                                                                className={clsx(
                                                                    "text-xs py-1.5 px-3 rounded border transition font-bold",
                                                                    "bg-white border-neutral-200 hover:bg-black hover:text-white"
                                                                )}
                                                            >
                                                                {product.is_stock_available == 0
                                                                    ? "Nonaktifkan"
                                                                    : "Aktifkan"}
                                                            </button>

                                                            <Link
                                                                href={route(
                                                                    "dashboard.products.edit",
                                                                    product.id
                                                                )}
                                                                className="group bg-blue-500 flex items-center gap-2 rounded-full p-2 transition hover:bg-blue-300"
                                                            >
                                                                <PencilIcon className="size-4 text-white" />
                                                            </Link>
                                                            <button
                                                                onClick={(e) =>
                                                                    handleSingleDelete(
                                                                        product.id,
                                                                        e
                                                                    )
                                                                }
                                                                className="group bg-red-500 flex items-center gap-2 rounded-full p-2 transition hover:bg-red-300"
                                                            >
                                                                <TrashIcon className="size-4 text-white" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                            {/* footer pagination */}
                            <div className="flex justify-end items-center gap-2 px-4 py-2">
                                {Array.from({ length: totalPages }, (_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentPage(i + 1)}
                                        className={clsx(
                                            "px-4 py-2 border rounded text-sm font-medium",
                                            currentPage === i + 1
                                                ? "bg-black border border-transparent text-gray-100 "
                                                : "bg-gray-100 border border-transparent text-black hover:bg-black hover:text-white transition"
                                        )}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* BULK action floating (bottom) - optional duplicate for convenience */}
            {selectedIds.length > 0 && (
                <div className="fixed bottom-5 md:left-1/2 md:-translate-x-1/2 text-nowrap left-5 right-5 md:right-auto bg-white shadow-lg rounded-xl px-6 md:py-3 py-5 overflow-x-auto flex items-center gap-4 z-50">
                    <span className="text-xs">
                        {selectedIds.length} produk dipilih
                    </span>
                    <button
                        className="text-xs font-medium underline text-red-700"
                        onClick={handleBulkDelete}
                    >
                        Hapus
                    </button>
                    <button
                        className="text-xs font-medium underline text-blue-700"
                        onClick={openBulkStockModal}
                    >
                        Atur Stok
                    </button>
                    <button
                        className="text-xs font-medium underline text-blue-700"
                        onClick={() => handleBulkToggleAvailability(0)}
                    >
                        Aktifkan
                    </button>
                    <button
                        className="text-xs font-medium underline text-blue-700"
                        onClick={() => handleBulkToggleAvailability(1)}
                    >
                        Nonaktifkan
                    </button>
                </div>
            )}

            {/* Modal: single stock */}
            {showStockModal && (
                <div
                    className="fixed inset-0 z-60 flex items-center justify-center bg-black/40"
                    onClick={closeStockModal}
                >
                    <div
                        className="bg-white rounded-lg p-6 w-[420px]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="text-lg font-semibold mb-3">
                            Atur Stok: {stockForm.name}
                        </h3>
                        <div className="mb-3">
                            <label className="block text-xs mb-1">Stok</label>
                            <input
                                type="number"
                                value={stockForm.stock}
                                onChange={(e) =>
                                    setStockForm((s) => ({
                                        ...s,
                                        stock: e.target.value,
                                    }))
                                }
                                className="w-full border rounded px-3 py-2 text-sm"
                                min={0}
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-xs mb-1">
                                Stok Minimum
                            </label>
                            <input
                                type="number"
                                value={stockForm.min_stock}
                                onChange={(e) =>
                                    setStockForm((s) => ({
                                        ...s,
                                        min_stock: e.target.value,
                                    }))
                                }
                                className="w-full border rounded px-3 py-2 text-sm"
                                min={0}
                            />
                        </div>

                        <div className="flex justify-end gap-2 ">
                            <button
                                className="px-4 text-sm py-2 rounded-xl border"
                                onClick={closeStockModal}
                                disabled={modalLoading}
                            >
                                Batal
                            </button>
                            <button
                                className="px-4 text-sm py-2 rounded-xl bg-black text-white"
                                onClick={submitStockUpdate}
                                disabled={modalLoading}
                            >
                                {modalLoading ? "Menyimpan..." : "Simpan"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal: bulk stock */}
            {showBulkStockModal && (
                <div
                    className="fixed inset-0 z-60 flex items-center justify-center bg-black/40"
                    onClick={() => setShowBulkStockModal(false)}
                >
                    <div
                        className="bg-white rounded-lg p-6 w-[480px]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="text-lg font-semibold mb-3">
                            Bulk Update Stok ({selectedIds.length})
                        </h3>
                        <p className="text-xs text-gray-600 mb-3">
                            Masukkan nilai untuk mengganti stok / stok minimum
                            pada produk terpilih. Kosongkan jika tidak ingin
                            mengubah salah satu nilai.
                        </p>

                        <div className="mb-3">
                            <label className="block text-xs mb-1">
                                Stok (set semua ke nilai ini)
                            </label>
                            <input
                                type="number"
                                value={bulkStockForm.stock}
                                onChange={(e) =>
                                    setBulkStockForm((s) => ({
                                        ...s,
                                        stock: e.target.value,
                                    }))
                                }
                                className="w-full border rounded px-3 py-2 text-sm"
                                min={0}
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-xs mb-1">
                                Stok Minimum (set semua ke nilai ini)
                            </label>
                            <input
                                type="number"
                                value={bulkStockForm.min_stock}
                                onChange={(e) =>
                                    setBulkStockForm((s) => ({
                                        ...s,
                                        min_stock: e.target.value,
                                    }))
                                }
                                className="w-full border rounded px-3 py-2 text-sm"
                                min={0}
                            />
                        </div>

                        <div className="flex justify-end gap-2">
                            <button
                                className="px-4 py-2 rounded-xl text-sm border"
                                onClick={() => setShowBulkStockModal(false)}
                                disabled={bulkLoading}
                            >
                                Batal
                            </button>
                            <button
                                className="px-4 py-2 rounded-xl text-sm bg-black text-white"
                                onClick={submitBulkStockUpdate}
                                disabled={bulkLoading}
                            >
                                {bulkLoading ? "Proses..." : "Simpan Semua"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
};

export default Index;

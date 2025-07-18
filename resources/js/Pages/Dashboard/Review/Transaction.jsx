import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";
import { BiSearch } from "react-icons/bi";
import { PiEraserDuotone, PiPencilDuotone, PiX } from "react-icons/pi";
import { motion, AnimatePresence } from "framer-motion";
const Transaction = ({ auth, payments }) => {
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [filterRange, setFilterRange] = useState("all");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [totalRevenue, setTotalRevenue] = useState(0);

    const filterPaymentsByRange = (payments, range, start, end) => {
        const now = new Date();

        let filtered = [...payments];

        // Manual range
        if (start && end) {
            const startD = new Date(start);
            const endD = new Date(end);
            return filtered.filter((tx) => {
                const txDate = new Date(tx.created_at);
                return txDate >= startD && txDate <= endD;
            });
        }

        // Predefined ranges
        switch (range) {
            case "day":
                return filtered.filter((tx) => {
                    const txDate = new Date(tx.created_at);
                    return txDate.toDateString() === now.toDateString();
                });
            case "week":
                const startOfWeek = new Date(now);
                startOfWeek.setDate(now.getDate() - now.getDay());
                const endOfWeek = new Date(startOfWeek);
                endOfWeek.setDate(startOfWeek.getDate() + 6);
                return filtered.filter((tx) => {
                    const txDate = new Date(tx.created_at);
                    return txDate >= startOfWeek && txDate <= endOfWeek;
                });
            case "month":
                return filtered.filter((tx) => {
                    const txDate = new Date(tx.created_at);
                    return (
                        txDate.getMonth() === now.getMonth() &&
                        txDate.getFullYear() === now.getFullYear()
                    );
                });
            case "year":
                return filtered.filter((tx) => {
                    const txDate = new Date(tx.created_at);
                    return txDate.getFullYear() === now.getFullYear();
                });
            default:
                return filtered;
        }
    };

    const formatRupiah = (value) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(value);
    };

    const filteredByDateOnly = useMemo(() => {
        return filterPaymentsByRange(
            payments,
            filterRange,
            startDate,
            endDate
        );
    }, [payments, filterRange, startDate, endDate]);

    const filteredPayments = useMemo(() => {
        return filteredByDateOnly.filter((payment) =>
            [payment.transaction.nama_pelanggan, payment.transaction.kode_transaksi, payment.payment_status, payment.transaction.metode_pembayaran, payment.transaction.jenis_order]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [filteredByDateOnly, search]);

    useEffect(() => {
        const total = filteredByDateOnly.reduce(
            (acc, tx) => acc + (parseInt(tx.transaction.subtotal) || 0),
            0
        );
        setTotalRevenue(total);
    }, [filteredByDateOnly]);

    const paginatedPayments = useMemo(() => {
        const start = (currentPage - 1) * perPage;
        return filteredPayments.slice(start, start + perPage);
    }, [filteredPayments, currentPage, perPage]);

    const totalPages = Math.ceil(filteredPayments.length / perPage);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState(null);

    const openModal = (payment) => {
        setSelectedPayment(payment);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedPayment(null);
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Laporan Penjualan" />

            <div className="w-full h-auto px-2 pt-5 pb-20">
                <div className="md:flex items-center justify-between">
                    <h1 className="text-xl font-bold text-black">
                        Laporan Penjualan
                    </h1>
                    <span className="md:text-sm text-xs font-normal text-black/70">
                        Dashboard &gt;{" "}
                        <span className="font-medium text-black">
                            Review / Transaction
                        </span>
                    </span>
                </div>
                <div className="text-sm font-normal text-black mt-5 md:mt-3">
                    Total Pendapatan:{" "}
                    <span className="text-green-600 font-bold text-2xl block">
                        {formatRupiah(totalRevenue)}
                    </span>
                </div>
                <div className="w-full h-full border rounded-md mt-5 overflow-hidden bg-white">
                    <div className="lg:flex items-center justify-between p-4">
                        <div className="flex  items-center lg:mb-0 mb-2 gap-2">
                            
                            <select
                                value={filterRange}
                                onChange={(e) => {
                                    setFilterRange(e.target.value);
                                    setStartDate("");
                                    setEndDate("");
                                }}
                                className="text-sm border border-gray-300 px-2 py-1 rounded-md"
                            >
                                <option value="all">Semua</option>
                                <option value="day">Hari Ini</option>
                                <option value="week">Minggu Ini</option>
                                <option value="month">Bulan Ini</option>
                                <option value="year">Tahun Ini</option>
                            </select>
                            
                        </div>
                        <div className="flex lg:flex-row flex-col lg:items-center gap-2">
                            <label className="text-sm text-black">Dari:</label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => {
                                    setStartDate(e.target.value);
                                    setFilterRange("all");
                                }}
                                className="text-sm border px-2 py-1 rounded-md"
                            />
                            <label className="text-sm text-black">sampai</label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => {
                                    setEndDate(e.target.value);
                                    setFilterRange("all");
                                }}
                                className="text-sm border px-2 py-1 rounded-md"
                            />
                            <button
                                type="button"
                                onClick={() => {
                                    setStartDate("");
                                    setEndDate("");
                                    setFilterRange("all");
                                }}
                                className="flex items-center justify-center gap-1 px-3 lg:py-1 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-sm text-black"
                            >
                                <PiEraserDuotone className="w-4 h-4" />
                                Reset
                            </button>
                        </div>
                    </div>
                    <div className="w-full h-full border-y">
                        {/* Heading */}
                        <div className="flex md:flex-row flex-col md:items-center md:justify-between p-5">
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
                            <div className="flex md:flex-row flex-col md:items-center md:justify-between gap-4">
                                <div className="flex md:flex-row flex-col md:items-center gap-3">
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
                                            className="py-1.5 text-sm w-full font-normal bg-transparent text-black outline-none"
                                            placeholder="Search.."
                                            autoComplete="off"
                                        />
                                    </form>
                                </div>
                            </div>
                        </div>

                        <div className="w-full overflow-x-auto">
                            {/* table */}
                            <table className="w-full overflow-x-auto">
                                <tr className="">
                                    <th className="border border-neutral-100 text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        #
                                    </th>
                                    <th className="border border-neutral-100 text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Customer
                                    </th>
                                    <th className="border border-neutral-100 text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Nomor Meja
                                    </th>
                                    <th className="border border-neutral-100 text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Jenis Order
                                    </th>
                                    <th className="border border-neutral-100 text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Subtotal
                                    </th>
                                    <th className="border border-neutral-100 text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Metode Pembayaran
                                    </th>
                                    <th className="border border-neutral-100 text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Status
                                    </th>

                                    <th className="border border-neutral-100 text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Action
                                    </th>
                                </tr>
                                {paginatedPayments?.map(
                                    (payment, i) => (
                                        <tr key={i} className="">
                                            <td className=" capitalize py-3 border-b text-start px-3 text-sm font-normal text-black">
                                                {(currentPage - 1) * perPage +
                                                    i +
                                                    1}
                                            </td>

                                            <td className=" text-nowrap capitalize py-3 border-b text-start px-3 text-sm font-normal text-black">
                                                {payment.transaction.nama_pelanggan}
                                            </td>
                                            <td className=" text-nowrap capitalize py-3 border-b text-start px-3 text-sm font-normal text-black">
                                                {payment.transaction.nomor_meja}
                                            </td>
                                            <td className="py-3 text-start border-b px-3 text-sm font-normal text-black">
                                                {payment.transaction.jenis_pesanan ==
                                                "takeaway" ? (
                                                    <span>Take away</span>
                                                ) : (
                                                    <span>Dine in</span>
                                                )}
                                            </td>

                                            <td className="text-nowrap capitalize py-3 border-b text-start px-3 text-sm font-normal text-black">
                                                <span className="px-2 py-1 rounded-md bg-green-50 text-green-700 font-medium">
                                                    {formatRupiah(
                                                        payment.transaction.subtotal
                                                    )}
                                                </span>
                                            </td>
                                            <td className="text-nowrap capitalize py-3 border-b text-start px-3 text-sm font-normal text-black">
                                                {payment.transaction.metode_pembayaran}
                                            </td>

                                            <td className="py-3 text-start border-b px-3 text-xs font-medium  text-nowrap capitalize">
                                                <span
                                                    className={clsx(
                                                        "px-2 py-1 rounded-md block text-center",
                                                        payment.payment_status ==
                                                            "pending"
                                                            ? "bg-yellow-100 text-orange-600"
                                                            : "bg-blue-50 text-blue-700"
                                                    )}
                                                >
                                                    {payment.payment_status}
                                                </span>
                                            </td>

                                            <td className="text-start px-3 border-b text-sm font-normal text-black">
                                                <div className="relative flex flex-nowrap items-center shrink-0 gap-2 py-2">
                                                    <button
                                                        onClick={() =>
                                                            openModal(
                                                                payment
                                                            )
                                                        }
                                                        className="primary-button-sm flex shrink-0 items-center gap-1"
                                                    >
                                                        <PiPencilDuotone
                                                            width={8}
                                                            height={8}
                                                        />{" "}
                                                        <span className="text-xs font-medium">
                                                            Lihat
                                                        </span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                )}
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

                {/* laporan penjualan */}
            </div>

            <AnimatePresence>
                {isModalOpen && selectedPayment && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 md:pr-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onClick={closeModal}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="bg-white rounded-2xl shadow-xl p-6 relative overflow-y-auto max-h-[90vh]"
                            initial={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <button
                                className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
                                onClick={closeModal}
                            >
                                <PiX className="w-5 h-5" />
                            </button>

                            <h2 className="text-xl font-semibold mb-4">
                                Detail Transaksi
                            </h2>

                            {/* Informasi Transaksi */}
                            <div className="text-sm mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">
                                        Customer
                                    </span>
                                    <span className="">
                                        {selectedPayment.transaction.nama_pelanggan}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">
                                        Kode Transaksi
                                    </span>
                                    <span className="uppercase">
                                        {selectedPayment.transaction.kode_transaksi}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">
                                        Nomor Meja
                                    </span>
                                    <span className="uppercase">
                                        {selectedPayment.transaction.nomor_meja}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">
                                        Metode Pembayaran
                                    </span>
                                    <span className="capitalize">
                                        {selectedPayment.transaction.metode_pembayaran}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">
                                        Jenis Pesanan
                                    </span>
                                    <span className="">
                                        {selectedPayment.transaction.jenis_pesanan ==
                                        "dinein"
                                            ? "Dine in"
                                            : "Take away"}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">Status</span>
                                    <span
                                        className={clsx(
                                            "capitalize px-2 py-1 rounded-md text-sm font-medium",
                                            selectedPayment.payment_status ==
                                                "pending"
                                                ? "bg-blue-50 text-blue-700"
                                                : "bg-orange-50 text-orange-700"
                                        )}
                                    >
                                        {selectedPayment.payment_status}
                                    </span>
                                </div>
                            </div>
                            <hr />
                            {/* Daftar Item */}
                            <h3 className="text-md font-semibold mb-2 mt-2">
                                Item Pembelian
                            </h3>
                            <div className="border rounded-lg overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-100 text-left">
                                        <tr>
                                            <th className="p-2">Nama</th>
                                            <th className="p-2">Qty</th>
                                            <th className="p-2">Harga</th>
                                            <th className="p-2">Diskon</th>
                                            <th className="p-2">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedPayment.transaction.items.map(
                                            (item) => (
                                                <tr
                                                    key={
                                                        item.name +
                                                        item.quantity
                                                    }
                                                >
                                                    <td className="p-2 font-semibold">
                                                        {item.name}
                                                    </td>
                                                    <td className="p-2">
                                                        {item.quantity}
                                                    </td>
                                                    <td className="p-2">
                                                        {formatRupiah(
                                                            item.price
                                                        )}
                                                    </td>
                                                    <td className="p-2">
                                                        {item.discount
                                                            ? `${item.discount}%`
                                                            : "-"}
                                                    </td>
                                                    <td className="p-2">
                                                        {formatRupiah(
                                                            item.total_price
                                                        )}
                                                    </td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            <hr className="mt-2" />
                            <div className="flex items-center justify-between mb-2 mt-2">
                                <span className="font-medium">Subtotal</span>
                                <span className="text-blue-600 font-medium">
                                    {formatRupiah(selectedPayment.transaction.subtotal)}
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </AuthenticatedLayout>
    );
};

export default Transaction;

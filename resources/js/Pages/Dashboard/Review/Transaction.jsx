import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";
import { BiCheckDouble, BiSearch } from "react-icons/bi";
import { PiEraserDuotone, PiPencilDuotone, PiX } from "react-icons/pi";
import { motion, AnimatePresence } from "framer-motion";
import { BsClock } from "react-icons/bs";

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
        return filterPaymentsByRange(payments, filterRange, startDate, endDate);
    }, [payments, filterRange, startDate, endDate]);

    const filteredPayments = useMemo(() => {
        return filteredByDateOnly.filter((payment) =>
            [
                payment.transaction.nama_pelanggan,
                payment.transaction.kode_transaksi,
                payment.payment_status,
                payment.transaction.metode_pembayaran,
                payment.transaction.jenis_order,
            ]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [filteredByDateOnly, search]);

    useEffect(() => {
        const total = filteredByDateOnly.reduce(
            (acc, tx) => acc + (parseInt(tx.transaction.total_pembayaran) || 0),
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

            <div className="w-full pt-2 pb-32">
                <div className="w-full h-full rounded-xl mt-5 overflow-hidden bg-white shadow-xl">
                    <div className="md:flex items-center justify-between p-4">
                        <h1 className="text-xl font-bold text-black">
                            Laporan Penjualan
                        </h1>

                       
                    </div>
                    <div className="text-sm font-normal text-black px-4">
                        Total Pendapatan:{" "}
                        <span className="text-indigo-600 font-bold text-2xl block">
                            {formatRupiah(totalRevenue)}
                        </span>
                    </div>
                    <div className="md:flex items-center justify-between p-4">
                        <div className="flex  items-center md:mb-0 mb-2 gap-2">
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
                        <div className="flex md:flex-row flex-col md:items-center gap-2">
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
                                className="flex items-center justify-center gap-1 px-3 md:py-1 py-2 rounded-md bg-indigo-700 hover:bg-indigo-200 text-sm text-white"
                            >
                                <PiEraserDuotone className="w-4 h-4" />
                                Reset
                            </button>
                        </div>
                    </div>
                    <div className="w-full h-full">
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
                                            className="py-1.5 bg-transparent border px-3 rounded-xl text-sm w-full font-normal text-black outline-none"
                                            placeholder="Search.."
                                            autoComplete="off"
                                        />
                                    </form>
                                </div>
                            </div>
                        </div>

                        <div className="w-full overflow-x-auto px-4">
                            {/* table */}
                            <table className="w-full overflow-x-auto">
                                <tr className="">
                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        #
                                    </th>
                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Customer
                                    </th>
                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Nomor Meja
                                    </th>
                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Jenis Order
                                    </th>
                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Total
                                    </th>
                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Metode Pembayaran
                                    </th>
                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Status
                                    </th>

                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Action
                                    </th>
                                </tr>
                                {paginatedPayments?.map((payment, i) => (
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
                                            {payment.transaction
                                                .jenis_pesanan == "takeaway" ? (
                                                <span>Take away</span>
                                            ) : (
                                                <span>Dine in</span>
                                            )}
                                        </td>

                                        <td className="text-nowrap capitalize py-3 border-b text-start px-3 text-sm font-normal text-black">
                                            <span className="px-2 py-1 rounded-md bg-indigo-50 text-indigo-700 font-medium">
                                                {formatRupiah(
                                                    payment.transaction
                                                        .total_pembayaran
                                                )}
                                            </span>
                                        </td>
                                        <td className="text-nowrap capitalize py-3 border-b text-start px-3 text-sm font-normal text-black">
                                            {
                                                payment.transaction
                                                    .metode_pembayaran
                                            }
                                        </td>

                                        <td className="py-3 text-start border-b px-3 text-xs font-medium  text-nowrap capitalize">
                                            <span
                                                className={clsx(
                                                    "flex items-center gap-1"
                                                )}
                                            >
                                                {payment.payment_status ==
                                                "paid" ? (
                                                    <span className="w-4 h-4 rounded-full bg-blue-700 flex items-center justify-center">
                                                        <BsClock className="text-white" />
                                                    </span>
                                                ) : (
                                                    <span className="w-4 h-4 rounded-full bg-green-700 flex items-center justify-center">
                                                        <BiCheckDouble className="text-white" />
                                                    </span>
                                                )}
                                                {payment.payment_status}
                                            </span>
                                        </td>

                                        <td className="text-start px-3 border-b text-sm font-normal text-black">
                                            <div className="relative flex flex-nowrap items-center shrink-0 gap-2 py-2">
                                                <button
                                                    onClick={() =>
                                                        openModal(payment)
                                                    }
                                                    className="text-xs font-bold text-white bg-black px-5 py-2 rounded-3xl flex shrink-0 items-center gap-1"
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

                {/* laporan penjualan */}
            </div>

            <AnimatePresence>
                {isModalOpen && selectedPayment && (
                    <motion.div
                        className="fixed inset-0 px-3 md:px-0 pb-32 md:pb-0 z-50 overflow-y-auto md:overflow-hidden  grid grid-cols-1 md:flex md:flex-row flex-col items-start pt-10 gap-2 justify-center bg-black/40 md:pr-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onClick={closeModal}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="bg-white rounded-2xl shadow-xl p-6 relative md:overflow-y-auto md:max-h-[90vh]"
                            initial={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <h2 className="text-sm font-bold mb-4">
                                Detail Transaksi
                            </h2>

                            {/* Informasi Transaksi */}
                            <div className="text-sm mb-6">
                                <div className="flex items-center justify-between mb-2 md:gap-10">
                                    <span className="font-medium">
                                        Customer
                                    </span>
                                    <span className="">
                                        {
                                            selectedPayment.transaction
                                                .nama_pelanggan
                                        }
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2 md:gap-10">
                                    <span className="font-medium">
                                        Nomor Meja
                                    </span>
                                    <span className="">
                                        {selectedPayment.transaction.nomor_meja}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2 md:gap-10">
                                    <span className="font-medium">
                                        Kode Transaksi
                                    </span>
                                    <span className="uppercase">
                                        {
                                            selectedPayment.transaction
                                                .kode_transaksi
                                        }
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2 md:gap-10">
                                    <span className="font-medium">
                                        Metode Pembayaran
                                    </span>
                                    <span className="capitalize">
                                        {selectedPayment.payment_method}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2 md:gap-10">
                                    <span className="font-medium">
                                        Jenis Pesanan
                                    </span>
                                    <span className="">
                                        {selectedPayment.transaction
                                            .jenis_pesanan == "dinein"
                                            ? "Dine in"
                                            : "Take away"}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-2 md:gap-10">
                                    <span className="font-medium">Status</span>
                                    <span
                                        className={clsx(
                                            "capitalize px-2 py-1 rounded-md text-sm font-medium",
                                            selectedPayment.payment_status ==
                                                "paid"
                                                ? "bg-blue-50 text-blue-700"
                                                : "bg-green-50 text-green-700"
                                        )}
                                    >
                                        {selectedPayment.payment_status}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            className="bg-white rounded-2xl shadow-xl py-6 pl-6 pr-6 relative md:overflow-y-auto md:max-h-[90vh]"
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

                            <h3 className="text-sm font-semibold mb-5">
                                Item Pembelian
                            </h3>

                            <div className="w-full md:h-[60vh] pb-10 overflow-y-auto pr-1 space-y-2">
                                {selectedPayment.transaction.items.map(
                                    (item, idx) => (
                                        <div key={idx} className="border-b">
                                            <div className="flex items-start justify-between gap-5">
                                                <div className="flex items-start gap-2">
                                                    {item.image && (
                                                        <div className="w-10 h-10 rounded flex items-center justify-center overflow-hidden">
                                                            <img
                                                                src={`/storage/${item.image}`}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </div>
                                                    )}

                                                    <div>
                                                        <h1 className="text-sm font-bold text-black text-wrap">
                                                            {item.name}
                                                            <span className="block text-xs font-regular">
                                                                {item.quantity}{" "}
                                                                x{" "}
                                                                <span
                                                                    className={clsx(
                                                                        item.discount >
                                                                            0 &&
                                                                            "line-through"
                                                                    )}
                                                                >
                                                                    {formatRupiah(
                                                                        item.price
                                                                    )}
                                                                </span>{" "}
                                                                <span>
                                                                    {item.discount >
                                                                        0 &&
                                                                        `- ${item.discount}%`}
                                                                </span>
                                                            </span>
                                                            {item.discount >
                                                                0 && (
                                                                <span className="block text-xs font-medium">
                                                                    {formatRupiah(
                                                                        item.price -
                                                                            (item.price *
                                                                                item.discount) /
                                                                                100
                                                                    )}
                                                                </span>
                                                            )}
                                                        </h1>
                                                    </div>
                                                </div>
                                                <div className="text-nowrap">
                                                    <h2 className="text-sm font-bold text-black">
                                                        {formatRupiah(
                                                            item.total_price
                                                        )}
                                                    </h2>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-end gap-1 mb-1 mt-1 overflow-x-auto w-full flex-nowrap">
                                                {item.extra && (
                                                    <span className="capitalize px-2 py-1 text-xs text-white rounded-xl bg-redbrown">
                                                        {item.extra}
                                                    </span>
                                                )}
                                                {item.note && (
                                                    <span className="capitalize px-2 py-1 text-xs text-white rounded-xl bg-indigo-700">
                                                        {item.note}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    )
                                )}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-regular text-black">
                                        Biaya Layanan
                                    </span>
                                    <span className="text-sm font-regular text-black">
                                        {formatRupiah(
                                            selectedPayment.transaction.fee
                                        )}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-regular text-black">
                                        Pajak (
                                        {Number(
                                            selectedPayment.transaction
                                                .persentase_pajak
                                        )}
                                        %)
                                    </span>
                                    <span className="text-sm font-regular text-black">
                                        {formatRupiah(
                                            selectedPayment.transaction.tax
                                        )}
                                    </span>
                                </div>
                            </div>

                            <hr className="mt-2" />
                            <div className="flex text-sm items-center justify-between mb-2 mt-2">
                                <span className="font-medium">Total</span>
                                <span className="text-black font-bold">
                                    {formatRupiah(
                                        selectedPayment.transaction
                                            .total_pembayaran
                                    )}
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

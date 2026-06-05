import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";
import clsx from "clsx";
import { useMemo, useState, useEffect } from "react";
import echo from "@/Pages/utils/echo";
import { BiCheckDouble, BiPrinter, BiSearch, BiX } from "react-icons/bi";
import { PiHandWithdraw, PiPencilDuotone, PiX } from "react-icons/pi";
import { motion, AnimatePresence } from "framer-motion";
import dayjs from "dayjs";

import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/id";
import { BsClock } from "react-icons/bs";
dayjs.extend(relativeTime);
dayjs.locale("id");
const Index = ({ auth, payments, today_date }) => {
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    // Menerima notifikasi real-time dari pusher
    useEffect(() => {
        echo.channel("payment-channel").listen(".payment-success", (e) => {
            // Mainkan notifikasi audio (pastikan ada file orderan.wav di dalam public folder)
            try {
                const audio = new Audio("/orderan.wav");
                audio.play().catch((err) => console.log("Audio autoplay di-block: ", err));
            } catch (err) {
                console.error(err);
            }

            // Gunakan router.reload untuk mereload data payments diam-diam dari server tanpa memuat ulang layar
            router.reload({ only: ["payments"] });
        });

        // Cleanup function jika user pindah halaman
        return () => {
            echo.leaveChannel("payment-channel");
        };
    }, []);

    const formatRupiah = (value) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(value);
    };

    // fitur pencarian client side
    const filteredPayments = useMemo(() => {
        return payments.filter((payment) =>
            [
                payment.transaction.nama_pelanggan,
                payment.transaction.kode_transaksi,
            ]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [search, payments]);

    // fitur pagination

    const paginatedPayments = useMemo(() => {
        const start = (currentPage - 1) * perPage;
        return filteredPayments.slice(start, start + perPage);
    }, [filteredPayments, currentPage, perPage]);

    const totalPages = Math.ceil(filteredPayments.length / perPage);

    const handleUpdateTransaction = (e, paymentId) => {
        e.preventDefault();

        router.post(
            route("dashboard.transactions.update.process", paymentId),
            {},
            {
                preserveScroll: true,
            }
        );
    };

    // modal dan cetak nota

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

    const printPayment = (payment) => {
        const itemsHtml = payment.transaction.items
            .map(
                (item) => `
        <div style="display: flex; justify-content: space-between; align-items:center; font-size: 12px; margin-bottom: 7px;">
          <div>
            <div style="text-transform: capitalize;">
                <span class="bold">
                    ${item.name} <span style="text-transform: lowercase;">x</span> ${item.quantity}
                </span>
                <span class="block">
    ${item.note && item.extra 
        ? `${item.note}, ${item.extra}` 
        : item.note 
            ? item.note 
            : item.extra 
                ? item.extra 
                : ""}
</span>

            </div>
          </div>
          <div style="text-align: right; white-space: nowrap;">
            
            <span>${formatRupiah(item.total_price)}</span>
          </div>
        </div>
      `
            )
            .join("");

        const notaHtml = `
    <html>
      <head>
        <style>
          body { font-family: Inter; padding-top: 30px; padding-bottom: 30px; padding-left: 3px; padding-right: 3px; font-size: 12px; width: 220px; }
          .text-center { text-align: center; }
          .bold { font-weight: bold; }
          .divider { border-top: 1px dashed #000; margin: 4px 0; }
          .block {display: block;}
          .capitalize {text-transform: capitalize;}
        </style>
      </head>
      <body>
        <div class="text-center bold" style="font-size: 24px;">Joglo Taman Desa</div>
        
        <div class="text-center" style="font-size: 12px; margin-bottom: 20px;"></div>
        <div class="text-center bold" style="font-size: 14px; margin-bottom: 10px;">${
            payment.transaction.jenis_pesanan == "dinein"
                ? "Dine in"
                : "Take away"
        } / Table ${payment.transaction.nomor_meja}</div>
        <div class="divider"></div>
        <div style="display: flex; justify-content: space-between; align-items:center; font-size: 12px; margin-top: 5px; margin-bottom: 10px;">
            <div>
                <span>Tanggal</span>
                <span class="bold block">${dayjs(payment.created_at).format(
                    "DD MMM YYYY"
                )}</span>
            </div>
            <div style="text-align: right;">
                <span>Kasir</span>
                <span class="bold block capitalize">${auth.user.name}</span>
            </div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items:start; font-size: 12px; margin-bottom: 10px;">
            <div style="white-space: nowrap;">
                <span>ID Trx</span>
                <span class="bold block">${
                    payment.transaction.kode_transaksi
                }</span>
            </div>
            <div style="text-align: right;">
                <span>Customer</span>
                <span class="bold block capitalize">${
                    payment.transaction.nama_pelanggan
                }</span>
            </div>
        </div>
        
        <div class="divider"></div>
        ${itemsHtml}
        <div class="divider"></div>
        <div style="display: flex; justify-content: space-between;">
          <span>Subtotal</span>
          <span>${formatRupiah(payment.transaction.subtotal)}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>Biaya Layanan</span>
          <span>${formatRupiah(payment.transaction.fee)}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>Pajak (${Number(payment.transaction.persentase_pajak)}%)</span>
          <span>${formatRupiah(payment.transaction.tax)}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-top:5px;" class="bold">
          <span>Total</span>
          <span>${formatRupiah(payment.transaction.total_pembayaran)}</span>
        </div>
        <div class="divider"></div>

        <div class="text-center" style="margin-top: 8px;">Terima kasih!</div>
      </body>
    </html>
  `;

        const printWindow = window.open("", "printStruk");
        printWindow.document.open();
        printWindow.document.write(notaHtml);
        printWindow.document.close();

        printWindow.onload = () => {
            printWindow.focus();
            printWindow.print();
        };
    };


const printKitchenPayment = (payment) => {
    // Format tanggal sesuai permintaan
    const formattedDate = dayjs(payment.created_at).format("DD/MM/YY - HH:mm");

    // Hanya ambil items dengan type == "food"
    const itemsHtml = payment.transaction.items
        .filter((item) => item.type === "food")
        .map(
            (item) => `
        <div style="font-size: 16px; margin-bottom: 7px;">
          <div style="text-transform: capitalize;">
                <span class="bold">
                   ${item.quantity} <span style="text-transform: lowercase;">x</span> ${item.name}
                </span>
                <span class="block" style="font-style: italic;">
                    ${item.extra ? `*** ${item.extra}` : ""}
                </span>
            </div>
        </div>
      `
        )
        .join("");

    const notaHtml = `
    <html>
      <head>
        <style>
          body { font-family: Inter; padding-top: 30px; padding-bottom: 30px; padding-left: 3px; padding-right: 3px; font-size: 12px; width: 220px; }
          .text-center { text-align: center; }
          .bold { font-weight: bold; }
          .divider { border-top: 1px dashed #000; margin: 4px 0; }
          .block { display: block; }
          .capitalize { text-transform: capitalize; }
        </style>
      </head>
      <body>
        <div class="text-center bold" style="font-size: 20px;">#${
            payment.transaction.kode_transaksi
        }</div>
        <div class="text-center bold" style="font-size: 20px; margin-top:10px; margin-bottom: 10px;">Table ${
            payment.transaction.nomor_meja
        }</div>
        
        <div style="display: flex; justify-content: space-between;">
            <div style="white-space: nowrap;">
                <span class="block">${formattedDate}</span>
                <span class="block">Kitchen</span>
            </div>
            <div style="text-align: right;">
                <span>Customer</span>
                <span class="bold block capitalize">${
                    payment.transaction.nama_pelanggan
                }</span>
            </div>
        </div>

        <div class="divider"></div>

        <div class="text-center bold" style="font-size: 18px;">
            ${
                payment.transaction.jenis_pesanan === "dinein"
                    ? "Dine in"
                    : "Take away"
            }
        </div>
        
        <div class="divider"></div>
        ${itemsHtml}
        <div class="divider"></div>
        
      </body>
    </html>
  `;


        const printWindow = window.open("", "printStruk");
        printWindow.document.open();
        printWindow.document.write(notaHtml);
        printWindow.document.close();

        printWindow.onload = () => {
            printWindow.focus();
            printWindow.print();
        };
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Transactions" />

            <div className="w-full pb-32">
                <div className="w-full h-full rounded-xl mt-5 overflow-hidden bg-white shadow-xl">
                    <div className="md:flex items-center justify-between p-5">
                        <h1 className="text-xl font-bold text-black">
                            Transaksi Pembelian
                            <span className="block text-xs font-normal text-black">
                                {today_date}
                            </span>
                        </h1>
                    </div>
                    <hr />
                    <div className="w-full h-full">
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

                        <div className="w-full overflow-x-auto px-5">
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
                                        Status
                                    </th>

                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Aksi
                                    </th>
                                    <th className=" text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Lainnya
                                    </th>
                                </tr>
                                {paginatedPayments?.map((payment, i) => (
                                    <tr key={i} className="border-b">
                                        <td className=" capitalize py-3 text-start px-3 text-sm font-normal text-black">
                                            {(currentPage - 1) * perPage +
                                                i +
                                                1}
                                        </td>

                                        <td className=" text-nowrap capitalize py-3 text-start px-3 text-sm font-bold text-black">
                                            {payment.transaction.nama_pelanggan}
                                            <span className="block font-regular">
                                                {dayjs(
                                                    payment.created_at
                                                ).fromNow()}
                                            </span>
                                        </td>

                                        <td className="py-3 text-start px-3 text-xs font-bold text-nowrap capitalize">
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

                                        <td className="text-start px-3 text-sm font-normal text-black">
                                            <div className="relative flex flex-nowrap items-center shrink-0 gap-2 py-2">
                                                <button
                                                    onClick={(e) =>
                                                        handleUpdateTransaction(
                                                            e,
                                                            payment.id,
                                                            payment.payment_status
                                                        )
                                                    }
                                                    disabled={
                                                        payment.payment_status !=
                                                        "paid"
                                                    }
                                                    className={clsx(
                                                        "bg-indigo-700 text-white px-3 py-2 rounded-xl flex flex-nowrap items-center gap-1",
                                                        payment.payment_status !=
                                                            "paid"
                                                            ? "!bg-neutral-100"
                                                            : "hover:bg-indigo-50 hover:text-indigo-700 transition"
                                                    )}
                                                >
                                                    <span className="text-xs text-nowrap font-medium">
                                                        Proses Pesanan
                                                    </span>
                                                </button>
                                            </div>
                                        </td>
                                        <td className="text-start px-3 text-sm font-normal text-black">
                                            <div className="relative flex flex-nowrap items-center shrink-0 gap-2 py-2">
                                                <button
                                                    onClick={() =>
                                                        openModal(payment)
                                                    }
                                                    className="text-xs font-bold text-white bg-redbrown px-5 py-2 rounded-xl flex shrink-0 items-center gap-1"
                                                >
                                                    <PiPencilDuotone
                                                        width={8}
                                                        height={8}
                                                    />{" "}
                                                    <span className="text-xs font-medium">
                                                        Lihat
                                                    </span>
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        printPayment(payment)
                                                    }
                                                    className="text-xs font-medium text-red-500 border border-red-500 rounded-xl px-5 py-2 md:order-1 order-2 hover:bg-red-500 hover:text-white transition shrink-0 flex items-center gap-1"
                                                >
                                                    <BiPrinter
                                                        width={8}
                                                        height={8}
                                                    />{" "}
                                                    <span className="text-xs font-medium">
                                                        Cetak Struk Kasir
                                                    </span>
                                                </button>
                                                {payment.transaction.items.some((item) => item.type === "food") && (
    <button
        onClick={() => printKitchenPayment(payment)}
        className="text-xs font-medium text-indigo-500 border border-indigo-500 rounded-xl px-5 py-2 md:order-1 order-2 hover:bg-indigo-500 hover:text-white transition shrink-0 flex items-center gap-1"
    >
        <BiPrinter width={8} height={8} />
        <span className="text-xs font-medium">
            Cetak Dapur
        </span>
    </button>
)}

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

export default Index;

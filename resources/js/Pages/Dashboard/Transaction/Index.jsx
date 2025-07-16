import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";
import clsx from "clsx";
import { useEffect, useMemo, useRef, useState } from "react";
import { BiPrinter, BiSearch } from "react-icons/bi";
import { PiHandWithdraw, PiPencilDuotone, PiX } from "react-icons/pi";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
const Index = ({ auth, payments, today_date }) => {
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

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
            [payment.transaction.nama_pelanggan, payment.transaction.kode_transaksi]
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
            route("dashboard.transactions.update", paymentId),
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
        <div style="display: flex; justify-content: space-between; font-size: 10px;">
          <div>
            <div>${item.name} ${item.note && ` - ${item.note}`}</div>
            <div style="font-size: 9px; color: #555;">
              ${item.quantity} x ${formatRupiah(item.price)} ${
                    item.discount ? `- ${item.discount}%` : ""
                }
            </div>
          </div>
          <div>${formatRupiah(item.total_price)}</div>
        </div>
      `
            )
            .join("");

        const notaHtml = `
    <html>
      <head>
        <style>
          @page { size: 58mm auto; margin: 0; }
          body { font-family: monospace; margin: 0; padding: 8px; font-size: 10px; }
          .text-center { text-align: center; }
          .bold { font-weight: bold; }
          .divider { border-top: 1px dashed #000; margin: 4px 0; }
        </style>
      </head>
      <body>
        <div class="text-center bold">Coffee</div>
        <div class="text-center">${new Date(
            payment.updated_at
        ).toLocaleString()}</div>
        <div class="divider"></div>
        <div>
          <div style="text-transform: uppercase;">Kode: ${payment.transaction.kode_transaksi}</div>
          
          <div style="text-transform: capitalize;">Pelanggan: ${payment.transaction.nama_pelanggan}</div>
          <div style="text-transform: capitalize;">Metode: ${payment.payment_method}</div>
          <div>Jenis: ${payment.transaction.jenis_pesanan == 'dinein' ? 'Dine in' : 'Take away'}</div>
        </div>
        <div class="divider"></div>
        ${itemsHtml}
        <div class="divider"></div>
        <div style="display: flex; justify-content: space-between;" class="bold">
          <span>Subtotal:</span>
          <span>${formatRupiah(payment.transaction.subtotal)}</span>
        </div>
        <div class="text-center" style="margin-top: 8px;">Terima kasih!</div>
      </body>
    </html>
  `;

        const printWindow = window.open("", "_blank");
        printWindow.document.write(notaHtml);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Transactions" />

            <div className="w-full h-auto px-2 pt-5 pb-20">
                <div className="md:flex items-center justify-between">
                    <h1 className="text-xl font-bold text-black">
                        Transaksi Pembelian
                        <span className="block text-xs font-normal text-black">{today_date}</span>
                    </h1>
                    <span className="md:text-sm text-xs font-normal text-black/70">
                        Dashboard &gt;{" "}
                        <span className="font-medium text-black">
                            Transactions
                        </span>
                    </span>
                </div>
                <div className="w-full h-full border rounded-md mt-5 overflow-hidden bg-white">
                    <div className="flex items-center justify-between p-4">
                        <h1 className="text-xl font-medium text-black">Data</h1>
                        <Link
                            href={route("dashboard.transactions.add")}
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
                                    {/* <th className="border border-neutral-100 text-nowrap py-3 text-start px-3 text-sm font-medium text-black">
                                        Nomor Meja
                                    </th> */}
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
                                            {/* <td className=" text-nowrap capitalize py-3 border-b text-start px-3 text-sm font-normal text-black">
                                                {transaction.nomor_meja}
                                            </td> */}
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
                                                {payment.payment_method}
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
                                                <div className="relative flex flex-nowrap items-center shrink-0 justify-end gap-2 py-2">
                                                    {payment.payment_status ==
                                                        "pending" && (
                                                        <button
                                                            onClick={(e) =>
                                                                handleUpdateTransaction(
                                                                    e,
                                                                    payment.id,
                                                                    payment.payment_status
                                                                )
                                                            }
                                                            className="yellow-button-sm flex flex-nowrap items-center gap-1"
                                                        >
                                                            <PiHandWithdraw
                                                                width={8}
                                                                height={8}
                                                            />{" "}
                                                            <span className="text-xs text-nowrap font-medium">
                                                                Terima
                                                                Pembayaran
                                                            </span>
                                                        </button>
                                                    )}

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
                                                    <button
                                                        onClick={() =>
                                                            printPayment(
                                                                payment
                                                            )
                                                        }
                                                        className="danger-button-sm shrink-0 flex items-center gap-1"
                                                    >
                                                        <BiPrinter
                                                            width={8}
                                                            height={8}
                                                        />{" "}
                                                        <span className="text-xs font-medium">
                                                            Cetak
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
                                {/* <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">
                                        Nomor Meja
                                    </span>
                                    <span className="uppercase">
                                        {selectedPayment.nomor_meja}
                                    </span>
                                </div> */}
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">
                                        Metode Pembayaran
                                    </span>
                                    <span className="capitalize">
                                        {selectedPayment.payment_method}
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
                                    <span className="font-medium">Payment_status</span>
                                    <span
                                        className={clsx(
                                            "capitalize px-2 py-1 rounded-md text-sm font-medium",
                                            selectedPayment.payment_status ==
                                                "success"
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
                                            <th className="p-2">Varian</th>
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
                                                    <td className="p-2 text-orange-500 capitalize font-semibold">
                                                        {item.note}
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

export default Index;

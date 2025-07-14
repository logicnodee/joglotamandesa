import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";
import { Bar, Line, Pie } from "react-chartjs-2";
import Swal from "sweetalert2";
import { PiCoinDuotone, PiHandCoins } from "react-icons/pi";
import { BsCup } from "react-icons/bs";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    ArcElement,
    Tooltip,
    Legend
);

const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value ?? 0);

export default function DashboardIndex({ auth, transactions, dates }) {
    const [filter, setFilter] = useState("all");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const today = new Date(dates.today);
    const startOfWeek = new Date(dates.start_of_week);
    const startOfMonth = new Date(dates.start_of_month);
    const startOfYear = new Date(dates.start_of_year);

    const filteredTransactions = useMemo(() => {
        return transactions.filter((tx) => {
            const date = new Date(tx.created_at);
            if (startDate && endDate) {
                return date >= new Date(startDate) && date <= new Date(endDate);
            }
            if (filter === "day")
                return date.toDateString() === today.toDateString();
            if (filter === "week") return date >= startOfWeek;
            if (filter === "month") return date >= startOfMonth;
            if (filter === "year") return date >= startOfYear;
            return true;
        });
    }, [transactions, filter, startDate, endDate]);

    const items = useMemo(
        () => filteredTransactions?.flatMap?.((tx) => tx.items) ?? [],
        [filteredTransactions]
    );

    const totalPendapatan = filteredTransactions.reduce(
        (sum, tx) => sum + parseFloat(tx.subtotal),
        0
    );

    const produkTerlaris = useMemo(() => {
        const grouped = {};
        for (const item of items) {
            if (!grouped[item.name]) {
                grouped[item.name] = { ...item, quantity: 0 };
            }
            grouped[item.name].quantity += item.quantity;
        }
        return Object.values(grouped).sort((a, b) => b.quantity - a.quantity);
    }, [items]);

    const produkPalingSedikit = useMemo(() => {
        const grouped = {};
        for (const item of items) {
            if (!grouped[item.name]) {
                grouped[item.name] = { ...item, quantity: 0 };
            }
            grouped[item.name].quantity += item.quantity;
        }
        return Object.values(grouped).sort((a, b) => a.quantity - b.quantity);
    }, [items]);

    const kategoriData = useMemo(() => {
        const grouped = {};
        for (const item of items) {
            grouped[item.kategori] =
                (grouped[item.kategori] || 0) + item.quantity;
        }
        return grouped;
    }, [items]);

    const grafikPendapatan = useMemo(() => {
        const data = {};
        for (const tx of filteredTransactions) {
            const label = new Date(tx.created_at).toLocaleDateString("id-ID", {
                day: "2-digit",
                month: "short",
            });
            data[label] = (data[label] || 0) + parseFloat(tx.subtotal);
        }
        const labels = Object.keys(data);
        return {
            labels,
            datasets: [
                {
                    label: "Pendapatan",
                    data: labels.map((l) => data[l]),
                    borderColor: "#3b82f6",
                    backgroundColor: "rgba(59,130,246,0.2)",
                    tension: 0.4,
                    fill: true,
                },
            ],
        };
    }, [filteredTransactions]);

    const grafikProduk = {
        labels: produkTerlaris.map((item) => item.name),
        datasets: [
            {
                label: "Jumlah Terjual",
                data: produkTerlaris.map((item) => item.quantity),
                backgroundColor: "#6366f1",
            },
        ],
    };

    const grafikKategori = {
        labels: Object.keys(kategoriData),
        datasets: [
            {
                label: "Kategori",
                data: Object.values(kategoriData),
                backgroundColor: [
                    "#3b82f6",
                    "#10b981",
                    "#f59e0b",
                    "#ef4444",
                    "#6366f1",
                ],
            },
        ],
    };

    const totalItemPembelian = items.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    useEffect(() => {
        if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
            Swal.fire({
                icon: "error",
                title: "Gagal!",
                text: "Tanggal mulai tidak boleh lebih besar dari tanggal akhir",
                toast: true,
                position: "top",
                timer: 3000,
                showConfirmButton: false,
            });
        }
    }, [startDate, endDate]);

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Dashboard" />

            <div className="w-full h-auto px-2 pt-5 pb-20">
                {/* Ringkasan */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white shadow p-4 rounded-md flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center">
                            <PiCoinDuotone />
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold text-gray-600">
                                Total Transaksi
                            </h2>
                            <p className="text-lg font-bold text-blue-700">
                                {filteredTransactions.length}
                            </p>
                        </div>
                    </div>
                    <div className="bg-white shadow p-4 rounded-md flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center">
                            <PiHandCoins />
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold text-gray-600">
                                Total Pendapatan
                            </h2>
                            <p className="text-lg font-bold text-green-600">
                                {formatRupiah(totalPendapatan)}
                            </p>
                        </div>
                    </div>
                    <div className="bg-white shadow p-4 rounded-md flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center">
                            <BsCup />
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold text-gray-600">
                                Item Terjual
                            </h2>
                            <p className="text-lg font-bold text-black">
                                {totalItemPembelian}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="md:grid md:grid-cols-2 md:space-y-0 space-y-4 lg:grid-cols-3 gap-4 my-3">
                    <div className="lg:col-span-2 rounded-md shadow p-4">
                        <div className="flex flex-wrap gap-3 items-center mb-3">
                            <select
                                value={filter}
                                onChange={(e) => {
                                    setFilter(e.target.value);
                                    setStartDate("");
                                    setEndDate("");
                                }}
                                className="border px-2 py-1 rounded text-sm"
                            >
                                <option value="all">Semua</option>
                                <option value="day">Hari Ini</option>
                                <option value="week">Minggu Ini</option>
                                <option value="month">Bulan Ini</option>
                                <option value="year">Tahun Ini</option>
                            </select>

                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => {
                                    setStartDate(e.target.value);
                                    setFilter("all");
                                }}
                                className="border px-2 py-1 rounded text-sm"
                            />
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => {
                                    setEndDate(e.target.value);
                                    setFilter("all");
                                }}
                                className="border px-2 py-1 rounded text-sm"
                            />
                        </div>
                        <div className="bg-white p-4 shadow rounded-md">
                            <h2 className="text-md font-semibold mb-2">
                                Grafik Pendapatan
                            </h2>
                            <Line data={grafikPendapatan} />
                        </div>
                    </div>

                    <div className="p-4 rounded-md shadow">
                        <h2 className="text-md font-semibold text-center mb-3">
                            Distribusi Kategori Produk
                        </h2>
                        <Pie data={grafikKategori} />
                    </div>
                </div>

                {/* Grafik */}
                <div className="md:grid md:space-y-0 space-y-6 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white p-4 shadow rounded-md h-max">
                        <h2 className="font-semibold text-md mb-2">
                            Produk Terlaris
                        </h2>
                        {produkTerlaris[0] ? (
                            <div className="flex items-center space-x-4">
                                <img
                                    src={`/storage/${produkTerlaris[0].image}`}
                                    alt={produkTerlaris[0].name}
                                    className="w-16 h-16 object-cover rounded"
                                />
                                <div>
                                    <p className="text-sm font-semibold">
                                        {produkTerlaris[0].name}
                                    </p>
                                    <p className="text-xs text-gray-600">
                                        {produkTerlaris[0].kategori}
                                    </p>
                                    <p className="text-xs">
                                        {produkTerlaris[0].quantity} terjual
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm">Tidak ada data</p>
                        )}

                        <h2 className="font-semibold text-md mt-6 mb-2">
                            Produk Paling Sedikit Terjual
                        </h2>
                        {produkPalingSedikit[0] ? (
                            <div className="flex items-center space-x-4">
                                <img
                                    src={`/storage/${produkPalingSedikit[0].image}`}
                                    alt={produkPalingSedikit[0].name}
                                    className="w-16 h-16 object-cover rounded"
                                />
                                <div>
                                    <p className="text-sm font-semibold">
                                        {produkPalingSedikit[0].name}
                                    </p>
                                    <p className="text-xs text-gray-600">
                                        {produkPalingSedikit[0].kategori}
                                    </p>
                                    <p className="text-xs">
                                        {produkPalingSedikit[0].quantity}{" "}
                                        terjual
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm">Tidak ada data</p>
                        )}
                    </div>

                    <div className="bg-white p-4 shadow rounded-md lg:col-span-2">
                        <h2 className="text-md font-semibold mb-2">
                            Produk Terlaris
                        </h2>
                        <Bar data={grafikProduk} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

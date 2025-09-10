import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useMemo, useState } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value ?? 0);

export default function ProductReview({
    auth,
    produkTerjual,
    produkTerlaris,
    produkTersedikit,
    kategoriTerbanyak,
    kategoriTersedikit,
    trenPenjualan,
    filter,
    start_date,
    end_date,
}) {
    const [filterRange, setFilterRange] = useState(filter ?? "all");
    const [startDate, setStartDate] = useState(start_date ?? "");
    const [endDate, setEndDate] = useState(end_date ?? "");

    const labelProduk = produkTerjual.map((item) => item.nama);
    const dataJumlah = produkTerjual.map((item) => item.jumlah_terjual);
    const dataPendapatan = produkTerjual.map((item) => item.total_pendapatan);

    const dataBar = {
        labels: labelProduk,
        datasets: [
            {
                label: "Jumlah Terjual",
                data: dataJumlah,
                backgroundColor: "#3b82f6",
            },
        ],
    };

    const optionsBarHorizontal = {
        indexAxis: "y",
        responsive: true,
        plugins: {
            legend: { position: "top" },
            title: {
                display: false,
            },
        },
    };

    const dataLine = {
        labels: labelProduk,
        datasets: [
            {
                label: "Total Pendapatan",
                data: dataPendapatan,
                borderColor: "#10b981",
                backgroundColor: "#d1fae5",
                tension: 0.3,
                fill: true,
            },
        ],
    };

    const optionsLine = {
        responsive: true,
        plugins: {
            legend: { position: "top" },
        },
    };

    const labelTren = trenPenjualan.map((item) => item.label);
    const dataJumlahTren = trenPenjualan.map((item) => item.jumlah_terjual);
    const dataPendapatanTren = trenPenjualan.map(
        (item) => item.total_pendapatan
    );

    const dataLineTren = {
        labels: labelTren,
        datasets: [
            {
                label: "Jumlah Terjual",
                data: dataJumlahTren,
                borderColor: "#3b82f6",
                backgroundColor: "rgba(59, 130, 246, 0.2)",
                tension: 0.3,
                fill: true,
            },
            {
                label: "Pendapatan",
                data: dataPendapatanTren,
                borderColor: "#10b981",
                backgroundColor: "rgba(16, 185, 129, 0.1)",
                tension: 0.3,
                fill: true,
                yAxisID: "pendapatan",
            },
        ],
    };

    const optionsLineTren = {
        responsive: true,
        interaction: {
            mode: "index",
            intersect: false,
        },
        stacked: false,
        plugins: {
            legend: {
                position: "top",
            },
        },
        scales: {
            y: {
                type: "linear",
                display: true,
                position: "left",
                title: {
                    display: true,
                    text: "Jumlah Terjual",
                },
            },
            pendapatan: {
                type: "linear",
                display: true,
                position: "right",
                title: {
                    display: true,
                    text: "Pendapatan (Rp)",
                },
                grid: {
                    drawOnChartArea: false,
                },
            },
        },
    };

    const totalTerjual = useMemo(() => {
        return produkTerjual.reduce(
            (acc, item) => acc + item.jumlah_terjual,
            0
        );
    }, [produkTerjual]);

    const totalPendapatan = useMemo(() => {
        return produkTerjual.reduce(
            (acc, item) => acc + item.total_pendapatan,
            0
        );
    }, [produkTerjual]);

    const handleFilter = (e) => {
        e.preventDefault();
        router.get(route("dashboard.reviews.product"), {
            filter: filterRange,
            start_date: startDate,
            end_date: endDate,
        });
    };

    const handleReset = () => {
        setFilterRange("all");
        setStartDate("");
        setEndDate("");
        router.get(route("dashboard.reviews.product"));
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Review Produk Terjual" />

            <div className="w-full pt-2 pb-32">
                {/* FILTER */}
                <form
                    onSubmit={handleFilter}
                    className="bg-white shadow rounded-xl p-4 mb-2"
                >
                    <h1 className="text-sm font-bold text-black">
                        Review Penjualan Produk
                    </h1>
                    <p className="text-xs text-black font-regular mb-4">
                        Halaman ini menampilkan analisis deskriptif terhadap
                        produk yang telah terjual berdasarkan data transaksi.
                    </p>
                    <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-center justify-between">
                        <div className="flex md:flex-row flex-col md:items-center gap-2 w-full md:w-auto">
                            <select
                                value={filterRange}
                                onChange={(e) => {
                                    setFilterRange(e.target.value);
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
                        </div>
                        <div className="flex md:flex-row flex-col md:items-center gap-2 w-full md:w-auto">
                            <label className="text-sm">Dari:</label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => {
                                    setStartDate(e.target.value);
                                    setFilterRange("all");
                                }}
                                className="border rounded px-2 py-1 text-sm"
                            />
                            <label className="text-sm">sampai</label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => {
                                    setEndDate(e.target.value);
                                    setFilterRange("all");
                                }}
                                className="border rounded px-2 py-1 text-sm"
                            />

                            <div className="flex md:flex-row flex-col md:items-center gap-2 w-full md:w-auto">
                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white text-sm px-4 py-1.5 rounded hover:bg-blue-700"
                                >
                                    Terapkan
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="text-sm px-4 py-1.5 rounded border text-black hover:bg-gray-100"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>
                    </div>
                </form>

                <div className="grid md:grid-cols-4 gap-2 text-sm text-gray-800 mb-2">
                    {/* Card 1 */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl transition">
                        <p className="text-gray-500">Total Produk Terjual</p>
                        <p className="text-2xl font-bold text-indigo-600">
                            {totalTerjual}
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl transition">
                        <p className="text-gray-500">Total Pendapatan</p>
                        <p className="text-2xl font-bold text-green-600">
                            {formatRupiah(totalPendapatan)}
                        </p>
                        <p className="text-xs text-gray-400">
                            (belum termasuk pajak & layanan)
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl transition">
                        <p className="text-gray-500">Jumlah Jenis Produk</p>
                        <p className="text-2xl font-bold text-pink-600">
                            {produkTerjual.length}
                        </p>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl transition">
                        <p className="text-gray-500">Produk Terlaris</p>
                        <p className="text-lg font-semibold">
                            {produkTerlaris?.nama ?? "-"}
                        </p>
                        <span className="text-sm text-gray-600">
                            {produkTerlaris?.jumlah_terjual ?? 0} unit
                        </span>
                    </div>

                    {/* Card 5 */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl transition">
                        <p className="text-gray-500">Produk Paling Sedikit</p>
                        <p className="text-lg font-semibold">
                            {produkTersedikit?.nama ?? "-"}
                        </p>
                        <span className="text-sm text-gray-600">
                            {produkTersedikit?.jumlah_terjual ?? 0} unit
                        </span>
                    </div>

                    {/* Card 6 */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl transition">
                        <p className="text-gray-500">
                            Kategori Terbanyak Dibeli
                        </p>
                        <p className="text-lg font-semibold">
                            {kategoriTerbanyak?.kategori ?? "-"}
                        </p>
                        <span className="text-sm text-gray-600">
                            {kategoriTerbanyak?.jumlah_terjual ?? 0} unit
                        </span>
                    </div>

                    {/* Card 7 */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl transition">
                        <p className="text-gray-500">
                            Kategori Paling Sedikit Dibeli
                        </p>
                        <p className="text-lg font-semibold">
                            {kategoriTersedikit?.kategori ?? "-"}
                        </p>
                        <span className="text-sm text-gray-600">
                            {kategoriTersedikit?.jumlah_terjual ?? 0} unit
                        </span>
                    </div>
                </div>

                {/* GRAFIK */}

                <div className="md:grid md:grid-cols-2 space-y-6 md:space-y-0 gap-2 mb-6 w-full">
                    <div className="bg-white shadow rounded-xl p-4">
                        <h2 className="text-md font-semibold mb-2">
                            Grafik Produk Terjual
                        </h2>
                        <Bar data={dataBar} options={optionsBarHorizontal} />
                    </div>

                    <div className="bg-white shadow rounded-xl p-4">
                        <h2 className="text-md font-semibold mb-2">
                            Grafik Pendapatan Produk
                        </h2>
                        <Line data={dataLine} options={optionsLine} />
                    </div>
                    <div className="bg-white shadow rounded-xl p-4 mb-6">
                        <h2 className="text-md font-semibold mb-2">
                            Tren Penjualan Produk (
                            {filter === "all" ? "Semua Waktu" : filter})
                        </h2>
                        {trenPenjualan.length > 0 ? (
                            <Line
                                data={dataLineTren}
                                options={optionsLineTren}
                            />
                        ) : (
                            <p className="text-sm text-gray-600">
                                Belum ada data penjualan untuk filter ini.
                            </p>
                        )}
                    </div>
                </div>

                {/* ANALISIS UMUM */}

                {/* TABEL PRODUK */}
                <div className="bg-white rounded-xl shadow p-4">
                    <h2 className="text-md font-semibold text-black mb-3">
                        Daftar Produk
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border">
                            <thead className="bg-gray-100 text-black">
                                <tr>
                                    <th className="p-2 border">No</th>
                                    <th className="p-2 border">Nama Produk</th>
                                    <th className="p-2 border">
                                        Jumlah Terjual
                                    </th>
                                    <th className="p-2 border">
                                        Total Pendapatan
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {produkTerjual.map((item, i) => (
                                    <tr
                                        key={i}
                                        className="border-t hover:bg-gray-50"
                                    >
                                        <td className="p-2 border">{i + 1}</td>
                                        <td className="p-2 border">
                                            {item.nama}
                                        </td>
                                        <td className="p-2 border">
                                            {item.jumlah_terjual}
                                        </td>
                                        <td className="p-2 border text-green-700">
                                            {formatRupiah(
                                                item.total_pendapatan
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

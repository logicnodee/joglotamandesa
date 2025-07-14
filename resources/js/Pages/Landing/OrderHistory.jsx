import { Head, Link, router, usePage } from "@inertiajs/react";
import clsx from "clsx";
import { useState } from "react";
import { BiSearch } from "react-icons/bi";

const OrderHistory = () => {
    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(number);
    };

    const { transaction, search } = usePage().props;
    const [query, setQuery] = useState(search || "");

    const handleSubmit = (e) => {
        e.preventDefault();
        router.get(
            route("order.history.search"),
            { search: query },
            { preserveState: true }
        );
    };

    return (
        <>
            <Head title="OrderHistory" />
            <nav
                className={clsx(
                    "fixed top-0 py-4 left-0 right-0 bg-white z-50 transition-transform duration-300"
                )}
            >
                <div className="flex items-center justify-between border-b px-4 pr-6 lg:pr-20 pb-4 md:px-10 lg:px-20">
                    <h1 className="text-sm font-bold text-black">Coffee</h1>
                    <div className="flex items-center gap-5">
                        <Link
                            href={route("order.history")}
                            className="text-sm font-medium text-blue-700"
                        >
                            Cek Pesanan
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="pt-28 pb-32 lg:pb-0">
                <div className="flex flex-col items-center justify-center">
                    <h1 className="text-2xl font-bold text-black mb-5">
                        Cek Status Pesanan
                    </h1>
                    <span className="block text-xs font-normal text-black mb-5">
                        Masukkan kode pesanan
                    </span>

                    <form
                        onSubmit={handleSubmit}
                        className="flex items-center justify-center gap-2"
                    >
                        <input
                            type="text"
                            name="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            required
                            className="px-2 py-2 rounded-md bg-neutral-100 border border-blue-700"
                            autoComplete="off"
                        />
                        <button
                            type="submit"
                            className="px-3 py-3 bg-blue-700 text-white rounded-md"
                        >
                            <BiSearch />
                        </button>
                    </form>
                </div>
                {transaction ? (
                    <div className="mt-5 flex flex-col items-center ">
                        <h1 className="text-sm font-bold text-black text-center mb-5">
                            Pesanan Ditemukan :
                        </h1>

                        <div className="mx-auto w-[90%] md:w-[70%] lg:w-[50%]">
                            <div className="flex items-center justify-between mb-2">
                                <h1 className="text-sm font-bold text-black">
                                    Atas Nama
                                </h1>
                                <span className="text-sm font-medium text-black">
                                    {transaction.nama_pelanggan}
                                </span>
                            </div>
                            <div className="flex items-center justify-between mb-2">
                                <h1 className="text-sm font-bold text-black">
                                    Kode Pesanan
                                </h1>
                                <span className="text-sm font-medium text-black">
                                    {transaction.kode_transaksi}
                                </span>
                            </div>
                            <div className="flex items-center justify-between mb-2">
                                <h1 className="text-sm font-bold text-black">
                                    Status
                                </h1>
                                <span
                                    className={clsx(
                                        "text-sm font-medium capitalize rounded-md text-blue-700",
                                        
                                    )}
                                >
                                    {transaction.status}
                                </span>
                            </div>

                            <div className="shadow rounded-md p-4 mt-4 bg-white">
                                {transaction.items.map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between relative mb-4"
                                    >
                                        {item.discount > 0 && (
                                            <div className="absolute -top-3 -left-6 py-2 px-1 bg-black/75 rounded-md text-yellow-300 text-xs font-bold">
                                                -{item.discount}%
                                            </div>
                                        )}
                                        <div className="flex items-center gap-2">
                                            <img
                                                src={`/storage/${item.image}`}
                                                alt=""
                                                className="w-10 h-10 rounded-md"
                                            />
                                            <h1 className="text-sm font-bold text-black">
                                                {item.name}
                                                <span className="block text-sm font-normal">
                                                    {item.quantity} x{" "}
                                                    {formatRupiah(item.price)}
                                                </span>
                                            </h1>
                                        </div>
                                        <div>
                                            <span className="text-sm font-bold text-black">
                                                {formatRupiah(item.total_price)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center justify-between mt-3 px-4">
                                <span className="text-sm font-bold text-black">
                                    Total
                                </span>
                                <span className="text-sm font-bold text-teal-700">
                                    {formatRupiah(transaction.subtotal)}
                                </span>
                            </div>
                        </div>
                        <div className="fixed w-full lg:mt-5 md:w-full lg:mx-auto lg:mb-20 lg:w-max lg:static left-0 right-0 bottom-0 pb-4 py-5 border-t lg:border-none bg-white px-5 lg:px-0">
                <Link
                    href={route("menues")}
                    className="w-full block text-sm lg:px-5 font-bold text-white bg-blue-700 lg:bg-transparent lg:text-blue-700 lg:border border-blue-700 py-2.5 text-center rounded-md"
                >
                    Kembali ke Menu
                </Link>
            </div>
                    </div>
                ) : (
                    search && (
                        <p className="text-black text-sm mt-4 font-medium text-center">
                            Pesanan tidak ditemukan.
                        </p>
                    )

                    
                )}
            </div>

            
        </>
    );
};

export default OrderHistory;

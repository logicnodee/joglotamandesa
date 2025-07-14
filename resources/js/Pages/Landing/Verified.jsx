import { useCartStore } from "@/Store/CartStore";
import { Head, Link } from "@inertiajs/react";
import clsx from "clsx";
import { useState } from "react";
import { BiCart, BiCopy } from "react-icons/bi";

const Verified = ({ transaction }) => {
    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(number);
    };
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(transaction.kode_transaksi).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000); // Reset copied after 2 seconds
        });
    };
    return (
        <>
            <Head title="Verified" />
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
                <div className="flex items-center justify-center mb-5">
                    <img
                        src="/assets/check.png"
                        className="w-[40%] md:w-[20%] lg:w-[10%] translate-x-3"
                        alt=""
                    />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-black text-center">
                        Berhasil membuat pesanan
                    </h1>
                    <p className="text-xs font-normal text-black max-w-[300px] text-center mx-auto">
                        Silahkan melakukan pembayaran melalui kasir untuk
                        memproses orderan anda.
                    </p>

                    <div className="mt-10 flex flex-col items-center">
                        <h1 className="text-xl font-bold text-black/50">
                            Kode Pesanan
                        </h1>
                        <div
                            id="copyToClipboard"
                            className="flex items-center gap-1 cursor-pointer"
                            onClick={handleCopy}
                        >
                            <span className="block text-xs font-medium text-black">
                                {transaction.kode_transaksi}
                            </span>
                            <BiCopy className="text-blue-700" />
                            {copied && (
                                <span className="text-blue-600 text-xs ml-2">
                                    Tersalin!
                                </span>
                            )}
                        </div>
                        <h1 className="text-xl font-bold text-black/50 mt-5">
                            Atas Nama
                        </h1>
                        <span className="block text-xs font-medium uppercase text-black">
                            {transaction.nama_pelanggan}
                        </span>

                        <div className="shadow rounded-md p-4 w-[90%] md:w-[70%] lg:w-[50%] mt-5 lg:mt-10">
                            {transaction.items.map((item, i) => (
                                <div
                                    key={i}
                                    className="flex items-center justify-between relative w-full mb-4"
                                >
                                    {item.discount > 0 && (
                                        <div className="absolute -top-3 -left-6 py-2 px-1 bg-black/75 rounded-md text-yellow-300 flex items-center justify-center text-xs font-bold">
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
                                                {item.quantity} x {""}
                                                {formatRupiah(item.price)}
                                            </span>
                                        </h1>
                                    </div>
                                    <div className="">
                                        <span className="text-sm font-bold text-black">
                                            {formatRupiah(item.total_price)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-between mt-3 px-4 w-[90%] md:w-[70%] lg:w-[50%]">
                            <span className="text-sm font-bold text-black">
                                Total
                            </span>
                            <span className="text-sm font-bold text-teal-700">
                                {formatRupiah(transaction.subtotal)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="fixed w-full lg:mt-5 md:w-full lg:mx-auto lg:mb-20 lg:w-[50%] lg:static left-0 right-0 bottom-0 pb-4 py-5 border-t lg:border-none bg-white px-5 lg:px-0">
                <span className="text-xs font-normal text-black block mb-1.5">
                    Salin <span className="text-blue-700">kode pesanan</span>{" "}
                    untuk melihat status pesanan anda
                </span>
                <Link href={route('order.history')} className="w-full block text-sm font-bold text-white bg-blue-700 py-2.5 text-center rounded-md">
                    Cek Status Pesanan
                </Link>
            </div>
        </>
    );
};

export default Verified;

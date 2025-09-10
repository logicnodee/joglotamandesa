import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { BsTrash3 } from "react-icons/bs";
import { PiX } from "react-icons/pi";
const Carts = ({
    data,
    isLoading,
    setData,
    formatRupiah,
    handleCheckout,
    config,
}) => {
    const { cartItems, isOpenCustomerDetails, closeModal } = useCartStore();

    const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0);

    // Ambil biaya layanan dari config (pastikan number)
    const serviceFee = Number(config.biaya_layanan) || 0;

    // Hitung pajak (pastikan number)
    const taxRate = Number(config.pajak_transaksi) || 0;
    const taxAmount = subtotal * (taxRate / 100);

    // Total pembayaran
    const totalPayment = subtotal + serviceFee + taxAmount;

    return (
        <AnimatePresence>
            {isOpenCustomerDetails && (
                <motion.div
                    className="fixed inset-0 z-50 bg-neutral-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={closeModal}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="bg-gray-50 shadow-xl w-full h-full overflow-y-auto pb-32 md:pb-0"
                        initial={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className="flex items-center sticky top-0 justify-start gap-2 bg-white py-5 px-4 md:px-20">
                            <button
                                type="button"
                                className="flex items-center gap-2"
                                onClick={closeModal}
                            >
                                <ArrowLeft className=" text-black" />{" "}
                                <h1 className="text-sm font-bold text-black ">
                                    Back
                                </h1>
                            </button>
                        </div>

                        <div className="md:px-20 py-4 px-4 w-full">
                            <div className="grid md:grid-cols-3 gap-2">
                                <div className="bg-white p-7 h-max rounded-xl">
                                    <h1 className="text-sm font-bold text-black mb-5">
                                        Informasi Pelanggan
                                    </h1>
                                    <div className="lg:mb-3 mb-2">
                                        <input
                                            type="hidden"
                                            name="website"
                                            value={data.website}
                                            onChange={(e) =>
                                                setData(
                                                    "website",
                                                    e.target.value
                                                )
                                            }
                                        />
                                        <label
                                            htmlFor="nama_pelanggan"
                                            className="text-sm font-regular text-black block mb-1"
                                        >
                                            Nama
                                        </label>

                                        <input
                                            autoComplete="off"
                                            required
                                            type="text"
                                            className="w-full bg-white border rounded-xl py-2 px-2 text-sm font-normal text-black"
                                            id="nama_pelanggan"
                                            name="nama_pelanggan"
                                            value={data.nama_pelanggan}
                                            onChange={(e) =>
                                                setData(
                                                    "nama_pelanggan",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="lg:mb-3 mb-2">
                                        <label
                                            htmlFor="nomor_meja"
                                            className="text-sm font-regular text-black block mb-1"
                                        >
                                            Nomor meja
                                        </label>
                                        <input
                                            autoComplete="off"
                                            required
                                            type="text"
                                            className="w-full bg-white border rounded-xl py-2 px-2 text-sm font-normal text-black"
                                            id="nomor_meja"
                                            name="nomor_meja"
                                            value={data.nomor_meja}
                                            onChange={(e) =>
                                                setData(
                                                    "nomor_meja",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>

                                    <div className="lg:mb-3 mb-2">
                                        <label
                                            htmlFor="jenis_pesanan"
                                            className="text-sm font-regular text-black block mb-1"
                                        >
                                            Jenis pesanan
                                        </label>
                                        <select
                                            autoComplete="off"
                                            type="text"
                                            className="w-full bg-white border rounded-xl py-2.5 px-2 text-sm font-normal text-black"
                                            id="jenis_pesanan"
                                            value={data.jenis_pesanan}
                                            onChange={(e) =>
                                                setData(
                                                    "jenis_pesanan",
                                                    e.target.value
                                                )
                                            }
                                            name="jenis_pesanan"
                                        >
                                            <option value="dinein">
                                                Dine in
                                            </option>
                                            <option value="takeaway">
                                                Take away
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                <div className="md:col-span-2 md:overflow-y-auto md:h-[70vh] md:pr-2">
                                    <div className="">
                                        {/* <h1 className="text-sm font-bold text-black py-5">
                                            Detail Pesanan
                                        </h1> */}

                                        {cartItems.length === 0 && (
                                            <p className="text-xs mt-4">
                                                Keranjang kosong
                                            </p>
                                        )}

                                        {cartItems.map((item) => (
                                            <div
                                                key={item.uid}
                                                className="md:flex bg-white p-5 rounded-xl justify-between mb-2 h-full border-b border-gray-100 pb-3"
                                            >
                                                <div className="">
                                                    <div className="md:flex items-start gap-2">
                                                        <div className="w-[100px] overflow-hidden rounded-md">
                                                            <img
                                                                src={`/storage/${item.image}`}
                                                                className="w-full h-full object-cover"
                                                                alt=""
                                                            />
                                                        </div>
                                                        <div>
                                                            <div className="text-base font-medium">
                                                                {item.name}
                                                            </div>

                                                            <div className="gap-2">
                                                                {/* VARIAN */}
                                                                {item?.is_serving_temperature_on ===
                                                                    0 && (
                                                                    <>
                                                                        <p className="text-xs font-regular text-black/70 ">
                                                                            Pilih
                                                                            opsi
                                                                        </p>
                                                                        <div className="mt-1 flex gap-1">
                                                                            {[
                                                                                "hot",
                                                                                "iced",
                                                                            ].map(
                                                                                (
                                                                                    v
                                                                                ) => (
                                                                                    <button
                                                                                        key={
                                                                                            v
                                                                                        }
                                                                                        type="button"
                                                                                        onClick={() =>
                                                                                            useCartStore
                                                                                                .getState()
                                                                                                .updateCartItem(
                                                                                                    item.uid,
                                                                                                    {
                                                                                                        note: v,
                                                                                                    }
                                                                                                )
                                                                                        }
                                                                                        className={clsx(
                                                                                            "px-4 py-2 text-xs rounded-xl border capitalize",
                                                                                            item.note ===
                                                                                                v
                                                                                                ? "bg-black text-white"
                                                                                                : "bg-white text-black"
                                                                                        )}
                                                                                    >
                                                                                        {
                                                                                            v
                                                                                        }
                                                                                    </button>
                                                                                )
                                                                            )}
                                                                        </div>
                                                                    </>
                                                                )}

                                                                {/* EXTRAS (single) */}
                                                                {item?.extras
                                                                    ?.length >
                                                                    0 && (
                                                                    <div className="mt-2">
                                                                        <p className="text-xs font-regular text-black/70 ">
                                                                            Pilih
                                                                            opsi
                                                                        </p>
                                                                        <div className="flex flex-wrap gap-2 mt-1">
                                                                            {item.extras.map(
                                                                                (
                                                                                    ex
                                                                                ) => (
                                                                                    <button
                                                                                        key={
                                                                                            ex.id
                                                                                        }
                                                                                        type="button"
                                                                                        disabled={
                                                                                            ex.is_available ==
                                                                                            1
                                                                                        }
                                                                                        onClick={() =>
                                                                                            useCartStore
                                                                                                .getState()
                                                                                                .selectExtra(
                                                                                                    item.uid,
                                                                                                    ex.id
                                                                                                )
                                                                                        }
                                                                                        className={clsx(
                                                                                            "px-4 py-2 text-xs rounded-xl border",
                                                                                            ex.selected
                                                                                                ? "bg-black text-white"
                                                                                                : "bg-white text-black",
                                                                                            ex.is_available ==
                                                                                                1 &&
                                                                                                "opacity-50 cursor-not-allowed"
                                                                                        )}
                                                                                    >
                                                                                        {
                                                                                            ex.name
                                                                                        }
                                                                                    </button>
                                                                                )
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex flex-col items-end gap-3 shrink-0">
                                                    <div className="mt-2 text-base font-medium">
                                                        {formatRupiah(
                                                            item.total
                                                        )}
                                                    </div>
                                                    <div
                                                        class="inline-flex rounded-md shadow-xs"
                                                        role="group"
                                                    >
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                useCartStore
                                                                    .getState()
                                                                    .decreaseQuantity(
                                                                        item.uid
                                                                    )
                                                            }
                                                            class="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-s-lg hover:bg-gray-100 hover:text-redbrown"
                                                        >
                                                            -
                                                        </button>
                                                        <button
                                                            type="button"
                                                            disabled
                                                            class="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 "
                                                        >
                                                            {item.quantity}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                useCartStore
                                                                    .getState()
                                                                    .increaseQuantity(
                                                                        item.uid
                                                                    )
                                                            }
                                                            class="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-e-lg hover:bg-gray-100 hover:text-redbrown  "
                                                        >
                                                            +
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                useCartStore
                                                                    .getState()
                                                                    .removeItem(
                                                                        item.uid
                                                                    )
                                                            }
                                                            className="text-black ml-2 text-sm font-bold"
                                                        >
                                                            <BsTrash3 />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className=" mt-2 p-7 rounded-xl bg-white">
                                        <div className="text-sm font-bold text-black mb-3">
                                            Rincian Pembayaran
                                        </div>

                                        {/* Subtotal */}
                                        <div className="flex items-center justify-between text-sm mb-2">
                                            <span className="text-sm font-normal text-black">
                                                Subtotal
                                            </span>
                                            <span>
                                                {formatRupiah(subtotal)}
                                            </span>
                                        </div>

                                        {/* Biaya Layanan */}
                                        <div className="flex items-center justify-between text-sm mb-2">
                                            <span className="text-sm font-normal text-black">
                                                Biaya Layanan
                                            </span>
                                            <span>
                                                {formatRupiah(serviceFee)}
                                            </span>
                                        </div>

                                        {/* Pajak */}
                                        <div className="flex items-center justify-between text-sm mb-2">
                                            <span className="text-sm font-normal text-black">
                                                Pajak ({taxRate}%)
                                            </span>
                                            <span>
                                                {formatRupiah(taxAmount)}
                                            </span>
                                        </div>

                                        <hr />

                                        {/* Total Pembayaran */}
                                        <div className="flex items-center justify-between text-sm mb-2 mt-2 font-bold">
                                            <span className="text-sm font-normal text-black">
                                                Total Pembayaran
                                            </span>
                                            <span>
                                                {formatRupiah(totalPayment)}
                                            </span>
                                        </div>

                                        <div className="mt-5">
                                            <h1 className="text-xs font-bold text-black">
                                                Kebijakan Pembatalan
                                            </h1>
                                            <p className="text-xs font-normal text-black/75">
                                                Anda tidak dapat melakukan
                                                pembatalan atau perubahan apapun
                                                pada pesanan setelah melakukan
                                                pembayaran
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="fixed bottom-0 left-0 right-0 bg-white flex justify-between items-center md:px-20 md:py-3 border-t">
                            <h1 className="text-sm font-regular text-black">
                                Total
                                <span className="block text-2xl font-medium text-black">
                                    {formatRupiah(totalPayment)}
                                </span>
                            </h1>
                            <button
                                className="bg-redbrown text-white text-sm font-bold md:rounded-md py-2.5 px-5"
                                disabled={isLoading}
                                onClick={handleCheckout}
                                type="submit"
                            >
                                Bayar
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Carts;

import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { PiMinusBold, PiPlusBold, PiTrashDuotone, PiX } from "react-icons/pi";
const Carts = ({ data, isLoading, setData, formatRupiah, handleCheckout }) => {
    const { cartItems, isOpenCustomerDetails, closeModal } = useCartStore();

    return (
        <AnimatePresence>
            {isOpenCustomerDetails && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={closeModal}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="bg-gray-50 shadow-xl lg:px-6 lg:pb-6 lg:pt-6 relative overflow-y-auto min-h-screen max-h-[80vh] min-w-full lg:min-h-0 lg:min-w-0 lg:max-w-3xl lg:rounded-md"
                        initial={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <button
                            type="button"
                            className="fixed z-[999] lg:top-4 lg:right-4 right-0 lg:left-auto left-0 top-0 flex items-center gap-1 lg:bg-transparent lg:px-2 px-6 lg:py-1 py-4 bg-white lg:rounded-md justify-between"
                            onClick={closeModal}
                        >
                            <h1 className="lg:hidden text-sm font-bold text-black ">
                                Checkout
                            </h1>
                            <PiX className="w-7 h-7 lg:text-white text-black/70" />{" "}
                        </button>

                        <div className="grid md:grid-cols-3 gap-2 md:gap-10 py-20 lg:py-0">
                            <div className="bg-white px-5 py-3">
                                <h1 className="text-sm font-bold text-black mb-5">
                                    Informasi Pelanggan
                                </h1>
                                <div className="lg:mb-3 mb-2">
                                    <input
                                        type="hidden"
                                        name="website"
                                        value={data.website}
                                        onChange={(e) =>
                                            setData("website", e.target.value)
                                        }
                                    />
                                    <label
                                        htmlFor="nama_pelanggan"
                                        className="text-sm font-normal mb-1 text-black/75 block"
                                    >
                                        Atas Nama
                                    </label>

                                    <input
                                        autoComplete="off"
                                        required
                                        type="text"
                                        className="w-full bg-neutral-50 border rounded-md py-2 px-2 text-sm font-normal text-black"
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
                                        className="text-sm font-normal mb-1 text-black/75 block"
                                    >
                                        Nomor Meja
                                    </label>
                                    <input
                                        autoComplete="off"
                                        required
                                        type="text"
                                        className="w-full bg-neutral-50 border rounded-md py-2 px-2 text-sm font-normal text-black"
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
                                        className="text-sm font-normal mb-1 text-black/75 block"
                                    >
                                        Jenis Pesanan
                                    </label>
                                    <select
                                        autoComplete="off"
                                        type="text"
                                        className="w-full bg-neutral-50 border rounded-md py-2.5 px-2 text-sm font-normal text-black"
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
                                        <option value="dinein">Dine in</option>
                                        <option value="takeaway">
                                            Take away
                                        </option>
                                    </select>
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <div className="px-5 py-3 bg-white">
                                    <h1 className="text-sm font-bold text-black">
                                        Detail Pesanan
                                    </h1>

                                    {cartItems.length === 0 && (
                                        <p className="text-xs mt-4">
                                            Keranjang kosong
                                        </p>
                                    )}

                                    {cartItems.map((item) => (
                                        <div
                                            key={item.uid}
                                            className="flex justify-between mt-5 h-full border-b border-neutral-50 pb-3"
                                        >
                                            <div className="flex flex-col">
                                                <div className="text-sm font-medium">
                                                    {item.name}
                                                </div>

                                                {/* VARIAN */}
                                                {item?.is_serving_temperature_on ===
                                                    0 && (
                                                    <div className="mt-1 flex gap-2">
                                                        {["hot", "iced"].map(
                                                            (v) => (
                                                                <button
                                                                    key={v}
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
                                                                        "px-2 py-1 text-xs rounded-md border",
                                                                        item.note ===
                                                                            v
                                                                            ? "bg-green-700 text-white"
                                                                            : "bg-white text-black"
                                                                    )}
                                                                >
                                                                    {v}
                                                                </button>
                                                            )
                                                        )}
                                                    </div>
                                                )}

                                                {/* EXTRAS (single) */}
                                                {item?.extras?.length > 0 && (
                                                    <div className="mt-2">
                                                        <p className="text-xs font-bold">
                                                            Tambahan:
                                                        </p>
                                                        <div className="flex flex-wrap gap-2 mt-1">
                                                            {item.extras.map(
                                                                (ex) => (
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
                                                                            "px-2 py-1 text-xs rounded-md border",
                                                                            ex.selected
                                                                                ? "bg-green-700 text-white"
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

                                                <div className="mt-2 text-xs font-medium">
                                                    {formatRupiah(item.total)}
                                                </div>
                                            </div>

                                            <div className="flex flex-col items-end">
                                                <div className="w-14 h-14 overflow-hidden rounded-md">
                                                    <img
                                                        src={`/storage/${item.image}`}
                                                        className="w-full h-full object-cover"
                                                        alt=""
                                                    />
                                                </div>

                                                <div className="flex items-center gap-3 mt-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            useCartStore
                                                                .getState()
                                                                .decreaseQuantity(
                                                                    item.uid
                                                                )
                                                        }
                                                        className="px-2 py-1 border rounded"
                                                    >
                                                        -
                                                    </button>
                                                    <div className="px-2">
                                                        {item.quantity}
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            useCartStore
                                                                .getState()
                                                                .increaseQuantity(
                                                                    item.uid
                                                                )
                                                        }
                                                        className="px-2 py-1 border rounded"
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
                                                        className="text-red-500 ml-3"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className=" mt-2 px-5 pt-3 pb-20 bg-white">
                                    <div className="text-sm font-bold text-black mb-3">
                                        Rincian Pembayaran
                                    </div>
                                    <div className="flex items-center justify-between text-sm font-bold">
                                        <span className="text-sm font-normal text-black">
                                            Total Pembayaran{" "}
                                        </span>
                                        <span>
                                            {formatRupiah(
                                                cartItems.reduce(
                                                    (sum, item) =>
                                                        sum + item.total,
                                                    0
                                                )
                                            )}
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

                        <div className="bg-white lg:bg-transparent fixed z-[999] pb-8 lg:pb-0 pt-3 px-5 bottom-0 left-0 right-0 lg:static">
                            <button
                                className="bg-green-800 text-white text-sm font-bold lg:rounded-md py-3 px-5 block w-full rounded-3xl"
                                disabled={isLoading}
                                onClick={handleCheckout}
                                type="submit"
                            >
                                Pesan Sekarang
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Carts;

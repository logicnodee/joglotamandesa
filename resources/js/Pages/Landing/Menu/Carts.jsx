import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { PiMinusBold, PiPlusBold, PiTrashDuotone, PiX } from "react-icons/pi";
const Carts = ({ data, isLoading, setData, formatRupiah, handleCheckout }) => {
    const {
        cartItems,
        isOpenCustomerDetails,
        closeModal,
        decreaseQuantity,
        increaseQuantity,
        removeItem,
        updateNote,
    } = useCartStore();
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

                        <div className="grid md:grid-cols-3 gap-2 md:gap-10 py-36 lg:py-0">
                            <div className="bg-white px-5 py-3">
                                <h1 className="text-sm font-bold text-black mb-5">Informasi Pelanggan</h1>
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
                                    <div className="">
                                        <h1 className="text-sm font-bold text-black">
                                            Detail Pesanan
                                        </h1>
                                    </div>
                                    {cartItems.map((item, i) => (
                                        <div
                                            key={i}
                                            className="flex justify-between mt-5 h-full border-b border-neutral-50 pb-3"
                                        >
                                            <div className="flex flex-col justify-between ">
                                                <div className="block text-sm font-medium lg:font-bold">
                                                    {item.name}
                                                </div>
                                                <div>
                                                    {item.note != "" && (
                                                        <div className="flex gap-1.5 mt-1.5">
                                                            {[
                                                                "hot",
                                                                "iced",
                                                            ].map(
                                                                (
                                                                    noteOption
                                                                ) => (
                                                                    <label
                                                                        key={
                                                                            noteOption
                                                                        }
                                                                        className={clsx(
                                                                            "cursor-pointer px-4 py-1 rounded-xl text-xs font-medium border",
                                                                            item.note ===
                                                                                noteOption
                                                                                ? "bg-green-50 border-green-700 text-green-700"
                                                                                : "border-neutral-200 text-green-700"
                                                                        )}
                                                                    >
                                                                        <input
                                                                            type="radio"
                                                                            name={`note-${item.id}-${i}`}
                                                                            value={
                                                                                noteOption
                                                                            }
                                                                            checked={
                                                                                item.note ===
                                                                                noteOption
                                                                            }
                                                                            onChange={() =>
                                                                                updateNote(
                                                                                    item.id,
                                                                                    item.note,
                                                                                    noteOption
                                                                                )
                                                                            }
                                                                            className="hidden"
                                                                        />
                                                                        {noteOption ===
                                                                        "hot"
                                                                            ? "Hot"
                                                                            : "Iced"}
                                                                    </label>
                                                                )
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="block lg:text-sm text-xs font-medium">
                                                    {formatRupiah(item.total)}
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <div className="w-14 h-14 rounded-md overflow-hidden flex items-center justify-center">
                                                    <img
                                                        src={`/storage/${item.image}`}
                                                        className="w-full h-full object-cover"
                                                        alt=""
                                                    />
                                                </div>

                                                <div className="flex items-center gap-10">
                                                    <button
                                                        type="button"
                                                        className="text-sm font-bold text-green-700"
                                                        onClick={() =>
                                                            removeItem(
                                                                item.id,
                                                                item.note
                                                            )
                                                        }
                                                    >
                                                        Hapus
                                                    </button>

                                                    <div className="">
                                                        <div className="flex items-center mt-1.5 border bg-white border-green-700 rounded-2xl w-max">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    decreaseQuantity(
                                                                        item.id,
                                                                        (item.note =
                                                                            item.note
                                                                                ? item.note
                                                                                : "")
                                                                    )
                                                                }
                                                                className="lg:px-4 py-1.5 px-3 text-green-700 text-sm font-medium"
                                                            >
                                                                -
                                                            </button>
                                                            <span className="px-1 py-1.5 lg:text-sm text-green-700 text-xs font-normal">
                                                                {item.quantity}
                                                            </span>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    increaseQuantity(
                                                                        item.id,
                                                                        (item.note =
                                                                            item.note
                                                                                ? item.note
                                                                                : "")
                                                                    )
                                                                }
                                                                className="lg:px-4 py-1.5 px-3 text-green-700 text-sm font-medium"
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    </div>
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

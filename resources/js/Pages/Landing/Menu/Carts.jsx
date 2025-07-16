import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { PiTrashDuotone, PiX } from "react-icons/pi";
const Carts = ({data, isLoading, setData, formatRupiah, handleCheckout}) => {
    const { cartItems, isOpenCustomerDetails, closeModal, decreaseQuantity, increaseQuantity, removeItem, updateNote } = useCartStore();
    return (
        <AnimatePresence>
            {isOpenCustomerDetails && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={closeModal}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="bg-white shadow-xl lg:px-6 p-6 pb-28 pt-28 lg:pb-6 lg:pt-6 relative overflow-y-auto min-h-screen max-h-screen min-w-full lg:min-h-0 lg:min-w-0 lg:max-w-3xl lg:rounded-md"
                        initial={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <button
                            type="button"
                            className="lg:absolute fixed z-[999] lg:top-4 lg:right-4 right-0 lg:left-auto left-0 top-0 flex items-center gap-1 lg:bg-transparent lg:px-2 px-6 lg:border-none border-b lg:py-1 py-4 bg-white lg:rounded-md justify-between"
                            onClick={closeModal}
                        >
                            <h1 className="lg:hidden text-sm font-bold text-black mb-5 mt-4">
                                Informasi Pesanan
                            </h1>
                            <PiX className="lg:w-4 lg:h-4 w-7 h-7 lg:text-black text-black/70" />{" "}
                        </button>

                        <div className="grid md:grid-cols-3 md:gap-10">
                            <div className="">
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
                                        className="text-sm font-medium mb-1 text-black lg:text-black block"
                                    >
                                        Atas Nama
                                    </label>

                                    <input
                                        autoComplete="off"
                                        required
                                        type="text"
                                        className="w-full bg-neutral-50 border rounded-md py-2 px-2 text-xs font-normal text-black"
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
                                        className="text-sm font-medium mb-1 text-black lg:text-black block"
                                    >
                                        Nomor Meja
                                    </label>
                                    <input
                                        autoComplete="off"
                                        required
                                        type="text"
                                        className="w-full bg-neutral-50 border rounded-md py-2 px-2 text-xs font-normal text-black"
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
                                        htmlFor="metode_pembayaran"
                                        className="text-sm font-medium mb-1 text-black lg:text-black block"
                                    >
                                        Metode Pembayaran
                                    </label>
                                    <select
                                        autoComplete="off"
                                        required
                                        type="text"
                                        className="w-full bg-neutral-50 border rounded-md py-2 px-2 text-xs font-normal text-black"
                                        id="metode_pembayaran"
                                        name="metode_pembayaran"
                                        value={data.metode_pembayaran}
                                        onChange={(e) =>
                                            setData(
                                                "metode_pembayaran",
                                                e.target.value
                                            )
                                        }
                                    >
                                        <option value="tunai">Tunai</option>
                                        <option value="transfer">
                                            Transfer
                                        </option>
                                    </select>
                                </div>
                                <div className="lg:mb-3 mb-2">
                                    <label
                                        htmlFor="jenis_pesanan"
                                        className="text-sm font-medium mb-1 text-black lg:text-black block"
                                    >
                                        Jenis Pesanan
                                    </label>
                                    <select
                                        autoComplete="off"
                                        type="text"
                                        className="w-full bg-neutral-50 border rounded-md py-2 px-2 text-xs font-normal text-black"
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
                                <div className="mb-5 border-b pb-3 mt-5">
                                    <h1 className="text-sm font-bold text-black">
                                        Item Pembelian
                                    </h1>
                                </div>
                                {cartItems.map((item, i) => (
                                    <div
                                        key={i}
                                        className="lg:flex items-center justify-between mb-3 border-b pb-3"
                                    >
                                        <div className="flex items-start gap-2">
                                            <div className="lg:w-10 lg:h-10 w-16 h-16 overflow-hidden flex items-center justify-center rounded-md">
                                                <img
                                                    src={`/storage/${item.image}`}
                                                    className="w-full h-full object-cover"
                                                    alt=""
                                                />
                                            </div>
                                            <div>
                                                <div className="">
                                                    <span className="block text-xs lg:text-sm font-medium lg:font-bold">
                                                        {item.name}
                                                    </span>
                                                    <div className="flex gap-2 items-center">
                                                        <span className="text-xs font-normal text-black/50 ">
                                                            Qty
                                                        </span>
                                                        <div className="flex items-center mt-1.5 border rounded-md w-max">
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
                                                                className="lg:px-3 px-2 lg:py-0 py-1 border-r text-black text-xs font-medium"
                                                            >
                                                                -
                                                            </button>
                                                            <span className="px-3 lg:text-sm text-xs font-normal">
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
                                                                className="lg:px-3 px-2 lg:py-0 py-1 border-l text-black text-xs font-medium"
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                                {item.note != "" && (
                                                    <div>
                                                        {["hot", "iced"].map(
                                                            (noteOption) => (
                                                                <label
                                                                    key={
                                                                        noteOption
                                                                    }
                                                                    className={clsx(
                                                                        "cursor-pointer px-4 py-2 rounded-md text-xs font-medium border",
                                                                        item.note ===
                                                                            noteOption
                                                                            ? "bg-blue-500 text-white"
                                                                            : "bg-white text-black"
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
                                        </div>
                                        <div className="flex items-center justify-end lg:justify-start lg:gap-5 relative">
                                            <span className="block lg:text-sm text-xs font-normal">
                                                {formatRupiah(item.total)}
                                            </span>
                                            <button
                                                type="button"
                                                className="w-7 h-7 absolute lg:-top-7 -top-10 right-0 flex items-center justify-center text-red-700"
                                                onClick={() =>
                                                    removeItem(
                                                        item.id,
                                                        item.note
                                                    )
                                                }
                                            >
                                                <PiTrashDuotone />
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                <div className="flex items-center justify-between text-sm font-bold mt-3">
                                    <span className="text-sm text-black">
                                        Subtotal{" "}
                                    </span>
                                    <span>
                                        {formatRupiah(
                                            cartItems.reduce(
                                                (sum, item) => sum + item.total,
                                                0
                                            )
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex bg-white lg:bg-transparent justify-between lg:justify-end border-t lg:mt-4 lg:pt-3 fixed z-[999] bottom-0 left-0 right-0 lg:static ">
                            <div className="lg:hidden py-3 px-5">
                                <span className="block text-xs font-normal text-black">
                                    Subtotal
                                </span>
                                <span className="block text-xl font-bold text-blue-700">
                                    {formatRupiah(
                                        cartItems.reduce(
                                            (sum, item) => sum + item.total,
                                            0
                                        )
                                    )}
                                </span>
                            </div>
                            <button
                                className="primary-button-sm rounded-none lg:rounded-md py-3 px-5"
                                disabled={isLoading}
                                onClick={handleCheckout}
                                type="submit"
                            >
                                Buat pesanan
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Carts;

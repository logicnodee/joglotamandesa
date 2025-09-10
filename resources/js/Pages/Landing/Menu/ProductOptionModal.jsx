// components/ProductOptionModal.jsx
import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
        import { AnimatePresence, motion } from "framer-motion";


export default function ProductOptionModal({ formatRupiah }) {
    const {
        selectedProduct,
        isProductModalOpen,
        closeProductModal,
        handleAddToCart,
    } = useCartStore();
    const [selectedNote, setSelectedNote] = useState("");
    const [selectedExtra, setSelectedExtra] = useState(null);

    useEffect(() => {
        if (isProductModalOpen && selectedProduct) {
            setSelectedNote("");
            setSelectedExtra(null);
        }
    }, [isProductModalOpen, selectedProduct]);

    if (!isProductModalOpen || !selectedProduct) return null;

    const confirmAdd = () => {
        if (selectedProduct.is_serving_temperature_on === 0 && !selectedNote) {
            toast.error("Pilih varian terlebih dahulu", {
                style: {
                    background: "#fff",
                    color: "#1e293b",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    fontSize: "14px",
                    fontWeight: "500",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                },
                iconTheme: {
                    primary: "#dc2626", // merah biar jelas error
                    secondary: "#fff",
                },
            });
            return;
        }

        // ✅ Jika ada extras tapi user belum pilih
        if (
            Array.isArray(selectedProduct.extras) &&
            selectedProduct.extras.length > 0 &&
            !selectedExtra
        ) {
            toast.error("Pilih varian terlebih dahulu", {
                style: {
                    background: "#fff",
                    color: "#1e293b",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    fontSize: "14px",
                    fontWeight: "500",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                },
                iconTheme: {
                    primary: "#dc2626",
                    secondary: "#fff",
                },
            });
            return;
        }

        // ✅ Kalau semua valid → tambahkan ke cart
        handleAddToCart(selectedProduct, {
            note: selectedNote || "",
            extraId: selectedExtra || null,
        });

        closeProductModal();
    };

    return (
        


<AnimatePresence>
  {isProductModalOpen && (
    <motion.div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="bg-white rounded-xl px-5 pt-7 pb-5 min-w-[300px] md:min-w-96 md:max-w-96 max-w-[300px]"
        initial={{ scale: 0.8, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* kode kamu tetap sama di sini */}
        <div className="flex items-start gap-3">
                    <div className="w-[70px] h-[70px] rounded-xl flex items-center justify-center overflow-hidden">
                        <img
                            src={`/storage/${selectedProduct.image}`}
                            className="w-full h-full object-cover"
                            alt={selectedProduct.name}
                        />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold mb-4">
                            {selectedProduct.name}
                            <span className="block text-sm font-regular">
                                {formatRupiah(selectedProduct.total_price)}
                            </span>
                        </h2>
                    </div>
                </div>

                <div>
                    {selectedProduct.is_serving_temperature_on === 0 && (
                        <div className="mb-2">
                            <p className="text-sm font-bold">Pilih Varian</p>
                            <div className="flex gap-2 mt-2">
                                {["hot", "iced"].map((v) => (
                                    <button
                                        key={v}
                                        type="button"
                                        onClick={() => setSelectedNote(v)}
                                        className={clsx(
                                            "px-3 py-1 text-sm rounded-md border capitalize",
                                            selectedNote === v
                                                ? "bg-redbrown text-white border-redbrown"
                                                : "bg-white border-gray-300"
                                        )}
                                    >
                                        {v}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    {Array.isArray(selectedProduct.extras) &&
                        selectedProduct.extras.length > 0 && (
                            <div className="mb-4">
                                <div className="flex items-center flex-wrap gap-2 mt-2">
                                    {selectedProduct.extras.map((extra) => (
                                        <label
                                            key={extra.id}
                                            className={clsx(
                                                "flex items-center gap-3 cursor-pointer rounded-lg border px-3 py-2 transition",
                                                selectedExtra === extra.id
                                                    ? "border-redbrown bg-redbrown/20"
                                                    : "border-gray-300 hover:border-redbrown",
                                                extra.is_available == 1 &&
                                                    "opacity-50 cursor-not-allowed"
                                            )}
                                        >
                                            {/* Radio custom */}
                                            <input
                                                type="radio"
                                                name="extra"
                                                value={extra.id}
                                                disabled={
                                                    extra.is_available == 1
                                                }
                                                checked={
                                                    selectedExtra === extra.id
                                                }
                                                onChange={() =>
                                                    setSelectedExtra(extra.id)
                                                }
                                                className="hidden"
                                            />
                                            <span
                                                className={clsx(
                                                    "w-4 h-4 flex items-center justify-center rounded-full border",
                                                    selectedExtra === extra.id
                                                        ? "border-redbrown bg-redbrown"
                                                        : "border-gray-400"
                                                )}
                                            >
                                                {selectedExtra === extra.id && (
                                                    <span className="w-2 h-2 bg-white rounded-full" />
                                                )}
                                            </span>

                                            <span
                                                className={clsx(
                                                    "text-sm font-medium",
                                                    extra.is_available == 1
                                                        ? "text-gray-400"
                                                        : "text-gray-800"
                                                )}
                                            >
                                                {extra.name}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}
                </div>

                <hr className="mt-2 mb-3" />

                <div className="flex justify-end gap-2.5 w-full">
                    <button
                        type="button"
                        onClick={closeProductModal}
                        className="px-4 py-2 bg-gray-200 rounded-md"
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        onClick={confirmAdd}
                        className="px-4 py-2 bg-redbrown w-full block text-white rounded-md"
                    >
                        Tambah
                    </button>
                </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

    );
}

// components/ProductOptionModal.jsx
import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";
import { useEffect, useState } from "react";

export default function ProductOptionModal({ formatRupiah }) {
  const { selectedProduct, isProductModalOpen, closeProductModal, handleAddToCart } = useCartStore();
  const [selectedNote, setSelectedNote] = useState("");
  const [selectedExtra, setSelectedExtra] = useState(null);

  useEffect(() => {
    if (isProductModalOpen && selectedProduct) {
      // reset each time a product modal opens
      setSelectedNote("");
      setSelectedExtra(null);
    }
  }, [isProductModalOpen, selectedProduct]);

  if (!isProductModalOpen || !selectedProduct) return null;

  const confirmAdd = () => {
    // validation: if product requires variant but none selected -> block
    if (selectedProduct.is_serving_temperature_on === 0 && !selectedNote) {
      return Swal.fire({ icon: "info", title: "Pilih varian terlebih dahulu" });
    }
    // If extras exist but optional — we allow none selected
    handleAddToCart(selectedProduct, { note: selectedNote || "", extraId: selectedExtra || null });
    closeProductModal();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-5 w-96">
        <h2 className="text-lg font-bold mb-4">{selectedProduct.name}</h2>

        {/* VARIAN */}
        {selectedProduct.is_serving_temperature_on === 0 && (
          <div className="mb-4">
            <p className="text-sm font-bold">Pilih Varian:</p>
            <div className="flex gap-2 mt-2">
              {["hot", "iced"].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setSelectedNote(v)}
                  className={clsx(
                    "px-3 py-1 text-sm rounded-md border",
                    selectedNote === v ? "bg-green-700 text-white border-green-700" : "bg-white border-gray-300"
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* EXTRAS (single choice) */}
        {Array.isArray(selectedProduct.extras) && selectedProduct.extras.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-bold">Pilih Tambahan (opsional):</p>
            <div className="flex flex-col gap-2 mt-2">
              {selectedProduct.extras.map((extra) => (
                <label key={extra.id} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="extra"
                    value={extra.id}
                    disabled={extra.is_available == 1}
                    checked={selectedExtra === extra.id}
                    onChange={() => setSelectedExtra(extra.id)}
                  />
                  <span className={clsx(extra.is_available == 1 ? "text-gray-400" : "text-black")}>
                    {extra.name}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={closeProductModal} className="px-4 py-2 bg-gray-200 rounded-md">
            Batal
          </button>
          <button type="button" onClick={confirmAdd} className="px-4 py-2 bg-green-700 text-white rounded-md">
            Tambah
          </button>
        </div>
      </div>
    </div>
  );
}

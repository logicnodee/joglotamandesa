import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";
import { BiPlus } from "react-icons/bi";

const Products = ({ filteredProducts, formatRupiah }) => {
    const { handleAddToCart, cartItems } = useCartStore();

    const getTotalCartQuantity = (productId) => {
        return cartItems
            .filter((item) => item.id === productId)
            .reduce((sum, item) => sum + item.quantity, 0);
    };

    const getRemainingStock = (product) => {
        const inCart = cartItems
            .filter((item) => item.id === product.id)
            .reduce((sum, item) => sum + item.quantity, 0);

        return product.stock - inCart;
    };

    return (
        <div className={clsx("overflow-x-hidden")}>
            {/* produk */}
            <div className="relative">
                <div
                    className={clsx(
                        "mt-5 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-2"
                    )}
                >
                    {filteredProducts.map((product, i) => (
                        <div
                            key={i}
                            className="p-4 rounded-md border w-full  bg-white hover:shadow-md flex md:flex-col gap-2.5"
                        >
                            <div className="w-[35vw] h-full md:h-[25vh] overflow-hidden flex items-center justify-center rounded-md md:w-full md:mb-2">
                                <img
                                    src={`/storage/${product.image}`}
                                    alt={product.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex flex-col justify-between md:justify-start h-full md:h-max w-full">
                                <h2 className="text-sm font-bold text-black">
                                    {product.name}
                                </h2>
                                <div className="flex flex-nowrap overflow-x-auto items-center gap-1.5">
                                    {product.extras.map((extra, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-neutral-100 text-black text-xs px-5 py-1.5"
                                        >
                                            {extra.name}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between">
                                    {product.is_stock_available == 1 ||
                                    getRemainingStock(product) <= 0 ? (
                                        <p className="text-red-500 text-xs">
                                            Tidak Tersedia
                                        </p>
                                    ) : (
                                        <p className="text-gray-400 text-xs">
                                            ({getRemainingStock(product)})
                                            Tersedia
                                        </p>
                                    )}
                                </div>

                                <div className="flex md:flex-col items-center md:items-start justify-between w-full">
                                    <p className="text-sm font-bold text-black md:mb-3">
                                        {product.discount ? (
                                            <>
                                                <span className="line-through mr-1">
                                                    {formatRupiah(
                                                        product.price
                                                    )}
                                                </span>
                                                <span className="text-green-600 font-bold">
                                                    {formatRupiah(
                                                        product.total_price
                                                    )}
                                                </span>
                                            </>
                                        ) : (
                                            formatRupiah(product.price)
                                        )}
                                    </p>

                                    <button
  type="button"
  disabled={getTotalCartQuantity(product.id) >= product.stock}
  onClick={() => {
    // buka modal jika VARIAN aktif (=== 0 menurut Anda) atau jika ada extras
    if (
      product.is_serving_temperature_on === 0 ||
      (Array.isArray(product.extras) && product.extras.length > 0)
    ) {
      useCartStore.getState().openProductModal(product);
    } else {
      // langsung add
      useCartStore.getState().handleAddToCart(product, { note: "", extraId: null });
    }
  }}
  className={clsx(
    "px-3 py-2 rounded-2xl text-xs font-bold flex items-center justify-center md:self-end transition",
    getTotalCartQuantity(product.id) >= product.stock
      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
      : "bg-green-700 text-white hover:bg-green-600"
  )}
>
  Tambah ke Keranjang
</button>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;

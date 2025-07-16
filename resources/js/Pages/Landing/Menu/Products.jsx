import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";

const Products = ({ filteredProducts, formatRupiah }) => {
    const { handleAddToCart } = useCartStore();
    return (
        <div className={clsx("overflow-x-hidden")}>
            {/* produk */}
            <div className="relative">
                <div
                    className={clsx(
                        "mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2"
                    )}
                >
                    {filteredProducts.map((product, i) => (
                        <div
                            key={i}
                            // onClick={() => handleAddToCart(product)}
                            className="cursor-pointer p-4 rounded-md border bg-white hover:shadow-md transition duration-200"
                        >
                            <img
                                src={`/storage/${product.image}`}
                                alt={product.name}
                                loading="lazy"
                                className="w-full h-32 object-cover rounded-md mb-2"
                            />
                            <h2 className="text-sm font-semibold text-black">
                                {product.name}
                            </h2>
                            <p className="text-xs text-gray-500">
                                {product.discount ? (
                                    <>
                                        <span className="line-through mr-1">
                                            {formatRupiah(product.price)}
                                        </span>
                                        <span className="text-green-600 font-bold">
                                            {formatRupiah(product.total_price)}
                                        </span>
                                    </>
                                ) : (
                                    formatRupiah(product.price)
                                )}
                            </p>
                            <div className="flex items-center justify-between">
                                {product.is_stock_available == 1 ? (
                                    <p className="text-red-500 text-xs mt-1">
                                        Stok habis
                                    </p>
                                ) : (
                                    <p className="text-gray-400 text-xs mt-1">
                                        Stok Tersedia
                                    </p>
                                )}

                                {product.is_serving_temperature_on == 1 && (
                                    <div className="text-sm font-bold text-black px-3 py-1 rounded-md bg-neutral-50">
                                        Hot / Iced
                                    </div>
                                )}
                            </div>
                            {product.is_serving_temperature_on == 0 ? (
                                <div className="grid grid-cols-2 gap-2 mt-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleAddToCart(product, "hot")
                                        }
                                        className="px-3 py-2 rounded-md bg-red-500 text-white text-sm font-bold"
                                    >
                                        Hot
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleAddToCart(product, "iced")
                                        }
                                        className="px-3 py-2 rounded-md bg-blue-500 text-white text-sm font-bold"
                                    >
                                        Iced
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => handleAddToCart(product)}
                                    className="px-3 py-2 rounded-md bg-blue-700 text-white text-sm font-bold mt-2"
                                >
                                    Tambah ke Keranjang
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;

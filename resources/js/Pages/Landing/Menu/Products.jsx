import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";
import { BiPlus } from "react-icons/bi";

const Products = ({ filteredProducts, formatRupiah }) => {
    const { handleAddToCart } = useCartStore();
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
                            // onClick={() => handleAddToCart(product)}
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

                                <div className="flex items-center justify-between">
                                    {product.is_stock_available == 1 ? (
                                        <p className="text-red-500 text-xs">
                                            Stok habis
                                        </p>
                                    ) : (
                                        <p className="text-gray-400 text-xs">
                                            Stok Tersedia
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

                                    {product.is_serving_temperature_on == 0 ? (
                                        <div className="grid grid-cols-2 gap-2 md:self-end">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleAddToCart(
                                                        product,
                                                        "hot"
                                                    )
                                                }
                                                className="px-3 py-2 border border-green-700 rounded-2xl text-green-700 text-xs flex items-center font-bold"
                                            >
                                                + Hot
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleAddToCart(
                                                        product,
                                                        "iced"
                                                    )
                                                }
                                                className="px-3 py-2 border border-transparent rounded-2xl bg-green-700 text-white text-xs flex items-center font-bold"
                                            >
                                                + Iced
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleAddToCart(product)
                                            }
                                            className="w-5 h-5 rounded-full bg-green-700 overflow-hidden flex items-center justify-center md:self-end"
                                        >
                                            <BiPlus className="text-white font-bold w-4 h-4" />
                                        </button>
                                    )}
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

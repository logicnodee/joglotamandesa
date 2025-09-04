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

                                <div className="flex items-center justify-between">
  {product.is_stock_available == 1 || getRemainingStock(product) <= 0 ? (
    <p className="text-red-500 text-xs">Tidak Tersedia</p>
  ) : (
    <p className="text-gray-400 text-xs">
      ({getRemainingStock(product)}) Tersedia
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

                                    {product.is_serving_temperature_on == 0 &&
                                    product.is_stock_available == 0 ? (
                                        <div className="grid grid-cols-2 gap-2 md:self-end">
                                            <button
                                                type="button"
                                                disabled={
                                                    getTotalCartQuantity(
                                                        product.id
                                                    ) >= product.stock
                                                }
                                                onClick={() =>
                                                    handleAddToCart(
                                                        product,
                                                        "hot"
                                                    )
                                                }
                                                className={clsx(
                                                    "px-3 py-2 border rounded-2xl text-xs flex items-center font-bold",
                                                    getTotalCartQuantity(
                                                        product.id
                                                    ) >= product.stock
                                                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                                        : "border-green-700 text-green-700 hover:bg-green-100"
                                                )}
                                            >
                                                + Hot
                                            </button>
                                            <button
                                                type="button"
                                                disabled={
                                                    getTotalCartQuantity(
                                                        product.id
                                                    ) >= product.stock
                                                }
                                                onClick={() =>
                                                    handleAddToCart(
                                                        product,
                                                        "iced"
                                                    )
                                                }
                                                className={clsx(
                                                    "px-3 py-2 rounded-2xl text-xs flex items-center font-bold",
                                                    getTotalCartQuantity(
                                                        product.id
                                                    ) >= product.stock
                                                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                                        : "bg-green-700 text-white hover:bg-green-600"
                                                )}
                                            >
                                                + Iced
                                            </button>
                                        </div>
                                    ) : (
                                        product.is_stock_available == 0 && (
                                            <button
                                                type="button"
                                                disabled={
                                                    getTotalCartQuantity(
                                                        product.id
                                                    ) >= product.stock
                                                }
                                                onClick={() =>
                                                    handleAddToCart(product)
                                                }
                                                className={clsx(
                                                    "w-5 h-5 rounded-full overflow-hidden flex items-center justify-center md:self-end",
                                                    getTotalCartQuantity(
                                                        product.id
                                                    ) >= product.stock
                                                        ? "bg-gray-400 cursor-not-allowed"
                                                        : "bg-green-700 hover:bg-green-600"
                                                )}
                                            >
                                                <BiPlus className="text-white font-bold w-4 h-4" />
                                            </button>
                                        )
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

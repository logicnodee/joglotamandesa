import { useCartStore } from "@/Store/CartStore";
import clsx from "clsx";

const Products = ({ categories, formatRupiah, categoryRefs }) => {
    const { cartItems } = useCartStore();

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
        <div className="w-full pb-32 md:pb-10">
            <div className="w-full relative h-[280px] md:h-[200px] rounded-xl overflow-hidden flex items-center justify-center mb-10">
                <div className="absolute inset-0 bg-redbrown/50 p-7 md:px-20">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                        Menu Tradisional & Signature Kami
                    </h1>
                    <p className="text-base md:text-lg lg:max-w-3xl font-regular text-white">
                        Temukan ragam rupa hidangan istimewa yang diracik sepenuh hati. 
                        Dari resep warisan klasik Nusantara warisan leluhur, hingga menu kreasi 
                        jagoan koki kami—setiap sajian dihidangkan murni untuk memberikan 
                        harmoni gizi, pelepas rindu, dan pengalaman bersantap yang sempurna.{" "}
                    </p>
                </div>
                <img
                    src="/assets/landing/1.webp"
                    className="w-full object-cover"
                    alt=""
                />
            </div>
            {categories.map((category) => (
                <div
                    key={category.id}
                    id={category.category_name}
                    ref={categoryRefs.current[category.category_name]}
                    className="mb-12 scroll-mt-32 md:w-full"
                >
                    {category.products.length > 0 && (
                        <>
                            <h2 className="text-2xl font-bold mb-6 text-black uppercase">
                                {category.category_name}
                            </h2>

                            <div className="grid md:grid-cols-2 w-full md:gap-6 gap-2.5">
                                {category.products.map((product) => (
                                    <div
                                        key={product.id}
                                        className="lg:flex md:inline flex md:items-start items-center gap-4"
                                    >
                                        <img
                                            src={`/storage/${product.image}`}
                                            alt={product.name}
                                            className="md:w-[150px] md:h-[150px] w-[100px] h-[100px] shrink-0 object-cover rounded-md"
                                        />
                                        <div className="w-full md:w-auto">
                                            <h3 className="text-xl font-bold">
                                                {product.name}
                                            </h3>
                                            
                                            
                                            <div className="flex md:flex-col items-center md:items-start justify-between w-full">
                                                <p className="text-base font-regular text-black md:mb-3">
                                                    {product.discount ? (
                                                        <>
                                                            <span className="line-through mr-1 text-sm text-red-600">
                                                                {formatRupiah(
                                                                    product.price
                                                                )}
                                                            </span>
                                                            <span className="font-bold">
                                                                {formatRupiah(
                                                                    product.total_price
                                                                )}
                                                            </span>
                                                        </>
                                                    ) : (
                                                        formatRupiah(
                                                            product.price
                                                        )
                                                    )}
                                                </p>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                {product.is_stock_available ==
                                                    1 ||
                                                getRemainingStock(product) <=
                                                    0 ? (
                                                    <p className="text-red-500 text-xs">
                                                        Tidak Tersedia
                                                    </p>
                                                ) : (
                                                    <p className="text-gray-400 text-xs">
                                                        (
                                                        {getRemainingStock(
                                                            product
                                                        )}
                                                        ) Tersedia
                                                    </p>
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                disabled={
                                                    getTotalCartQuantity(
                                                        product.id
                                                    ) >= product.stock
                                                }
                                                onClick={() => {
                                                    if (
                                                        product.is_serving_temperature_on ===
                                                            0 ||
                                                        (Array.isArray(
                                                            product.extras
                                                        ) &&
                                                            product.extras
                                                                .length > 0)
                                                    ) {
                                                        useCartStore
                                                            .getState()
                                                            .openProductModal(
                                                                product
                                                            );
                                                    } else {
                                                        // langsung add
                                                        useCartStore
                                                            .getState()
                                                            .handleAddToCart(
                                                                product,
                                                                {
                                                                    note: "",
                                                                    extraId:
                                                                        null,
                                                                }
                                                            );
                                                    }
                                                }}
                                                className={clsx(
                                                    "px-3 py-2 rounded-xl text-xs mt-2 font-bold flex w-full items-center justify-center md:self-end transition",
                                                    getTotalCartQuantity(
                                                        product.id
                                                    ) >= product.stock
                                                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                                        : "bg-redbrown text-white hover:bg-redbrown"
                                                )}
                                            >
                                                Tambah ke Keranjang
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Products;

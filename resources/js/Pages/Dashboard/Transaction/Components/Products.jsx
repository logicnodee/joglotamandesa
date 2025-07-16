import clsx from "clsx";
import { BiSearch } from "react-icons/bi";

const Products = ({
    isSidebarClosed,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categories,
    filteredProducts,
    handleAddToCart,
    formatRupiah,
}) => {
    return (
        <div
            className={clsx(
                "overflow-x-hidden",
                isSidebarClosed
                    ? "md:max-w-[50vw] lg:max-w-[60vw]"
                    : "md:max-w-[35vw] lg:max-w-[50vw]"
            )}
        >
            {/* produk */}
            <div className="relative">
                <div
                    className={clsx(
                        "md:flex mb-2",
                        isSidebarClosed
                            ? "flex-col md:items-center md:justify-between md:flex-row"
                            : "md:flex-col lg:flex-row md:gap-2 lg:justify-between"
                    )}
                >
                    <h1 className="text-sm md:mb-0 mb-3 lg:text-xl font-bold text-black">
                        Daftar Menu{" "}
                        <span className="block text-xs font-normal">
                            Klik produk untuk menambahkan ke keranjang
                        </span>
                    </h1>

                    <form className="pl-3 pr-2 md:order-2 order-1 shadow bg-white flex items-center rounded-md gap-2">
                        <label htmlFor="search">
                            <BiSearch width={8} height={8} />
                        </label>
                        <input
                            type="text"
                            id="search"
                            className="py-1.5 bg-transparent text-sm w-full font-normal text-black outline-none"
                            placeholder="Cari produk.."
                            autoComplete="off"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </form>
                </div>

                <div className="flex items-center gap-1 mt-2 overflow-x-auto">
                    {/* Tombol tampilkan semua */}
                    <button
                        type="button"
                        className={clsx(
                            "text-xs px-3 py-1 rounded-md text-nowrap shrink-0",
                            selectedCategory === null
                                ? "bg-blue-600 text-white"
                                : "bg-white text-black"
                        )}
                        onClick={() => setSelectedCategory(null)}
                    >
                        Semua
                    </button>

                    {/* Tombol tiap kategori */}
                    {categories.map((category, i) => (
                        <button
                            type="button"
                            key={i}
                            className={clsx(
                                "text-xs px-3 py-1 rounded-md text-nowrap",
                                selectedCategory === category.category_name
                                    ? "bg-blue-600 text-white"
                                    : "bg-white text-black"
                            )}
                            onClick={() =>
                                setSelectedCategory(
                                    selectedCategory === category.category_name
                                        ? null
                                        : category.category_name
                                )
                            }
                        >
                            {category.category_name}
                        </button>
                    ))}
                </div>

                <div
                    className={clsx(
                        "mt-5 grid  gap-2",
                        isSidebarClosed
                            ? "md:grid-cols-2 lg:grid-cols-3"
                            : "md:grid-cols-1 lg:grid-cols-3"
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

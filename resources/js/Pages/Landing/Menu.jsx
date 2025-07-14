import { Head, useForm } from "@inertiajs/react";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";
import { BiCart, BiSearch } from "react-icons/bi";
import { motion, AnimatePresence } from "framer-motion";
import { PiTrashDuotone, PiX } from "react-icons/pi";
import { useCartStore } from "@/Store/CartStore";
import { BsStarFill } from "react-icons/bs";

const Menu = ({ categories }) => {
    const {
        cartItems,
        handleAddToCart,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        isOpenCustomerDetails,
        toggleCustomerDetails,
        closeModal,
    } = useCartStore();

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);

    const { data, setData, post, processing } = useForm({
        website: "",
        nama_pelanggan: "",
        nomor_meja: "",
        metode_pembayaran: "tunai",
        jenis_pesanan: "dinein",
        items: [],
    });

    useEffect(() => {
        setData("items", cartItems);
    }, [cartItems]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("menues.store"), {
            onSuccess: () => {
                setData("website", "");
                setData("nama_pelanggan", "");
                setData("nomor_meja", "");
                setData("metode_pembayaran", "");
                setData("jenis_pesanan", "dinein");
                setData("items", []);
            },
        });
    };

    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(number);
    };

    const allProducts = useMemo(() => {
        return categories.flatMap((category) =>
            category.products.map((product) => ({
                ...product,
                category: category.category_name,
            }))
        );
    }, [categories]);

    const filteredProducts = useMemo(() => {
        return allProducts.filter((product) => {
            const matchName = product.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase());
            const matchCategory =
                !selectedCategory || product.category === selectedCategory;
            return matchName && matchCategory;
        });
    }, [searchTerm, selectedCategory, allProducts]);

    const [showNavbar, setShowNavbar] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                setShowNavbar(false);
            } else {
                setShowNavbar(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <>
            <Head title="Menu" />

            <nav
                className={clsx(
                    "fixed top-0 py-4 left-0 right-0 bg-white z-50 transition-transform duration-300",
                    showNavbar ? "translate-y-0" : "-translate-y-full"
                )}
            >
                <div className="flex items-center justify-between border-b px-4 pr-6 lg:pr-20 pb-4 md:px-10 lg:px-20">
                    <h1 className="text-sm font-bold text-black">Coffee</h1>
                    <div className="flex items-center gap-5">
                        <form className="pl-3 pr-2 shadow bg-neutral-50 flex items-center rounded-md gap-2">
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
                        <button
                            type="button"
                            onClick={toggleCustomerDetails}
                            className="text-xl relative group"
                        >
                            <BiCart />

                            <div className="absolute w-5 h-5 text-xs font-medium rounded-full bg-blue-600 text-white flex items-center justify-center -top-3 -right-4">
                                {cartItems.length}
                            </div>
                        </button>
                    </div>
                </div>

                <div className={clsx("flex mb-5 px-4 md:px-10 lg:px-20 pt-4 ")}>
                    <h1 className="text-3xl md:mb-0 lg:text-3xl font-bold text-black">
                        Daftar Menu{" "}
                        <span className="block text-sm font-normal">
                            Klik produk untuk menambahkan ke keranjang
                        </span>
                    </h1>
                </div>

                <div className="flex items-center md:justify-between gap-1 mt-2 overflow-x-auto px-4 md:px-10 lg:px-20">
                    {/* Tombol tampilkan semua */}
                    <div className="hidden md:inline">
                        <span className="text-sm font-bold text-black">
                            Filter
                        </span>
                    </div>
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            className={clsx(
                                "text-xs md:text-sm px-3 md:px-5 py-1 rounded-md text-nowrap shrink-0",
                                selectedCategory === null
                                    ? "bg-black text-white"
                                    : "bg-neutral-50 text-black"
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
                                    "text-xs md:text-sm px-3 md:px-5 py-1 rounded-md text-nowrap",
                                    selectedCategory === category.category_name
                                        ? "bg-black text-white"
                                        : "bg-neutral-50 text-black"
                                )}
                                onClick={() =>
                                    setSelectedCategory(
                                        selectedCategory ===
                                            category.category_name
                                            ? null
                                            : category.category_name
                                    )
                                }
                            >
                                {category.category_name}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            <form
                onSubmit={handleSubmit}
                className="w-full h-auto px-2 pb-20 overflow-x-hidden pt-48 md:pt-48 md:px-10 lg:px-20"
            >
                {/* jika sidebar menutup maka g */}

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
                                    onClick={() => handleAddToCart(product)}
                                    className="cursor-pointer md:p-0 group border rounded-md bg-white overflow-hidden hover:shadow-md transition duration-200 relative"
                                >
                                    {product.is_favorite == 0 && (
                                        <div className="absolute z-30 top-3 left-3">
                                            <span className="bg-white border-2 border-transparent md:px-4 px-1 py-1 rounded-md md:text-sm text-xs font-bold flex items-center gap-1">
                                                <BsStarFill className="text-yellow-400" />{" "}
                                                Favorit
                                            </span>
                                        </div>
                                    )}
                                    {product.discount > 0 && (
                                        <div className="absolute z-30 top-3 right-3">
                                            <span className="border-2 border-yellow-400 text-yellow-400 md:px-4 px-1 py-1 rounded-md md:text-sm text-xs font-bold flex items-center gap-1">
                                                -{product.discount}%
                                            </span>
                                        </div>
                                    )}
                                    <img
                                        src={`/storage/${product.image}`}
                                        alt={product.name}
                                        className="w-full h-32 object-cover rounded-md mb-2 group-hover:scale-110 transition duration-300"
                                    />
                                    <div className="px-4 pb-4 pt-2">
                                        <h2 className="text-sm font-semibold text-black">
                                            {product.name}
                                        </h2>
                                        <p className="text-sm text-gray-500">
                                            {product.discount ? (
                                                <>
                                                    <span className="line-through mr-1">
                                                        {formatRupiah(
                                                            product.price
                                                        )}
                                                    </span>
                                                    <span className="text-blue-600 font-bold">
                                                        {formatRupiah(
                                                            product.total_price
                                                        )}
                                                    </span>
                                                </>
                                            ) : (
                                                formatRupiah(product.price)
                                            )}
                                        </p>
                                        {product.is_stock_available == 1 ? (
                                            <p className="text-red-500 text-xs mt-1 px-2 py-1 rounded-md w-max bg-red-50">
                                                Stok habis
                                            </p>
                                        ) : (
                                            <p className="text-blue-400 text-xs mt-1 px-2 py-1 rounded-md w-max bg-blue-50">
                                                Stok Tersedia
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="fixed bottom-0 left-0 right-0 md:pb-5 pb-8 md:pt-3 pt-5 z-50 md:px-20 px-4 md:bg-white bg-neutral-50">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-black">
                            Subtotal:
                        </span>
                        <div className="flex items-center gap-5">
                            <span className="text-sm font-medium text-blue-700">
                                {formatRupiah(
                                    cartItems.reduce(
                                        (sum, item) => sum + item.total,
                                        0
                                    )
                                )}
                            </span>
                            <button
                                type="button"
                                onClick={toggleCustomerDetails}
                                className="primary-button-sm"
                            >
                                Order Sekarang
                            </button>
                        </div>
                    </div>
                </div>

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
                                                    setData(
                                                        "website",
                                                        e.target.value
                                                    )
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
                                                <option value="tunai">
                                                    Tunai
                                                </option>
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
                                                <option value="dinein">
                                                    Dine in
                                                </option>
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
                                                                            item.id
                                                                        )
                                                                    }
                                                                    className="lg:px-3 px-2 lg:py-0 py-1 border-r text-black text-xs font-medium"
                                                                >
                                                                    -
                                                                </button>
                                                                <span className="px-3 lg:text-sm text-xs font-normal">
                                                                    {
                                                                        item.quantity
                                                                    }
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        increaseQuantity(
                                                                            item.id
                                                                        )
                                                                    }
                                                                    className="lg:px-3 px-2 lg:py-0 py-1 border-l text-black text-xs font-medium"
                                                                >
                                                                    +
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-end lg:justify-start lg:gap-5 relative">
                                                    <span className="block lg:text-sm text-xs font-normal">
                                                        {formatRupiah(
                                                            item.total
                                                        )}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        className="w-7 h-7 absolute lg:-top-7 -top-10 right-0 flex items-center justify-center text-red-700"
                                                        onClick={() =>
                                                            removeItem(item.id)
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
                                                        (sum, item) =>
                                                            sum + item.total,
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
                                                    (sum, item) =>
                                                        sum + item.total,
                                                    0
                                                )
                                            )}
                                        </span>
                                    </div>
                                    <button
                                        className="primary-button-sm rounded-none lg:rounded-md py-3 px-5"
                                        disabled={processing}
                                        type="submit"
                                    >
                                        Buat pesanan
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </form>
        </>
    );
};

export default Menu;

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import useSidebarStore from "@/Store/SidebarStore";
import { Head, useForm } from "@inertiajs/react";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";
import { BiChevronDown, BiChevronUp, BiSearch } from "react-icons/bi";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import { PiTrashDuotone, PiX } from "react-icons/pi";

const Index = ({ auth, categories }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [cartItems, setCartItems] = useState([]);

    const isSidebarClosed = useSidebarStore((state) => state.isSidebarClosed);

    const [isOpenForm, setIsOpenForm] = useState(false);

    const toggleForm = () => {
        setIsOpenForm(!isOpenForm);
    };

    const { data, setData, post, processing } = useForm({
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
        post(route("dashboard.transactions.store"), {
            onSuccess: () => {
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

    const handleAddToCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(
                (item) => item.id === product.id
            );

            let updatedCart;

            if (existingItem) {
                updatedCart = prevItems.map((item) =>
                    item.id === product.id
                        ? {
                              ...item,
                              quantity: item.quantity + 1,
                              total:
                                  (item.quantity + 1) *
                                  (product.total_price || product.price),
                          }
                        : item
                );
            } else {
                updatedCart = [
                    ...prevItems,
                    {
                        id: product.id,
                        name: product.name,
                        image: product.image,
                        kategori: product.category?.category_name || "",
                        price: parseFloat(product.price),
                        discount: product.discount || 0,
                        total_price: parseFloat(
                            product.total_price || product.price
                        ),
                        quantity: 1,
                        total: parseFloat(product.total_price || product.price),
                    },
                ];
            }
            setData("items", updatedCart);
            Swal.fire({
                icon: "success",
                title: "Success",
                text: "Item Ditambahkan",
                toast: true,
                position: "top",
                timer: 3000,
                showConfirmButton: false,
            });
            return updatedCart;
        });
    };

    const increaseQuantity = (productId) => {
        setCartItems((prevItems) => {
            const updated = prevItems.map((item) =>
                item.id === productId
                    ? {
                          ...item,
                          quantity: item.quantity + 1,
                          total: (item.quantity + 1) * item.total_price,
                      }
                    : item
            );
            setData("items", updated);
            return updated;
        });
    };

    const decreaseQuantity = (productId) => {
        setCartItems((prevItems) => {
            const updated = prevItems
                .map((item) =>
                    item.id === productId && item.quantity > 1
                        ? {
                              ...item,
                              quantity: item.quantity - 1,
                              total: (item.quantity - 1) * item.total_price,
                          }
                        : item
                )
                .filter((item) => item.quantity > 0); // opsional: hapus item qty 0

            setData("items", updated);
            return updated;
        });
    };

    const removeItem = (id) => {
        const updatedCart = cartItems.filter((item) => item.id !== id);
        setCartItems(updatedCart);
        setData("items", updatedCart); // jika kamu sinkronkan dengan form data
    };

    const [isOpenCustomerDetails, setIsOpenCustomerDetails] = useState(false);

    const toggleCustomerDetails = () => {
        setIsOpenCustomerDetails(true);
        setIsOpenForm(false);
    };

    const closeModal = () => {
        setIsOpenCustomerDetails(false);
        setIsOpenForm(true);
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Create new transaction" />

            <form
                onSubmit={handleSubmit}
                className="w-full h-auto px-2 pt-5 pb-20 overflow-x-hidden"
            >
                {/* jika sidebar menutup maka g */}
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
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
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
                                        selectedCategory ===
                                            category.category_name
                                            ? "bg-blue-600 text-white"
                                            : "bg-white text-black"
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
                                    onClick={() => handleAddToCart(product)}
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
                                    {product.is_stock_available == 1 ? (
                                        <p className="text-red-500 text-xs mt-1">
                                            Stok habis
                                        </p>
                                    ) : (
                                        <p className="text-gray-400 text-xs mt-1">
                                            Stok Tersedia
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div
                    onClick={toggleForm}
                    className="fixed bottom-0 flex justify-center left-0 right-0 md:hidden z-50 px-5 pt-4 pb-5 bg-blue-600 rounded-t-xl"
                >
                    <div className="flex items-center justify-center text-blue-700 w-12 h-12 rounded-full bg-white shadow border mx-auto absolute -top-3">
                        <BiChevronUp className="w-7 h-7 animate-pulse" />
                    </div>
                    <div className="flex w-full items-center justify-between">
                        <span className="text-sm font-normal text-white">
                            Subtotal
                        </span>
                        <span className="text-lg font-bold text-white">
                            {formatRupiah(
                                cartItems.reduce(
                                    (sum, item) => sum + item.total,
                                    0
                                )
                            )}
                        </span>
                    </div>
                </div>

                {/* forms */}
                <div
                    className={clsx(
                        "space-y-2 bg-white transition-all duration-700 md:rounded-none rounded-t-xl border-l py-4 px-4 bottom-0 left-0 overflow-y-auto md:left-auto right-0 fixed z-[999]",
                        isSidebarClosed
                            ? "md:w-[32vw] lg:w-[27vw]"
                            : "md:w-[30vw] lg:w-[23vw]",
                        isOpenForm
                            ? "md:translate-y-0 top-20 md:top-0"
                            : "top-[100%] md:top-0",
                        isOpenCustomerDetails && "!hidden"
                    )}
                >
                    <div
                        onClick={toggleForm}
                        className="flex items-center md:hidden py-2 justify-center text-blue-700 text-sm font-medium border border-blue-700 rounded-md "
                    >
                        <BiChevronDown className="animate-pulse" /> Sembunyikan
                    </div>
                    <div className="">
                        <div className="">
                            <div className="mb-5 pb-3 mt-5">
                                <h1 className="text-sm font-bold text-black">
                                    Item Pembelian
                                </h1>
                            </div>
                            {cartItems.map((item, i) => (
                                <div
                                    key={i}
                                    className="flex items-center justify-between mb-3 border-b pb-3"
                                >
                                    <div className="flex items-center gap-2">
                                        <img
                                            src={`/storage/${item.image}`}
                                            className="w-10 h-10 rounded-md"
                                            alt=""
                                        />
                                        <div>
                                            <span className="block text-xs lg:text-sm font-medium lg:font-bold">
                                                {item.name}
                                            </span>
                                            <div className="flex gap-2 items-center">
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
                                                        {item.quantity}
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
                                    <div className="flex lg:items-center items-end justify-end lg:justify-start lg:flex-row flex-col lg:gap-5 relative">
                                        <span className="block lg:text-sm text-xs font-medium lg:order-1 order-2">
                                            {formatRupiah(item.total)}
                                        </span>
                                        <button
                                            type="button"
                                            className="w-7 h-7 lg:-top-7 -top-10 right-0 flex items-center justify-center text-red-700 order-1 lg:order-2"
                                            onClick={() => removeItem(item.id)}
                                        >
                                            <PiTrashDuotone />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <div className="mt-5 flex items-center justify-between">
                                <span className="text-sm font-bold text-black">
                                    Total
                                </span>
                                <span className="text-sm font-bold text-black lg:pr-10">
                                    {formatRupiah(
                                        cartItems.reduce(
                                            (sum, item) => sum + item.total,
                                            0
                                        )
                                    )}
                                </span>
                            </div>
                        </div>

                        <div className="mt-10">
                            <button
                                type="button"
                                onClick={toggleCustomerDetails}
                                className="primary-button-sm"
                            >
                                Buat Pesanan
                            </button>
                        </div>
                    </div>
                </div>

                <AnimatePresence>
                    {isOpenCustomerDetails && (
                        <motion.div
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 md:pr-10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onClick={closeModal}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div
                                className="bg-white rounded-2xl shadow-xl p-6 relative overflow-y-auto min-w-[90%] md:min-w-max max-h-[90vh]"
                                initial={{ scale: 0.9, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <button
                                    type="button"
                                    className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
                                    onClick={closeModal}
                                >
                                    <PiX className="w-5 h-5" />
                                </button>

                                <h2 className="text-xl font-semibold mb-4">
                                    Detail Transaksi
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    <div>
                                        <label
                                            htmlFor="nama_pelanggan"
                                            className="text-sm font-medium mb-1 text-black block"
                                        >
                                            Cust
                                        </label>
                                        <input
                                            autoComplete="off"
                                            type="text"
                                            className="w-full border rounded-md py-2 px-2 text-xs font-normal text-black"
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
                                    <div className="">
                                        <label
                                            htmlFor="nomor_meja"
                                            className="text-sm font-medium mb-1 text-black block"
                                        >
                                            Nomor Meja
                                        </label>
                                        <input
                                            autoComplete="off"
                                            type="text"
                                            className="w-full border rounded-md py-2 px-2 text-xs font-normal text-black"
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
                                </div>

                                <div className="mt-2">
                                    <label
                                        htmlFor="metode_pembayaran"
                                        className="text-sm font-medium mb-1 text-black block"
                                    >
                                        Metode Pembayaran
                                    </label>
                                    <select
                                        autoComplete="off"
                                        required
                                        type="text"
                                        className="w-full border rounded-md py-2 px-2 text-xs font-normal text-black"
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
                                        <option value="transfer">Transfer</option>
                                    </select>
                                </div>
                                <div className="mt-2">
                                    <label
                                        htmlFor="jenis_pesanan"
                                        className="text-sm font-medium mb-1 text-black block"
                                    >
                                        Jenis Pesanan
                                    </label>
                                    <select
                                        autoComplete="off"
                                        type="text"
                                        className="w-full border rounded-md py-2 px-2 text-xs font-normal text-black"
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

                                <button disabled={processing} className="mt-5 primary-button-sm" type="submit">
                                    Buat pesanan
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </form>
        </AuthenticatedLayout>
    );
};

export default Index;

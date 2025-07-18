import { Head, router, useForm } from "@inertiajs/react";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";
import { BiCart, BiSearch } from "react-icons/bi";
import Swal from "sweetalert2";

import { useCartStore } from "@/Store/CartStore";
import Products from "./Menu/Products";
import LandingFooter from "./Menu/LandingFooter";
import Carts from "./Menu/Carts";
import axios from "axios";

const Menu = ({ categories }) => {
    const { cartItems, toggleCustomerDetails } = useCartStore();

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);

    const { data, setData } = useForm({
        website: "",
        nama_pelanggan: "",
        nomor_meja: "",
        metode_pembayaran: "transfer",
        jenis_pesanan: "dinein",
        items: [],
    });

    useEffect(() => {
        setData("items", cartItems);
    }, [cartItems]);

    const [isLoading, setIsLoading] = useState(false);

    const handleCheckout = async () => {
        if (
            !data.nama_pelanggan ||
            !data.nomor_meja ||
            !data.metode_pembayaran ||
            !data.jenis_pesanan ||
            data.items.length === 0
        ) {
            Swal.fire({
                toast: true,
                position: "top-right",
                icon: "warning",
                title: "Oops...",
                text: "Pastikan semua data terisi dan keranjang tidak kosong!",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
            });
            return;
        }

        setIsLoading(true);

        try {
            const response = await axios.post(route("api.checkout"), {
                nama_pelanggan: data.nama_pelanggan,
                nomor_meja: data.nomor_meja,
                metode_pembayaran: data.metode_pembayaran,
                jenis_pesanan: data.jenis_pesanan,
                website: data.website,
                items: data.items,
            });

            const { transaction_id, snapToken } = response.data;

            window.snap.pay(snapToken, {
                onSuccess: async function () {
                    Swal.fire({
                        toast: true,
                        position: "top-right",
                        icon: "success",
                        title: "Pembayaran berhasil!",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                    });
                    setData("website", "");
                    setData("nama_pelanggan", "");
                    setData("nomor_meja", "");
                    setData("metode_pembayaran", "transfer");
                    setData("jenis_pesanan", "dinein");
                    setData("items", []);
                    setIsLoading(false);

                    router.get(route("order.history", { id: transaction_id }));

                },
                onPending: async function () {
                    Swal.fire({
                        toast: true,
                        position: "top-right",
                        icon: "error",
                        title: "Pembayaran gagal, order dibatalkan!",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                    });
                    await axios.post(`/orders/${transaction_id}/cancel`);
                    setIsLoading(false);
                },
                onError: async function () {
                    await axios.post(`/orders/${transaction_id}/cancel`);
                    Swal.fire({
                        toast: true,
                        position: "top-right",
                        icon: "error",
                        title: "Terjadi kesalahan, order dibatalkan!",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                    });
                    setIsLoading(false);
                },
                onClose: async function () {
                    await axios.post(`/orders/${transaction_id}/cancel`);
                    setIsLoading(false);
                },
            });
        } catch (error) {
            setIsLoading(false);

            if (error.response && error.response.status === 400) {
                Swal.fire({
                    toast: true,
                    position: "top-right",
                    icon: "error",
                    title: "Sorry!",
                    text: error.response.data.message,
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                });
            } else {
                Swal.fire({
                    toast: true,
                    position: "top-right",
                    icon: "error",
                    title: "Terjadi kesalahan saat memproses order!",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                });
            }
        }
    };

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     post(route("menues.store"), {
    //         onSuccess: () => {
    //             setData("website", "");
    //             setData("nama_pelanggan", "");
    //             setData("nomor_meja", "");
    //             setData("metode_pembayaran", "");
    //             setData("jenis_pesanan", "dinein");
    //             setData("items", []);
    //         },
    //     });
    // };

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
                
                className="w-full h-auto px-2 pb-20 overflow-x-hidden pt-48 md:pt-48 md:px-10 lg:px-20"
            >
                {/* jika sidebar menutup maka g */}

                <Products
                    filteredProducts={filteredProducts}
                    formatRupiah={formatRupiah}
                />

                <LandingFooter formatRupiah={formatRupiah} />

                <Carts
                    data={data}
                    isLoading={isLoading}
                    setData={setData}
                    formatRupiah={formatRupiah}
                    handleCheckout={handleCheckout}
                />
            </form>
        </>
    );
};

export default Menu;

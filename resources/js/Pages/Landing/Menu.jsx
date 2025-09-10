import { Head, router, useForm } from "@inertiajs/react";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";

import { useCartStore } from "@/Store/CartStore";
import Products from "./Menu/Products";
import LandingFooter from "./Menu/LandingFooter";
import Carts from "./Menu/Carts";
import axios from "axios";
import ProductOptionModal from "./Menu/ProductOptionModal";
import LandingGuest from "@/Layouts/LandingGuest";

const Menu = ({ categories, config }) => {
    const { cartItems } = useCartStore();

    const [activeCategory, setActiveCategory] = useState(null);
    const categoryRefs = useRef({});

    // simpan ref tiap kategori
    useEffect(() => {
        categoryRefs.current = categories.reduce((acc, ctg) => {
            acc[ctg.category_name] =
                acc[ctg.category_name] || React.createRef();
            return acc;
        }, {});
    }, [categories]);

    // observer untuk update activeCategory
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveCategory(entry.target.id);
                    }
                });
            },
            { rootMargin: "-30% 0px -60% 0px", threshold: 0.1 }
        );

        Object.values(categoryRefs.current).forEach((ref) => {
            if (ref.current) observer.observe(ref.current);
        });

        return () => observer.disconnect();
    }, [categories]);

    const handleClick = (id) => {
        setActiveCategory(id);
        categoryRefs.current[id]?.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const { data, setData } = useForm({
        website: "",
        nama_pelanggan: "",
        nomor_meja: "",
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
            !data.jenis_pesanan ||
            data.items.length === 0
        ) {
            toast.error(
                "Pastikan semua data terisi dan keranjang tidak kosong",
                {
                    style: {
                        background: "#fff",
                        color: "#1e293b",
                        borderRadius: "8px",
                        padding: "12px 16px",
                        fontSize: "14px",
                        fontWeight: "500",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    },
                    iconTheme: {
                        primary: "#dc2626",
                        secondary: "#fff",
                    },
                }
            );
            return;
        }

        setIsLoading(true);

        try {
            const response = await axios.post(route("api.checkout"), {
                nama_pelanggan: data.nama_pelanggan,
                nomor_meja: data.nomor_meja,
                jenis_pesanan: data.jenis_pesanan,
                website: data.website,
                items: data.items,
            });

            const { transaction_id, snapToken } = response.data;

            window.snap.pay(snapToken, {
                onSuccess: async function () {
                    toast.success("Pembayaran Berhasil!!", {
                        style: {
                            background: "#fff",
                            color: "#1e293b",
                            borderRadius: "8px",
                            padding: "12px 16px",
                            fontSize: "14px",
                            fontWeight: "500",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        },
                        iconTheme: {
                            primary: "#2563eb",
                            secondary: "#fff",
                        },
                    });
                    setData("website", "");
                    setData("nama_pelanggan", "");
                    setData("nomor_meja", "");
                    setData("jenis_pesanan", "dinein");
                    setData("items", []);
                    setIsLoading(false);

                    router.get(route("midtrans.finish"));
                },
                onPending: async function () {
                    toast.error("Pembayaran gagal, order dibatalkan!", {
                        style: {
                            background: "#fff",
                            color: "#1e293b",
                            borderRadius: "8px",
                            padding: "12px 16px",
                            fontSize: "14px",
                            fontWeight: "500",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        },
                        iconTheme: {
                            primary: "#dc2626",
                            secondary: "#fff",
                        },
                    });

                    await axios.post(`/orders/${transaction_id}/cancel`);
                    setIsLoading(false);
                },
                onError: async function () {
                    await axios.post(`/orders/${transaction_id}/cancel`);
                    toast.error("Pembayaran gagal, order dibatalkan!", {
                        style: {
                            background: "#fff",
                            color: "#1e293b",
                            borderRadius: "8px",
                            padding: "12px 16px",
                            fontSize: "14px",
                            fontWeight: "500",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        },
                        iconTheme: {
                            primary: "#dc2626",
                            secondary: "#fff",
                        },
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
                toast.error(error.response.data.message, {
                    style: {
                        background: "#fff",
                        color: "#1e293b",
                        borderRadius: "8px",
                        padding: "12px 16px",
                        fontSize: "14px",
                        fontWeight: "500",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    },
                    iconTheme: {
                        primary: "#dc2626",
                        secondary: "#fff",
                    },
                });
            } else {
                toast.error("Terjadi kesalahan saat memproses order!", {
                    style: {
                        background: "#fff",
                        color: "#1e293b",
                        borderRadius: "8px",
                        padding: "12px 16px",
                        fontSize: "14px",
                        fontWeight: "500",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    },
                    iconTheme: {
                        primary: "#dc2626",
                        secondary: "#fff",
                    },
                });
            }
        }
    };

    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(number);
    };

    return (
        <LandingGuest>
            <Head title="Menu" />
            <form className="px-4 lg:px-36 md:px-10 md:flex md:gap-20 items-start md:pb-20 md:pt-5">
                <div className="flex md:flex-col md:shrink-0 w-full md:w-auto text-nowrap items-center md:items-start gap-4 md:gap-2 flex-nowrap overflow-x-auto md:overflow-x-hidden mb-5 md:mb-0 sticky top-16 md:top-32 py-5 md:py-0 bg-white z-40">
                    {categories
                        .filter((ctg) => ctg.products.length > 0) // hanya kategori yang punya produk
                        .map((ctg, i) => (
                            <button
                                type="button"
                                key={i}
                                onClick={() => handleClick(ctg.category_name)}
                                className={clsx(
                                    "md:text-xl text-sm transition md:text-right font-bold md:w-full",
                                    activeCategory === ctg.category_name
                                        ? "text-redbrown"
                                        : "text-black"
                                )}
                            >
                                {ctg.category_name}
                            </button>
                        ))}
                </div>

                <Products
                    categories={categories}
                    formatRupiah={formatRupiah}
                    categoryRefs={categoryRefs}
                />

                <ProductOptionModal formatRupiah={formatRupiah} />

                <LandingFooter formatRupiah={formatRupiah} config={config} />

                <Carts
                    data={data}
                    config={config}
                    isLoading={isLoading}
                    setData={setData}
                    formatRupiah={formatRupiah}
                    handleCheckout={handleCheckout}
                />
            </form>
        </LandingGuest>
    );
};

export default Menu;

import LandingGuest from "@/Layouts/LandingGuest";
import { Head } from "@inertiajs/react";
import Footer from "./Components/Footer";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";

const Product = ({ categories }) => {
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

    const formatRupiah = (value) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(value);
    };

    return (
        <LandingGuest>
            <Head title={"Products"} />
            <div className="px-4 lg:px-36 md:px-10 md:flex md:gap-20 items-start md:py-20">
                {/* Navbar kategori */}
                <div className="flex md:flex-col md:shrink-0 w-full md:w-auto text-nowrap items-center md:items-start gap-4 md:gap-2 flex-nowrap overflow-x-auto md:overflow-x-hidden mb-5 md:mb-0 sticky top-16 md:top-32 py-5 md:py-0 bg-white z-40">
                    {categories
                        .filter((ctg) => ctg.products.length > 0) // hanya kategori yang punya produk
                        .map((ctg, i) => (
                            <button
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

                <div className="w-full">
                    <div className="w-full relative h-[280px] md:h-[200px] rounded-xl overflow-hidden flex items-center justify-center mb-10">
                        <div className="absolute inset-0 bg-redbrown/50 p-7 md:px-20">
                            <h1 className="text-3xl font-bold text-white">
                                Our Products
                            </h1>
                            <p className="text-base font-regular text-white">
                                Discover a selection of coffee, food, and
                                beverages crafted with passion. From classic
                                favorites to unique creations, each product is
                                made to give you the perfect balance of taste,
                                comfort, and experience.{" "}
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

                                    <div className="grid md:grid-cols-2 w-full gap-6">
                                        {category.products.map((product) => (
                                            <div
                                                key={product.id}
                                                className="lg:flex md:inline flex items-start gap-4"
                                            >
                                                <img
                                                    src={`/storage/${product.image}`}
                                                    alt={product.name}
                                                    className="md:w-[200px] md:h-[200px] w-[100px] h-[100px] shrink-0 object-cover rounded-md mb-4"
                                                />
                                                <div>
                                                    <h3 className="text-xl font-bold">
                                                        {product.name}
                                                    </h3>
                                                    <p className="text-redbrown text-xl font-bold">
                                                        {formatRupiah(
                                                            product.price
                                                        )}
                                                    </p>
                                                    <p className="text-sm text-gray-600 mt-3">
                                                        {product.description}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </LandingGuest>
    );
};

export default Product;

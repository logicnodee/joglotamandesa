import LandingGuest from "@/Layouts/LandingGuest";
import { Head, Link } from "@inertiajs/react";
import Footer from "./Components/Footer";

const Index = () => {
    return (
        <LandingGuest>
            <Head title={"Beranda"} />

            <div className="bg-white md:py-10">
                <section
                    id="home"
                    className="grid md:grid-cols-2 gap-10 px-4 md:px-20 max-h-[90vh] py-20 md:py-0 overflow-hidden relative"
                >
                    <div className="absolute inset-0 z-[21] bg-white/50 md:hidden">

                    </div>
                    <div className="z-30">
                        <h1 className="text-5xl font-bold text-redbrown">
                            Coffee and pastries: the perfect pair to start a day
                        </h1>

                        <div className="gap-2 mt-20 md:mt-28 flex md:flex-nowrap flex-wrap items-center">
                            <a
                                href="#product"
                                className="text-sm font-bold inline-block text-white px-5 py-2.5 rounded-xl bg-redbrown border border-transparent hover:opacity-50 transition"
                            >
                                See Our Products
                            </a>
                            <div className="flex items-center gap-3">
                                <a
                                    href="https://wa.me/6282337334815"
                                    className="text-sm font-bold inline-block text-redbrown px-5 py-2.5 rounded-xl border border-redbrown hover:bg-redbrown hover:text-white transition"
                                >
                                    Reservation
                                </a>
                                <a
                                    href="https://www.instagram.com/cinnamon.bdj"
                                    target="_blank"
                                >
                                    <img src="/assets/ig.png" alt="" />
                                </a>
                                <a href="https://maps.app.goo.gl/AgzXvXPNxHvhjqhC8" target="_blank">
                                    <img src="/assets/maps.png" alt="" />
                                </a>
                            </div>
                        </div>
                        <div className="mt-5">
                            <div className="text-sm text-redbrown font-bold">
                                Open Daily
                                <span className="font-regular block">
                                    <span className="font-bold">Weekday</span> |
                                    09:00 AM - 22.30 PM{" "}
                                    <span className="block"></span>
                                    <span className="font-bold">Weekend</span> |
                                    08:00 AM - 23.00 PM
                                </span>
                            </div>
                            <span className="block text-sm text-redbrown font-medium">
                                Jl. Pangeran Suriansyah No. 11, Banjarbaru
                            </span>
                        </div>
                    </div>
                    <div className="md:static absolute inset-0 z-20">
                        <img
                            src="/assets/landing/1.webp"
                            alt="Cinnamon Coffee & Eatery"
                            className="h-full object-cover"
                        />
                    </div>
                </section>

                <div className="grid md:grid-cols-3 gap-10 px-4 md:px-20 mt-10">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-bold text-redbrown">
                            Breathe in the stillness, sip something nice, ...
                        </h1>
                    </div>
                    <div className="">
                        <img
                            src="/assets/landing/7.webp"
                            alt="Cinnamon Coffee & Eatery"
                        />
                    </div>
                    <div className="self-end">
                        <h1 className="text-3xl md:text-5xl font-bold text-redbrown">
                            ...and let this outdoor serenity be your favorite
                            escape.
                        </h1>
                    </div>
                </div>

                <section
                    id="about"
                    className="bg-neutral-50 w-full mt-10 px-4 md:px-20 py-20"
                >
                    <h1 className="text-3xl md:max-w-[70%] font-bold text-redbrown mb-10">
                        Cinnamon Café is more than just a place to enjoy good
                        coffee and food — it’s a space designed for comfort,
                        connection, and unforgettable moments
                    </h1>
                    <p className="text-xl leading-relaxed  text-black mb-5">
                        Founded on August 8, 2022, Cinnamon Café was created as
                        a cozy space with a minimalist concept, unique wall
                        ornaments, and a variety of photo spots perfect for
                        capturing memorable moments. Designed as more than just
                        a café, it’s a place to relax, unwind, and gather with
                        friends or family.
                    </p>
                    <p className="text-xl leading-relaxed  text-black mb-5">
                        Beyond its inviting atmosphere, Cinnamon Café is
                        well-loved for its signature menu, offering flavors that
                        appeal to both the young and the young at heart. Our
                        dishes and beverages have become favorites across
                        generations, making every visit a delightful experience.
                    </p>
                    <p className="text-xl leading-relaxed  text-black">
                        It’s no surprise that Cinnamon Café has become a popular
                        destination, especially among young people. With
                        delicious food, a comfortable setting, and affordable
                        prices, we aim to create a place where everyone feels
                        welcome.
                    </p>
                </section>

                <section id="gallery" className="md:px-20 py-20 px-4">
                    <div className="text-center mb-20">
                        <p className="text-3xl font-bold text-redbrown md:max-w-[60%] mx-auto">
                            Take a glimpse into the cozy vibes of Cinnamon Café
                            — where every corner tells a story worth capturing.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 ">
                        <div className="grid gap-4">
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/1.webp"
                                    alt=""
                                />
                            </div>
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/2.webp"
                                    alt=""
                                />
                            </div>
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/3.webp"
                                    alt=""
                                />
                            </div>
                        </div>
                        <div className="grid gap-4">
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/4.webp"
                                    alt=""
                                />
                            </div>
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/5.webp"
                                    alt=""
                                />
                            </div>
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/6.webp"
                                    alt=""
                                />
                            </div>
                        </div>
                        <div className="grid gap-4">
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/7.webp"
                                    alt=""
                                />
                            </div>
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/8.webp"
                                    alt=""
                                />
                            </div>
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/9.webp"
                                    alt=""
                                />
                            </div>
                        </div>
                        <div className="grid gap-4">
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/10.webp"
                                    alt=""
                                />
                            </div>
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/11.webp"
                                    alt=""
                                />
                            </div>
                            <div>
                                <img
                                    className="h-auto max-w-full rounded-lg"
                                    src="/assets/landing/12.webp"
                                    alt=""
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section id="product" className="md:px-20 md:py-10 px-4 md:pt-5">
                    <div className="relative w-full overflow-hidden">
                        {/* Background Text */}
                        <h2 className="text-9xl font-regular capitalize -translate-x-20 text-redbrown/10 whitespace-nowrap pointer-events-none select-none">
                            our product our product our product
                        </h2>

                        {/* Foreground Title */}
                        <div className="relative z-10 -top-10">
                            <h3 className="text-5xl md:text-7xl font-bold text-redbrown">
                                Our Product
                            </h3>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-10">
                        <div className="flex flex-col justify-between">
                            <h1 className="text-xl md:text-3xl font-bold text-redbrown">
                                Chicken Steak{" "}
                                <span className="block text-base font-regular">
                                    (Mushroom, Barbeque, Blackpepper)
                                </span>
                            </h1>
                            <p className="text-sm md:text-xl font-bold text-redbrown italic">
                                From the fiery flames to the final plating every
                                step is a masterpiece. Our Chicken Steak is
                                crafted with precision, using open-flame cooking
                                to lock in smoky aromas, create a golden crust,
                                and deliver a rich, unforgettable taste.
                            </p>
                        </div>
                        <div>
                            <img src="/assets/landing/3.webp" alt="" />
                        </div>
                        <div className="self-end">
                            <p className="text-xl font-bold text-redbrown">
                                Potongan ayam lembut yang dipanggang sempurna,
                                disajikan dengan saus spesial yang kaya rasa,
                                ditemani kentang goreng renyah dan sayuran segar
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-center mt-10 md:mb-0 mb-10">
                        <Link
                            href={route("product")}
                            className="text-sm font-medium text-white bg-redbrown rounded-xl px-5 py-2.5"
                        >
                            See all &gt;&gt;
                        </Link>
                    </div>
                </section>
            </div>

            <Footer />
        </LandingGuest>
    );
};

export default Index;

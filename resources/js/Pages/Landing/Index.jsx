import LandingGuest from "@/Layouts/LandingGuest";
import { Head, Link } from "@inertiajs/react";
import Footer from "./Components/Footer";

const Index = ({ featuredProduct }) => {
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
                            Hidangan lezat dan suasana nyaman: perpaduan sempurna untuk memulai hari.
                        </h1>

                        <div className="gap-2 mt-20 md:mt-28 flex md:flex-nowrap flex-wrap items-center">
                            <a
                                href="#product"
                                className="text-sm font-bold inline-block text-white px-5 py-2.5 rounded-xl bg-redbrown border border-transparent hover:opacity-50 transition"
                            >
                                Lihat Menu Kami
                            </a>
                            <div className="flex items-center gap-3">
                                <a
                                    href={`https://wa.me/62${(import.meta.env.VITE_APP_WA || "81233884553").replace(/^0+/, '')}`}
                                    className="text-sm font-bold inline-block text-redbrown px-5 py-2.5 rounded-xl border border-redbrown hover:bg-redbrown hover:text-white transition"
                                >
                                    Reservasi
                                </a>
                                <a
                                    href={import.meta.env.VITE_APP_INSTAGRAM || "https://www.instagram.com/restojoglo"}
                                    target="_blank"
                                >
                                    <img src="/assets/ig.png" alt="" />
                                </a>
                                <a href={import.meta.env.VITE_APP_GMAPS || "https://maps.app.goo.gl/WoN7QdnW8wCPTTb7A"} target="_blank">
                                    <img src="/assets/maps.png" alt="" />
                                </a>
                            </div>
                        </div>
                        <div className="mt-5">
                            <div className="text-sm text-redbrown font-bold">
                                Buka Setiap Hari
                                <span className="font-regular block">
                                    <span className="font-bold">Hari Biasa</span> |
                                    09:00 AM - 22.30 PM{" "}
                                    <span className="block"></span>
                                    <span className="font-bold">Akhir Pekan</span> |
                                    08:00 AM - 23.00 PM
                                </span>
                            </div>
                            <span className="block text-sm text-redbrown font-medium">
                                {import.meta.env.VITE_APP_ADDRESS || "Bakalankrajan, Kec. Sukun, Kota Malang, Jawa Timur 65148"}
                            </span>
                        </div>
                    </div>
                    <div className="md:static absolute inset-0 z-20">
                        <img
                            src="/assets/landing/1.webp"
                            alt="Joglo Taman Desa"
                            className="h-full object-cover"
                        />
                    </div>
                </section>

                <div className="grid md:grid-cols-3 gap-10 px-4 md:px-20 mt-10">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-bold text-redbrown">
                            Nikmati ketenangan, rasakan setiap suapan dengan santai, ...
                        </h1>
                    </div>
                    <div className="">
                        <img
                            src="/assets/landing/7.webp"
                            alt="Joglo Taman Desa"
                        />
                    </div>
                    <div className="self-end">
                        <h1 className="text-3xl md:text-5xl font-bold text-redbrown">
                            ...dan jadikan suasana alam yang asri ini sebagai tempat pelarian favorit Anda.
                        </h1>
                    </div>
                </div>

                <section
                    id="about"
                    className="bg-neutral-50 w-full mt-10 px-4 md:px-20 py-20"
                >
                    <h1 className="text-3xl md:max-w-[70%] font-bold text-redbrown mb-10">
                        Joglo Taman Desa lebih dari sekadar tempat menikmati hidangan lezat — ini adalah ruang kenangan yang dirancang untuk kenyamanan, kebersamaan, dan bertukar momen bahagia.
                    </h1>
                    <p className="text-xl leading-relaxed  text-black mb-5">
                        Berdiri pada 29 Maret 2022, Joglo Taman Desa lahir sebagai restoran berkonsep ruang terbuka asri bergaya tradisional Nusantara yang menenangkan. Dikelilingi ornamen kayu klasik dan ragam sudut estetis untuk berfoto, tempat ini dirancang melampaui kedai makan biasa—ia adalah rumah singgah ideal untuk bersantai dan bercengkrama bersama keluarga atau kolega tercinta.
                    </p>
                    <p className="text-xl leading-relaxed  text-black mb-5">
                        Selain pesona alaminya, Joglo Taman Desa sangat diminati karena deretan mahakarya kulinernya yang otentik. Hidangan khas kami dengan bangga menghidupkan kembali cita rasa legendaris yang sempurna memanjakan selera segala usia. Setiap porsi yang tersaji di meja perlahan menjadi saksi perbincangan hangat lintas generasi, memoles setiap kunjungan agar terasa amat berkesan.
                    </p>
                    <p className="text-xl leading-relaxed  text-black">
                        Tak pelak, kemolekan alam berpadu cita rasa ini sukses menghantarkan Joglo Taman Desa sebagai tujuan rekreasi santapan masyarakat. Bersama kepuasan hidangan yang terjaga, ruang sejuk, dan harga yang bersahabat, kami terus hadir dan bersiap menyambut kehadiran istimewa Anda dengan sukacita.
                    </p>
                </section>

                <section id="gallery" className="md:px-20 py-20 px-4">
                    <div className="text-center mb-20">
                        <p className="text-3xl font-bold text-redbrown md:max-w-[60%] mx-auto">
                            Intip suasana sejuk Joglo Taman Desa — di mana rasanya setiap sudut bangunan menyajikan cerita manis yang pantas diabadikan.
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
                            menu kami menu kami menu kami
                        </h2>

                        {/* Foreground Title */}
                        <div className="relative z-10 -top-10">
                            <h3 className="text-5xl md:text-7xl font-bold text-redbrown">
                                Menu Unggulan
                            </h3>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-10">
                        <div className="flex flex-col justify-between">
                            <h1 className="text-xl md:text-3xl font-bold text-redbrown">
                                {featuredProduct ? featuredProduct.name : "Chicken Steak"}{" "}
                            </h1>
                            <p className="text-sm md:text-xl font-bold text-redbrown italic mt-4">
                                "Sajian istimewa dari dapur kami yang dibuat dengan penuh ketelitian. Setiap hidangan menghadirkan pengalaman rasa manis, gurih, dan penuh cita rasa untuk menyempurnakan hari Anda."
                            </p>
                        </div>
                        <div className="flex items-center justify-center">
                            {featuredProduct && featuredProduct.image ? (
                                <img src={`/storage/${featuredProduct.image}`} alt={featuredProduct.name} className="w-full h-[300px] object-cover rounded-2xl shadow-xl" />
                            ) : (
                                <img src="/assets/landing/3.webp" alt="Menu" className="w-full h-[300px] object-cover rounded-2xl shadow-xl" />
                            )}
                        </div>
                        <div className="self-end">
                            <p className="text-xl font-bold text-redbrown">
                                {featuredProduct && featuredProduct.description ? featuredProduct.description : "Potongan lembut yang dipanggang sempurna, disajikan dengan bumbu spesial yang kaya rasa."}
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-center mt-10 md:mb-0 mb-10">
                        <Link
                            href={route("product")}
                            className="text-sm font-medium text-white bg-redbrown rounded-xl px-5 py-2.5"
                        >
                            Lihat semua &gt;&gt;
                        </Link>
                    </div>
                </section>
            </div>

            <Footer />
        </LandingGuest>
    );
};

export default Index;

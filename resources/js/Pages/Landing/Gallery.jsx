import LandingGuest from "@/Layouts/LandingGuest";
import { Head } from "@inertiajs/react";
import Footer from "./Components/Footer";

const Gallery = () => {
    return (
        <LandingGuest>
            <Head title={"Gallery"} />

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

            <Footer />
        </LandingGuest>
    );
};

export default Gallery;

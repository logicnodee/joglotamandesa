import { Link } from "@inertiajs/react";
import React from "react";

import { BiArrowToTop } from "react-icons/bi";
import { BsPinMap, BsPinMapFill } from "react-icons/bs";
import {
    PiInstagramLogo,
    PiTiktokLogo,
    PiWhatsappLogoFill,
} from "react-icons/pi";
const Footer = () => {
    return (
        <section id="footer" className="md:p-20 md:pt-10 px-4 py-20 bg-redbrown">
            <div className="md:flex items-start justify-between gap-20">
                <div className="flex items-center gap-2">
                    <img
                        src="/assets/cinamon-logo.png"
                        className="rounded-full md:w-[100px] md:h-[100px] w-[50px] h-[50px]"
                        
                        alt=""
                    />
                    <h1 className="text-2xl font-bold text-white">
                        Cinnamon{" "}
                        <span className="block text-sm font-regular">
                            Coffee & Eatery
                        </span>
                    </h1>
                </div>

                <div className="mt-20 md:mt-7 md:max-w-[300px]">
                    <p className="font-bold text-sm text-white mb-3">
                        Address & Contact
                    </p>
                    <p className="text-sm font-medium text-white flex items-start gap-2 mb-3 leading-relaxed">
                        <BsPinMapFill />
                        Jl. Pangeran Suriansyah No. 11, Banjarbaru, Kalimantan
                        Selatan
                    </p>
                    <a
                        href="https://wa.me/6282337334815"
                        className="text-sm font-medium text-white flex items-center gap-2"
                    >
                        <PiWhatsappLogoFill />
                        082337334815
                    </a>
                </div>
                <div className="md:mt-7 mt-20 md:max-w-[500px]">
                    <p className="font-bold text-sm text-white mb-3">
                        A Little Closer to Cinnamon Café
                    </p>
                    <p className="text-sm font-medium text-white">
                        Cozy space with a minimalist concept, unique wall
                        ornaments, and a variety of photo spots perfect for
                        capturing memorable moments. Designed as more than just
                        a café, it’s a place to relax, unwind, and gather with
                        friends or family.
                    </p>
                    <div className="flex justify-end">
                        <a
                            href="#home"
                            className="flex items-center gap-2 text-sm font-bold text-white mt-5 w-max"
                        >
                            <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-black">
                                <BiArrowToTop />
                            </span>{" "}
                            Back to top
                        </a>
                    </div>
                </div>
            </div>

            <div className="md:flex items-center justify-between mt-10">
                <div className="md:flex items-center gap-10 text-white text-sm">
                    <span>© 2025 Cinnamon. All rights reserved</span>
                    <ul className="md:list-disc md:flex items-center gap-10">
                        <li>
                            <Link
                                href={route("terms")}
                                className="inline-block"
                            >
                                Terms and Condition
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={route("privacy")}
                                className="inline-block"
                            >
                                Privacy Policy
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="mt-10 md:mt-0 flex items-center md:justify-start justify-center gap-2">
                    <a
                        href="https://www.instagram.com/cinnamon.bdj/?utm_source=ig_web_button_share_sheet"
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-white"
                    >
                        <PiInstagramLogo className="w-7 h-7 " />
                    </a>
                    <a
                        href="https://www.tiktok.com/@cinnamon.bdj"
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-white"
                    >
                        <PiTiktokLogo className="w-7 h-7 " />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Footer;

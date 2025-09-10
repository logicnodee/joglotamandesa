import LandingGuest from "@/Layouts/LandingGuest";
import { Head, Link } from "@inertiajs/react";
import Footer from "./Components/Footer";

const About = () => {
    return (
        <LandingGuest>
            <Head title={"About"} />

            <section
                    id="about"
                    className="bg-neutral-50 w-full px-4 md:px-20 py-20"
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

            <Footer />
        </LandingGuest>
    );
};

export default About;

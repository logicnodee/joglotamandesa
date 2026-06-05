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
                        Joglo Taman Desa lebih dari sekadar tempat menikmati hidangan lezat — ini adalah ruang kenangan yang dirancang untuk kenyamanan, kebersamaan, dan bertukar momen bahagia.
                    </h1>

                    
                    <p className="text-xl leading-relaxed  text-black mb-5">
                        Berdiri pada 29 Maret 2022, awalnya restoran ini dikenal luas dengan nama <strong>Ocean Garden Joglo Wagir</strong>, sebuah restoran berkonsep ruang terbuka asri bergaya tradisional Nusantara. Terhitung mulai tanggal <strong>1 April 2026</strong>, perjalanan kami memasuki babak baru dan resmi berganti nama menjadi <strong>Joglo Taman Desa</strong>. Dikelilingi ornamen kayu klasik dan ragam sudut estetis untuk berfoto, tempat ini dirancang melampaui kedai makan biasa—ia adalah rumah singgah ideal untuk bersantai dan bercengkrama bersama keluarga atau kolega tercinta.
                    </p>
                    <p className="text-xl leading-relaxed  text-black mb-5">
                        Selain pesona alaminya, Joglo Taman Desa sangat diminati karena deretan mahakarya kulinernya yang otentik. Hidangan khas kami dengan bangga menghidupkan kembali cita rasa legendaris yang sempurna memanjakan selera segala usia. Setiap porsi yang tersaji di meja perlahan menjadi saksi perbincangan hangat lintas generasi, memoles setiap kunjungan agar terasa amat berkesan.
                    </p>
                    <p className="text-xl leading-relaxed  text-black">
                        Tak pelak, kemolekan alam berpadu cita rasa ini sukses menghantarkan Joglo Taman Desa sebagai tujuan rekreasi santapan masyarakat. Bersama kepuasan hidangan yang terjaga, ruang sejuk, dan harga yang bersahabat, kami terus hadir dan bersiap menyambut kehadiran istimewa Anda dengan sukacita.
                    </p>
                </section>

            <Footer />
        </LandingGuest>
    );
};

export default About;

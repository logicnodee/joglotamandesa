import { Head } from "@inertiajs/react";

const PrivacyPolicy = () => {
    return (
        <>
            <Head title="Privacy Policy" />
            <section id="privacy" className="max-w-4xl mx-auto px-6 py-12 text-gray-700 leading-relaxed">
                <h1 className="text-xl font-bold mb-6 text-black">Kebijakan Privasi</h1>

                <p className="mb-4">
                    Di <span className="font-bold">Joglo Taman Desa</span>, kami sangat menghargai dan melindungi privasi Anda. 
                    Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, mengungkapkan, dan mengamankan informasi pribadi Anda 
                    ketika Anda menggunakan situs web dan layanan kami.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">1. Informasi yang Kami Kumpulkan</h2>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li><span className="font-bold">Informasi Pribadi:</span> seperti nama, nomor telepon, alamat email, dan detail pengiriman saat Anda melakukan pesanan.</li>
                    <li><span className="font-bold">Informasi Pembayaran:</span> termasuk detail transaksi yang diproses secara aman. Kami tidak menyimpan data sensitif seperti nomor kartu kredit atau debit Anda.</li>
                    <li><span className="font-bold">Informasi Teknis:</span> seperti alamat IP perangkat, tipe peramban (browser), dan informasi log untuk meningkatkan performa situs.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">2. Bagaimana Kami Menggunakan Informasi Anda</h2>
                <p className="mb-4">Kami dapat menggunakan informasi Anda untuk tujuan berikut:</p>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>Memproses dan mengirimkan pesanan Anda.</li>
                    <li>Memfasilitasi pembayaran transaksi yang aman pada sistem.</li>
                    <li>Berkomunikasi dengan Anda mengenai detail pesanan, promosi, atau kendala layanan pelanggan.</li>
                    <li>Menganalisis penggunaan halaman situs dan meningkatkan mutu layanan.</li>
                    <li>Mematuhi persyaratan dan regulasi hukum yang berlaku.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">3. Pembagian Informasi Pribadi</h2>
                <p className="mb-4">
                    Kami tidak akan menjual, menukar, atau menyewakan informasi Anda kepada pihak ketiga mana pun. Namun, kami dapat berbagi data dengan:
                </p>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li><span className="font-bold">Mitra Pembayaran:</span> untuk memproses dan mengotentikasi transaksi pembayaran secara aman.</li>
                    <li><span className="font-bold">Penyedia Layanan:</span> yang membantu kami dalam operasi web, jasa pengiriman, atau tim teknis yang terikat kontrak kerahasiaan ketat.</li>
                    <li><span className="font-bold">Otoritas Hukum:</span> hanya jika diwajibkan oleh hukum atau untuk melindungi hak legal/intelektual kami.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">4. Keamanan Data</h2>
                <p className="mb-4">
                    Kami menerapkan standar operasional, langkah-langkah teknis serta sistem terkripsi yang tepat demi melindungi informasi pribadi Anda. 
                    Meski demikian, harap dipahami bahwa transmisi data melalui Internet modern tak pernah 100% aman, oleh karenanya kami tidak dapat memberikan jaminan mutlak.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">5. Kebijakan "Cookies" dan Pelacakan</h2>
                <p className="mb-4">
                    Situs kami mungkin menggunakan _cookies_ dan teknologi serupa hanya untuk memperbarui pengalaman berselancar Anda. 
                    Anda dapat mengatur peramban (browser) untuk menolak fungsi _cookies_, walau hal ini dapat membatasi beberapa ketersediaan fitur modern pada situs kami.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">6. Hak-Hak Anda</h2>
                <p className="mb-4">Setiap pengunjung dan tamu di mata kami berhak untuk:</p>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>Mengakses dan meminta salinan riwayat data pesanan pada akunnya.</li>
                    <li>Meminta perbaikan atau penghapusan sebagian info kontak yang keliru (tunduk pada pertimbangan operasional).</li>
                    <li>Menolak untuk menerima email promosi dari kami kapan saja.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">7. Tautan Kunjungan Pihak Ketiga</h2>
                <p className="mb-4">
                    Laman web ini dapat memuat tautan menuju situs lain (seperti navigasi media sosial). Kami tidak bertanggung jawab 
                    atas kebijakan, privasi, maupun keamanan teknis yang terdapat pada situs eksternal yang di luar wewenang kami tersebut.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">8. Perubahan atas Kebijakan Privasi</h2>
                <p className="mb-4">
                    Jika diperlukan, kami senantiasa merevisi dan memperbarui poin pada Kebijakan Privasi ini. Pembaruan akan selalu dimunculkan di halaman ini beserta rujukan perbaruan tanggal efektif terbaru.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">9. Hubungi Kami</h2>
                <p className="mb-4">
                    Bila Anda memiliki masukan terkait Kebijakan Privasi maupun perihal data pribadi Anda bersama kami, Anda bisa menghubungi tim kami di:  
                    <br /> 📍 {import.meta.env.VITE_APP_NAME || "Joglo Taman Desa"}, {import.meta.env.VITE_APP_ADDRESS || "Bakalankrajan, Kec. Sukun, Kota Malang, Jawa Timur 65148"}  
                    <br /> 📧 Email: restojoglo@gmail.com 
                    <br /> 📞 Telepon/WhatsApp: {import.meta.env.VITE_APP_WA || "081233884553"}
                </p>

                <p className="mt-8 text-sm text-gray-500">
                    Terakhir diperbarui: {new Date().toLocaleDateString('id-ID')}
                </p>
            </section>
        </>
    );
};

export default PrivacyPolicy;

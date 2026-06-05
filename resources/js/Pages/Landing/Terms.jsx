import { Head, Link } from "@inertiajs/react";

const Terms = () => {
    return (
        <>
            <Head title="Terms and Conditions" />
            <section id="terms" className="max-w-4xl mx-auto px-6 py-12 text-gray-700 leading-relaxed">
                <h1 className="text-xl font-bold mb-6 text-black">Syarat dan Ketentuan</h1>

                <p className="mb-4">
                    Selamat datang di <span className="font-bold">Joglo Taman Desa</span>. Syarat dan Ketentuan ini mengatur penggunaan situs web kami, 
                    termasuk penjelajahan, pemesanan produk, dan pembayaran melalui gerbang pembayaran terintegrasi kami. 
                    Dengan mengakses atau menggunakan situs web kami, Anda setuju untuk mematuhi Syarat dan Ketentuan ini.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">1. Umum</h2>
                <p className="mb-4">
                    Joglo Taman Desa beroperasi sebagai restoran dan platform pemesanan daring. Ketentuan ini berlaku bagi semua pengguna, termasuk pelanggan, pengunjung, dan pihak lain yang mengakses situs ini.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">2. Penggunaan Situs Web</h2>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>Anda harus berusia minimal 18 tahun atau memiliki izin orang tua untuk melakukan pemesanan.</li>
                    <li>Anda setuju untuk memberikan informasi yang akurat dan lengkap saat melakukan pembelian.</li>
                    <li>Penggunaan tidak sah atas situs web ini dapat menimbulkan tuntutan ganti rugi dan/atau merupakan tindak pidana.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">3. Produk dan Layanan</h2>
                <p className="mb-4">
                    Kami berupaya memastikan semua deskripsi, harga, dan rincian produk yang ditampilkan di situs web kami akurat. 
                    Namun, kami berhak memperbaiki kesalahan, ketidakakuratan, atau kelalaian sewaktu-waktu tanpa pemberitahuan sebelumnya.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">4. Pemesanan dan Pembayaran</h2>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>Semua pesanan yang dilakukan melalui situs web kami bergantung pada ketersediaan produk dan konfirmasi pembayaran.</li>
                    <li>Pembayaran diproses secara aman. Dengan melakukan pembelian, Anda setuju untuk terikat oleh ketentuan pihak layanan pembayaran.</li>
                    <li>Harga ditampilkan dalam Rupiah Indonesia (IDR) dan dapat dikenakan pajak serta biaya layanan di mana berlaku.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">5. Pembatalan dan Pengembalian Dana</h2>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>Pesanan tidak dapat dibatalkan setelah disiapkan atau masuk proses pengiriman.</li>
                    <li>Pengembalian dana hanya tersedia untuk kasus pembayaran ganda, transaksi gagal, atau produk tidak tersedia, dan tunduk pada persetujuan kami.</li>
                    <li>Pengembalian dana akan diproses dalam jangka waktu yang wajar.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">6. Batasan Tanggung Jawab</h2>
                <p className="mb-4">
                    Joglo Taman Desa tidak bertanggung jawab atas kerugian tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan situs web ini, 
                    termasuk namun tidak terbatas pada kegagalan pembayaran, keterlambatan sistem, atau kesalahan teknis di luar kendali kami.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">7. Kekayaan Intelektual</h2>
                <p className="mb-4">
                    Semua konten di situs web ini, termasuk teks, grafik, logo, dan gambar, adalah milik Joglo Taman Desa dan tidak boleh direproduksi, didistribusikan, atau dieksploitasi tanpa izin tertulis dari kami.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">8. Privasi</h2>
                <p className="mb-4">
                    Informasi pribadi Anda akan ditangani sesuai dengan <Link href={route('privacy')} className="text-blue-700 font-bold underline">Kebijakan Privasi</Link> kami.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">9. Perubahan Ketentuan</h2>
                <p className="mb-4">
                    Kami dapat memperbarui Syarat dan Ketentuan ini dari waktu ke waktu. Setiap perubahan akan diumumkan di halaman ini dengan menyertakan tanggal pembaruan berlakunya regulasi.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">10. Hubungi Kami</h2>
                <p className="mb-4">
                    Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami di:  
                    <br /> 📍 {import.meta.env.VITE_APP_NAME || "Joglo Taman Desa"}, {import.meta.env.VITE_APP_ADDRESS || "Bakalankrajan, Kec. Sukun, Kota Malang, Jawa Timur 65148"}  
                    <br /> 📧 Email: restojoglo@gmail.com  
                    <br /> 📞 Telepon/WhatsApp: {import.meta.env.VITE_APP_WA || "081233884553"}
                </p>

                <p className="mt-8 text-sm text-gray-700 italic">
                    Terakhir diperbarui: {new Date().toLocaleDateString('id-ID')}
                </p>
            </section>
        </>
    );
};

export default Terms;

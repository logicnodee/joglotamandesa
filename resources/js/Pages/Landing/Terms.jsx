import { Head, Link } from "@inertiajs/react";

const Terms = () => {
    return (
        <>
            <Head title="Terms and Conditions" />
            <section id="terms" className="max-w-4xl mx-auto px-6 py-12 text-gray-700 leading-relaxed">
                <h1 className="text-xl font-bold mb-6 text-black">Terms and Conditions</h1>

                <p className="mb-4">
                    Welcome to <span className="font-bold">Cinnamon Café</span>. These Terms and Conditions govern your use of our website, 
                    including browsing, ordering products, and making payments through our integrated payment gateway, Midtrans. 
                    By accessing or using our website, you agree to comply with these Terms and Conditions.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">1. General</h2>
                <p className="mb-4">
                    Cinnamon Café operates as a coffee shop and online ordering platform. These Terms apply to all users, including customers, visitors, and others who access the site.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">2. Use of Website</h2>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>You must be at least 18 years old or have parental consent to place an order.</li>
                    <li>You agree to provide accurate and complete information when making a purchase.</li>
                    <li>Unauthorized use of this website may give rise to a claim for damages and/or be a criminal offense.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">3. Products and Services</h2>
                <p className="mb-4">
                    We strive to ensure that all descriptions, prices, and product details displayed on our website are accurate. 
                    However, we reserve the right to correct any errors, inaccuracies, or omissions at any time without prior notice.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">4. Orders and Payments</h2>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>All orders placed through our website are subject to availability and confirmation of payment.</li>
                    <li>Payments are processed securely via Midtrans. By making a purchase, you agree to be bound by Midtrans’ terms and policies.</li>
                    <li>Prices are displayed in Indonesian Rupiah (IDR) and may be subject to taxes and service charges where applicable.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">5. Cancellations and Refunds</h2>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>Orders cannot be canceled once they have been prepared or processed for delivery.</li>
                    <li>Refunds are only available in cases of double payment, failed transactions, or unavailable products, subject to our approval.</li>
                    <li>Refunds will be processed within a reasonable period of time.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">6. Limitation of Liability</h2>
                <p className="mb-4">
                    Cinnamon Café shall not be held liable for any indirect, incidental, or consequential damages arising from the use of this website, 
                    including but not limited to payment failures, delivery delays, or technical errors beyond our control.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">7. Intellectual Property</h2>
                <p className="mb-4">
                    All content on this website, including text, graphics, logos, and images, is the property of Cinnamon Café and may not be reproduced, distributed, or exploited without our written permission.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">8. Privacy</h2>
                <p className="mb-4">
                    Your personal information will be handled in accordance with our <Link href={route('privacy')} className="text-blue-700 font-bold underline">Privacy Policy</Link>.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">9. Changes to Terms</h2>
                <p className="mb-4">
                    We may update these Terms and Conditions from time to time. Any changes will be posted on this page with an updated effective date.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">10. Contact Us</h2>
                <p className="mb-4">
                    If you have any questions about these Terms and Conditions, please contact us at:  
                    <br /> 📍 Cinnamon Café, Jl. Pangeran Suriansyah No. 11, Banjarbaru  
                    <br /> 📧 Email: cinnamonbdj@gmail.com  
                    <br /> 📞 Phone/WhatsApp: 082337334815
                </p>

                <p className="mt-8 text-sm text-gray-700 italic">
                    Last updated: {new Date().toLocaleDateString()}
                </p>
            </section>
        </>
    );
};

export default Terms;

import { Head } from "@inertiajs/react";

const PrivacyPolicy = () => {
    return (
        <>
            <Head title="Privacy Policy" />
            <section id="privacy" className="max-w-4xl mx-auto px-6 py-12 text-gray-700 leading-relaxed">
                <h1 className="text-xl font-bold mb-6 text-black">Privacy Policy</h1>

                <p className="mb-4">
                    At <span className="font-bold">Cinnamon Café</span>, we respect and value your privacy. 
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information 
                    when you use our website and services, including purchases made through our payment gateway, Midtrans.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">1. Information We Collect</h2>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li><span className="font-bold">Personal Information:</span> such as your name, phone number, email address, and delivery details when you place an order.</li>
                    <li><span className="font-bold">Payment Information:</span> including transaction details processed securely via Midtrans. We do not store sensitive payment data such as credit/debit card numbers.</li>
                    <li><span className="font-bold">Technical Information:</span> such as IP address, browser type, and device information to improve our website’s performance.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">2. How We Use Your Information</h2>
                <p className="mb-4">We may use your information for the following purposes:</p>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>To process and deliver your orders.</li>
                    <li>To facilitate secure payments through Midtrans.</li>
                    <li>To communicate with you regarding your orders, promotions, or customer support.</li>
                    <li>To analyze website usage and improve our services.</li>
                    <li>To comply with legal and regulatory requirements.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">3. Sharing of Information</h2>
                <p className="mb-4">
                    We do not sell, trade, or rent your personal information to third parties. However, we may share information with:
                </p>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li><span className="font-bold">Payment Gateway (Midtrans):</span> for processing your payment transactions securely.</li>
                    <li><span className="font-bold">Service Providers:</span> who assist us in website operations, delivery, and customer service, bound by confidentiality agreements.</li>
                    <li><span className="font-bold">Legal Authorities:</span> if required by law or to protect our legal rights.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">4. Data Security</h2>
                <p className="mb-4">
                    We implement appropriate technical and organizational measures to safeguard your personal information. 
                    Payments are processed through Midtrans using secure encryption technology. However, please note that no method 
                    of transmission over the Internet is completely secure, and we cannot guarantee absolute security.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">5. Cookies and Tracking</h2>
                <p className="mb-4">
                    Our website may use cookies and similar technologies to enhance your browsing experience. 
                    You can adjust your browser settings to refuse cookies, but this may limit certain features of our site.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">6. Your Rights</h2>
                <p className="mb-4">You have the right to:</p>
                <ul className="list-disc list-inside mb-4 space-y-2">
                    <li>Access and request a copy of your personal data that we hold.</li>
                    <li>Request correction or deletion of your personal information, subject to legal obligations.</li>
                    <li>Opt-out of receiving promotional communications at any time.</li>
                </ul>

                <h2 className="text-base font-semibold mt-8 mb-2">7. Third-Party Links</h2>
                <p className="mb-4">
                    Our website may contain links to third-party websites. We are not responsible for the privacy practices 
                    or content of those sites, and we encourage you to review their privacy policies.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">8. Changes to This Privacy Policy</h2>
                <p className="mb-4">
                    We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.
                </p>

                <h2 className="text-base font-semibold mt-8 mb-2">9. Contact Us</h2>
                <p className="mb-4">
                    If you have questions about this Privacy Policy or how we handle your personal data, please contact us at:  
                    <br /> 📍 Cinnamon Café, Jl. Pangeran Suriansyah No. 11, Banjarbaru  
                    <br /> 📧 Email: cinnamonbdj@gmail.com 
                    <br /> 📞 Phone/WhatsApp: 082337334815
                </p>

                <p className="mt-8 text-sm text-gray-500">
                    Last updated: {new Date().toLocaleDateString()}
                </p>
            </section>
        </>
    );
};

export default PrivacyPolicy;

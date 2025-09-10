import { useCartStore } from "@/Store/CartStore";
import { BiChevronRight } from "react-icons/bi";

const LandingFooter = ({ formatRupiah, config }) => {
    const { cartItems, toggleCustomerDetails } = useCartStore();

    const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0);

    // Ambil biaya layanan dari config (pastikan number)
    const serviceFee = Number(config.biaya_layanan) || 0;

    // Hitung pajak (pastikan number)
    const taxRate = Number(config.pajak_transaksi) || 0;
    const taxAmount = subtotal * (taxRate / 100);

    // Total pembayaran
    const totalPayment = subtotal + serviceFee + taxAmount;
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50">
            <div
                onClick={toggleCustomerDetails}
                className="flex items-center justify-between bg-redbrown py-2.5 px-3 md:px-20"
            >
                <span className="text-xs md:text-sm md:font-bold font-normal text-white">
                    Cek keranjang
                </span>
                <div className="flex items-center gap-5">
                    {cartItems.length > 0 ? (
                        <span className="text-sm font-medium text-white">
                        {formatRupiah(
                           totalPayment
                        )}
                    </span>
                    ):(
                        <span className="text-sm font-medium text-white">
                        {formatRupiah(0)}
                    </span>
                    )}
                    <span className="w-8 h-8 rounded-full flex items-center justify-center bg-white overflow-hidden">
                        <BiChevronRight className="text-redbrown w-6 h-6" />
                    </span>
                </div>
            </div>
        </div>
    );
};

export default LandingFooter;

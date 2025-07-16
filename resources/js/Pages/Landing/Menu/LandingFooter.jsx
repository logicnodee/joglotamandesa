import { useCartStore } from "@/Store/CartStore";

const LandingFooter = ({formatRupiah}) => {
    const {
            cartItems,
            toggleCustomerDetails
        } = useCartStore();
    return (
        <div className="fixed bottom-0 left-0 right-0 md:pb-5 pb-8 md:pt-3 pt-5 z-50 md:px-20 px-4 md:bg-white bg-neutral-50">
            <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-black">Subtotal:</span>
                <div className="flex items-center gap-5">
                    <span className="text-sm font-medium text-blue-700">
                        {formatRupiah(
                            cartItems.reduce((sum, item) => sum + item.total, 0)
                        )}
                    </span>
                    <button
                        type="button"
                        onClick={toggleCustomerDetails}
                        className="primary-button-sm"
                    >
                        Order Sekarang
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LandingFooter;

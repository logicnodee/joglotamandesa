import { useCartStore } from "@/Store/CartStore";
import { BiChevronRight } from "react-icons/bi";

const LandingFooter = ({formatRupiah}) => {
    const {
            cartItems,
            toggleCustomerDetails
        } = useCartStore();
    return (
        <div className="fixed bottom-0 left-0 right-0 md:pb-5 pb-8 md:pt-3 pt-5 z-50 md:px-20 px-4 md:bg-transparent bg-neutral-50">
            <div onClick={toggleCustomerDetails} className="flex rounded-md items-center justify-between bg-green-700 py-2.5 px-3 md:px-5">
                <span className="text-xs md:text-sm md:font-bold font-normal text-white">Cek keranjang</span>
                <div className="flex items-center gap-5">
                    <span className="text-sm font-medium text-white">
                        {formatRupiah(
                            cartItems.reduce((sum, item) => sum + item.total, 0)
                        )}
                    </span>
                    <span className="w-8 h-8 rounded-full flex items-center justify-center bg-white overflow-hidden">
                        <BiChevronRight className="text-green-700 w-6 h-6" />
                    </span>
                </div>
            </div>
        </div>
    );
};

export default LandingFooter;

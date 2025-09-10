import { BiChevronUp } from "react-icons/bi";

const MobileFooter = ({toggleForm, cartItems, formatRupiah}) => {
    return (
        <div
            onClick={toggleForm}
            className="fixed bottom-0 flex justify-center left-0 right-0 md:hidden z-50 px-5 pt-4 pb-5 bg-blue-600 rounded-t-xl"
        >
            <div className="flex items-center justify-center text-blue-700 w-12 h-12 rounded-full bg-white shadow border mx-auto absolute -top-3">
                <BiChevronUp className="w-7 h-7 animate-pulse" />
            </div>
            <div className="flex w-full items-center justify-between">
                <span className="text-sm font-normal text-white">Subtotal</span>
                <span className="text-lg font-bold text-white">
                    {formatRupiah(
                        cartItems.reduce((sum, item) => sum + item.total, 0)
                    )}
                </span>
            </div>
        </div>
    );
};

export default MobileFooter;

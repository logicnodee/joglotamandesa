import { Head, Link } from "@inertiajs/react";

const Finish = () => {
    return (
        <>
        <Head title="Payment Success" />
        <div class="flex items-center justify-center min-h-screen bg-gradient-to-r bg-white ">
            <div class="w-full max-w-2xl p-4 sm:p-10 sm:rounded-3xl">
                <div class="text-center">
                    <div class="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full ">
                        <svg
                            class="h-12 w-12 text-green-600 "
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            aria-hidden="true"
                            data-slot="icon"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                            ></path>
                        </svg>
                    </div>
                    <h1 class="text-4xl font-extrabold text-green-700 ">
                        Payment Successful!
                    </h1>
                    <p class="mt-4 text-base font-medium text-black ">
                        Pesanan anda akan segera diproses.
                        <span className="block">Terima kasih!</span>
                    </p>
                </div>
                <div class="mt-8 text-center">
                    <Link
                        href={route("index")}
                        class="inline-block px-6 py-2 text-sm text-white bg-green-600 font-bold transition-transform rounded-full"
                    >
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        </div>
        </>
    );
};

export default Finish;

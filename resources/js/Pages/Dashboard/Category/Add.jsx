import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { useToastStore } from "@/Store/ToastStore";
import { Head, useForm } from "@inertiajs/react";
import { PiBowlFood } from "react-icons/pi";
import Swal from "sweetalert2";
const Index = ({ auth, categories }) => {
    const { data, setData, post, processing, reset } = useForm({
        category_name: "",
    });

    const {success, error} = useToastStore()

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("dashboard.categories.store"), {
            onSuccess: () => {
                success.fire({
                    title: "Berhasil!",
                    text: "Kategori Produk berhasil ditambahkan.",
                });
                reset();
            },
            onError: () => {
                error.fire({
                    title: "Gagal!",
                    text: "Periksa kembali data yang Anda masukkan.",
                });
            },
        });
    };
    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Create new category" />

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20 mt-5 rounded-3xl shadow-xl">
                <div className="p-4">
                    <div className="mb-5">
                        <BackButton link={'dashboard.categories'} />
                        <h1 className="text-xl font-bold text-black mt-2">
                            Tambah Kategori
                        </h1>
                        <p className="text-xs font-normal text-black">
                            Masukkan informasi pada formulir berikut
                        </p>
                    </div>
                    <div className="mt-5 mb-5">
                        <h1 className="text-sm font-normal text-black">
                            Kategori yang telah ditambahkan
                        </h1>
                        <div className="flex items-center gap-1 mt-2">
                            {categories.map((category, i) => (
                                <span key={i} className="bg-redbrown/20 border border-redbrown text-redbrown px-4 py-1 rounded text-xs">
                                    {category.category_name}
                                </span>
                            ))}
                        </div>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-2">
                        <div className="flex items-center gap-3 border px-3 py-1.5 rounded-xl">
                            <label
                                htmlFor="category_name"
                                className="text-sm font-medium text-black block"
                            >
                                <PiBowlFood />
                            </label>
                            <input
                                type="text"
                                className="w-full border-none rounded-md py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
                                required
                                id="category_name"
                                name="category_name"
                                autoComplete="off"
                                autoFocus
                                placeholder="Kategori.."
                                value={data.category_name}
                                onChange={(e) =>
                                    setData("category_name", e.target.value)
                                }
                            />
                        </div>
                        <div className="w-full">
                            <button
                                disabled={processing}
                                className="text-sm w-full font-bold text-white bg-redbrown px-5 py-2.5 rounded-xl"
                            >
                                Submit
                            </button>
                        </div>
                    </form>

                    
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Index;

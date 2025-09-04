import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { Head, useForm } from "@inertiajs/react";
import Swal from "sweetalert2";
const Index = ({ auth, categories }) => {
    const { data, setData, post, processing, reset } = useForm({
        category_name: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("dashboard.categories.store"), {
            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Kategori Produk berhasil ditambahkan.",
                    confirmButtonColor: "#10B981",
                });
                reset();
            },
            onError: () => {
                Swal.fire({
                    icon: "error",
                    title: "Gagal!",
                    text: "Periksa kembali data yang Anda masukkan.",
                    confirmButtonColor: "#EF4444",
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
                                <span key={i} className="bg-blue-50 border border-blue-600 text-blue-700 px-4 py-1 rounded text-xs">
                                    {category.category_name}
                                </span>
                            ))}
                        </div>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-2">
                        <div>
                            <label
                                htmlFor="category_name"
                                className="text-sm font-medium text-black mb-2 block"
                            >
                                Kategori Produk
                            </label>
                            <input
                                type="text"
                                className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                required
                                id="category_name"
                                name="category_name"
                                autoComplete="off"
                                value={data.category_name}
                                onChange={(e) =>
                                    setData("category_name", e.target.value)
                                }
                            />
                        </div>
                        <div className="">
                            <button
                                disabled={processing}
                                className="text-xs font-bold text-white bg-blue-700 px-5 py-2 rounded-3xl"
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

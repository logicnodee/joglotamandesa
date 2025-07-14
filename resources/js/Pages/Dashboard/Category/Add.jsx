import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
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

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20">
                <div className="p-4 shadow rounded-md">
                    <div className="mb-5">
                        <h1 className="text-xl font-bold text-black">
                            Tambah Kategori
                        </h1>
                        <p className="text-xs font-normal text-black">
                            Masukkan informasi pada formulir berikut
                        </p>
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
                                className="primary-button-sm"
                            >
                                Submit
                            </button>
                        </div>
                    </form>

                    <div className="mt-5">
                        <h1 className="text-sm font-normal text-black">
                            Kategori yang telah ditambahkan :
                        </h1>
                        <div className="flex items-center gap-1 mt-2">
                            {categories.map((category, i) => (
                                <span key={i} className="warning-button-xs">
                                    {category.category_name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Index;

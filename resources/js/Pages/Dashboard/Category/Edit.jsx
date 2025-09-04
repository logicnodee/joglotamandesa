import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { Head, useForm } from "@inertiajs/react";
import Swal from "sweetalert2";

const Edit = ({ auth, category }) => {
    const { data, setData, patch, processing } = useForm({
        category_name: category.category_name || "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(route("dashboard.categories.update", category.id), {
            preserveScroll: true,
            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Kategori Produk berhasil diperbarui.",
                    confirmButtonColor: "#10B981",
                });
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
            <Head title="Edit Kategori" />

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20 mt-5 rounded-3xl shadow-xl">
                <div className="p-4">
                    <div className="mb-5">
                        <BackButton link={"dashboard.categories"} />
                        <h1 className="text-xl font-bold text-black mt-2">
                            Edit Kategori
                        </h1>
                        <p className="text-xs font-normal text-black">
                            Ubah kategori pada formulir berikut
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

                        <div>
                            <button
                                disabled={processing}
                                className="text-xs font-bold text-white bg-black px-5 py-2 rounded-3xl"
                            >
                                Update
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Edit;

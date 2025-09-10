import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { useToastStore } from "@/Store/ToastStore";
import { Head, useForm } from "@inertiajs/react";
import { PiBowlFood } from "react-icons/pi";

const Edit = ({ auth, category }) => {
    const { data, setData, patch, processing } = useForm({
        category_name: category.category_name || "",
    });

    const {success, error} = useToastStore();

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(route("dashboard.categories.update", category.id), {
            preserveScroll: true,
            onSuccess: () => {
                success.fire({
                    title: "Berhasil!",
                    text: "Kategori Produk berhasil diperbarui.",
                });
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
                                autoFocus
                                placeholder="Kategori.."
                                autoComplete="off"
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

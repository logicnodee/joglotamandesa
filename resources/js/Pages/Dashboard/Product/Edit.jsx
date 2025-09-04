import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { Head, useForm, router } from "@inertiajs/react";
import clsx from "clsx";
import { useRef, useState } from "react";
import Swal from "sweetalert2";

const Edit = ({ auth, categories, product }) => {
    const fileInputRef = useRef(null);
    const [values, setValues] = useState({
        product_id: product.id,
        name: product.name || "",
        image: null,
        price: product.price || "",
        discount: product.discount || "",
        stock: product.stock || "",
        min_stock: product.min_stock || "",
        is_stock_available: product.is_stock_available === 0 ? 0 : 1,
        is_serving_temperature_on: product.is_serving_temperature_on === 0 ? 0 : 1,
        category_id: product.category_id || "",
    });

    function handleChange(e) {
        const { id, files, value } = e.target;
        setValues((prevValues) => ({
            ...prevValues,
            [id]: files ? files[0] : value,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        // const url = `/dashboard/products/update/${product.id}`;

        const formData = new FormData();
        Object.keys(values).forEach((key) => {
            if (values[key]) {
                formData.append(key, values[key]);
            }
        });

        router.post(route('dashboard.products.update', product.id), formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
            onSuccess: () => {
                setValues({
                    ...values,
                    image: null,
                });
                fileInputRef.current.value = null;
                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Produk berhasil diperbarui.",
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
    }

    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(number);
    };

    // const handleSubmit = (e) => {
    //     e.preventDefault();

    //     if (!data.image) {
    //         delete data.image; // Hapus dari payload jika tidak ada file baru
    //     }

    //     patch(route("dashboard.products.update", product.id), {
    //         forceFormData: true,
    //         _method: "patch",
    //         onSuccess: () => {
    //             Swal.fire({
    //                 icon: "success",
    //                 title: "Berhasil!",
    //                 text: "Produk berhasil diperbarui.",
    //                 confirmButtonColor: "#10B981",
    //             });
    //         },
    //         onError: () => {
    //             Swal.fire({
    //                 icon: "error",
    //                 title: "Gagal!",
    //                 text: "Periksa kembali data yang Anda masukkan.",
    //                 confirmButtonColor: "#EF4444",
    //             });
    //         },
    //     });
    // };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Update Product" />

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20 mt-5 rounded-3xl shadow-xl">
                <div className="p-4">
                    <div className="mb-5">
                                                <BackButton link={'dashboard.products'} />
                        
                        <h1 className="text-xl font-bold text-black mt-2">
                            Ubah Produk
                        </h1>
                        <p className="text-xs font-normal text-black">
                            Perbarui informasi produk berikut
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-2"
                    >
                        <input
                            id="product_id"
                            name="product_id"
                            value={values.product_id}
                            onChange={handleChange}
                            type="hidden"
                            className=""
                            required
                        />
                        <div className="grid md:grid-cols-2 grid-cols-1 md:gap-4">
                            <div>
                                <label
                                    htmlFor="image"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Gambar Produk (opsional)
                                </label>
                                <input
                                    type="file"
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    id="image"
                                    name="image"
                                    onChange={handleChange}
                                        ref={fileInputRef}

                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="name"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Nama Produk
                                </label>
                                <input
                                    type="text"
                                    className={clsx(
                                        "w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black transition duration-300"
                                    )}
                                    required
                                    id="name"
                                    name="name"
                                    autoComplete="off"
                                    value={values.name}
                                        onChange={handleChange}
                                />
                                
                            </div>

                            <div>
                                <label
                                    htmlFor="price"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Harga
                                </label>
                                <input
                                    type="text"
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    required
                                    id="price"
                                    name="price"
                                    autoComplete="off"
                                    value={values.price}
                                        onChange={handleChange}
                                    placeholder="Contoh: 25000"
                                />
                                {values.price && (
                                    <p className="text-sm font-medium mt-1.5 text-black">
                                        {formatRupiah(values.price)}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="discount"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Diskon (%)
                                </label>
                                <input
                                    type="number"
                                    step="1"
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    id="discount"
                                    name="discount"
                                    autoComplete="off"
                                    value={values.discount}
                                        onChange={handleChange}
                                    placeholder="(Opsional)"
                                />
                                <p className="text-sm font-normal mt-1.5 text-black">
                                    Diskon dalam persen, contoh: 10
                                </p>
                            </div>

                            <div>
                                <label
                                    htmlFor="stock"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Stok
                                </label>
                                <input
                                    type="number"
                                    step="1"
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    id="stock"
                                    name="stock"
                                    autoComplete="off"
                                    value={values.stock}
                                        onChange={handleChange}
                                        required
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="min_stock"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Minimum Stok
                                </label>
                                <input
                                    type="number"
                                    step="1"
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    id="min_stock"
                                    name="min_stock"
                                    autoComplete="off"
                                    value={values.min_stock}
                                        onChange={handleChange}
                                        required
                                />
                            </div>


                            <div>
                                <label
                                    htmlFor="is_stock_available"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Ketersediaan Stok
                                </label>
                                <select
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    id="is_stock_available"
                                    name="is_stock_available"
                                    value={values.is_stock_available}
                                        onChange={handleChange}
                                >
                                    <option value="0">Tersedia</option>
                                    <option value="1">Tidak Tersedia</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="is_serving_temperature_on"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Aktifkan Fitur Hot / Iced
                                    <span className="block text-xs font-normal">Ketika diaktifkan maka produk dapat dipilih untuk dihidangkan panas atau dingin</span>
                                </label>
                                <select
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    id="is_serving_temperature_on"
                                    name="is_serving_temperature_on"
                                    value={values.is_serving_temperature_on}
                                        onChange={handleChange}
                                >
                                    <option value="0">
                                        Aktifkan
                                    </option>
                                    <option value="1">Jangan Aktifkan</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="category_id"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Kategori Produk
                                </label>
                                <select
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    id="category_id"
                                    name="category_id"
                                    value={values.category_id}
                                        onChange={handleChange}
                                >
                                    <option value="">
                                        -- Pilih Kategori --
                                    </option>
                                    {categories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.category_name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="">
                            <button
                                
                                className="text-xs font-bold text-white bg-black px-5 py-2 rounded-3xl"
                            >
                                Simpan Perubahan
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Edit;

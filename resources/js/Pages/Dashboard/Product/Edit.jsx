import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { Head, router } from "@inertiajs/react";
import clsx from "clsx";
import { useRef, useState } from "react";
import { BiTrash } from "react-icons/bi";
import { useToastStore } from "@/Store/ToastStore";

const Edit = ({ auth, categories, product }) => {
    const fileInputRef = useRef(null);
    const [values, setValues] = useState({
        product_id: product.id,
        name: product.name || "",
        description: product.description || "",
        type: product.type || "beverage",
        image: null,
        price: product.price || "",
        discount: product.discount || "",
        stock: product.stock || "",
        min_stock: product.min_stock || "",
        is_stock_available: product.is_stock_available === 0 ? 0 : 1,
        is_serving_temperature_on:
            product.is_serving_temperature_on === 0 ? 0 : 1,
        category_id: product.category_id || "",
        extras: Array.isArray(product.extras) ? product.extras : [],
    });

    function handleChange(e) {
        const { id, files, value } = e.target;
        setValues((prevValues) => ({
            ...prevValues,
            [id]: files ? files[0] : value,
        }));
    }

    function addExtra() {
        setValues((prev) => ({
            ...prev,
            extras: [...prev.extras, { name: "", is_available: "0" }],
        }));
    }

    function updateExtra(index, field, value) {
        setValues((prev) => {
            const newExtras = [...prev.extras];
            newExtras[index][field] = value;
            return { ...prev, extras: newExtras };
        });
    }

    function removeExtra(index) {
        setValues((prev) => ({
            ...prev,
            extras: prev.extras.filter((_, i) => i !== index),
        }));
    }

    const { success, error } = useToastStore();

    function handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData();

        Object.keys(values).forEach((key) => {
            const val = values[key];

            if (key === "extras") {
                if (Array.isArray(val)) {
                    val.forEach((extra, idx) => {
                        formData.append(
                            `extras[${idx}][name]`,
                            extra.name ?? ""
                        );
                        formData.append(
                            `extras[${idx}][is_available]`,
                            extra.is_available ?? "0"
                        );
                    });
                }
            } else if (val !== undefined && val !== null && val !== "") {
                formData.append(key, val);
            }
        });

        router.post(route("dashboard.products.update", product.id), formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
            onSuccess: () => {
                setValues((prev) => ({ ...prev, image: null }));
                if (fileInputRef.current) {
                    fileInputRef.current.value = null;
                }
                success.fire({
                    title: "Berhasil!",
                    text: "Produk berhasil diperbarui.",
                });
            },
            onError: () => {
                error.fire({
                    title: "Gagal!",
                    text: "Periksa kembali data yang Anda masukkan.",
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

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Update Product" />

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20 mt-5 rounded-3xl shadow-xl">
                <div className="p-4">
                    <div className="mb-5">
                        <BackButton link={"dashboard.products"} />

                        <h1 className="text-xl font-bold text-black mt-2">
                            Ubah Produk
                        </h1>
                        <p className="text-xs font-normal text-black">
                            Perbarui informasi produk berikut
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-2">
                        <input
                            id="product_id"
                            name="product_id"
                            value={values.product_id}
                            onChange={handleChange}
                            type="hidden"
                            className=""
                            required
                        />
                        <div className="grid md:grid-cols-2 grid-cols-1 md:mt-0 gap-5 w-full">
                            <div>
                                <label
                                    htmlFor="image"
                                    className="text-sm font-medium text-black block"
                                >
                                    Gambar Produk (opsional)
                                </label>

                                <input
                                    type="file"
                                    className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
                                    id="image"
                                    name="image"
                                    onChange={handleChange}
                                    ref={fileInputRef}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="name"
                                    className="text-sm font-medium text-black block"
                                >
                                    Nama Produk
                                </label>
                                <input
                                    type="text"
                                    className={clsx(
                                        "w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none transition duration-300"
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
                                    htmlFor="description"
                                    className="text-sm font-medium text-black block"
                                >
                                    Deskripsi
                                </label>
                                <textarea
                                    id="description"
                                    className={clsx(
                                        "w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none transition duration-300"
                                    )}
                                    name="description"
                                    autoComplete="off"
                                    value={values.description}
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            <div>
                                <label
                                    htmlFor="type"
                                    className="text-sm font-medium text-black block"
                                >
                                    Jenis Produk
                                </label>
                                <select
                                    className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
                                    id="type"
                                    name="type"
                                    value={values.type}
                                    onChange={handleChange}
                                >
                                    <option value="beverage">Minuman</option>
                                    <option value="food">Makanan</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="price"
                                    className="text-sm font-medium text-black block"
                                >
                                    Harga
                                </label>
                                <input
                                    type="text"
                                    className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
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
                                    className="text-sm font-medium text-black block"
                                >
                                    Diskon (%)
                                </label>
                                <input
                                    type="number"
                                    step="1"
                                    className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
                                    id="discount"
                                    name="discount"
                                    autoComplete="off"
                                    value={values.discount}
                                    onChange={handleChange}
                                    placeholder="(Opsional)"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="stock"
                                    className="text-sm font-medium text-black block"
                                >
                                    Stok
                                </label>
                                <input
                                    type="number"
                                    step="1"
                                    className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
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
                                    className="text-sm font-medium text-black block"
                                >
                                    Minimum Stok
                                </label>
                                <input
                                    type="number"
                                    step="1"
                                    className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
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
                                    className="text-sm font-medium text-black block"
                                >
                                    Ketersediaan Stok
                                </label>
                                <select
                                    className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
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
                                    className="text-sm font-medium text-black block"
                                >
                                    Dapat Dihidangkan Hot / Iced
                                </label>
                                <select
                                    className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
                                    id="is_serving_temperature_on"
                                    name="is_serving_temperature_on"
                                    value={values.is_serving_temperature_on}
                                    onChange={handleChange}
                                >
                                    <option value="0">Aktifkan</option>
                                    <option value="1">Jangan Aktifkan</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="category_id"
                                    className="text-sm font-medium text-black block"
                                >
                                    Kategori Produk
                                </label>
                                <select
                                    className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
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

                        <div className="pt-5">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-bold md:mb-0 mb-5">
                                    Tambahkan Ekstra{" "}
                                    <span className="text-red-500">*</span>
                                    <span className="text-xs font-normal text-black block">
                                        Tambahkan pilihan beans, flavour,
                                        topping dan lain lain
                                    </span>
                                </h3>
                                <button
                                    type="button"
                                    onClick={addExtra}
                                    className="px-3 py-2 shrink-0 block w-max rounded-xl hover:text-redbrown hover:bg-white border border-redbrown text-sm bg-redbrown font-bold text-white transition"
                                >
                                    Tambah Item
                                </button>
                            </div>

                            <div className="space-y-5 mt-3">
                                {values.extras.map((extra, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-wrap items-center gap-2"
                                    >
                                        <div className="md:flex-1 w-full md:w-auto">
                                            <label
                                                htmlFor={`extraName${index}`}
                                                className="text-xs font-medium text-black mb-2 block"
                                            >
                                                Item
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full border rounded-md py-2.5 px-2 text-xs font-normal text-black bg-white"
                                                id={`extraName${index}`}
                                                value={extra.name}
                                                onChange={(e) =>
                                                    updateExtra(
                                                        index,
                                                        "name",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="md:flex-1 w-full md:w-auto">
                                            <label
                                                htmlFor={`itemMin${index}`}
                                                className="text-xs font-medium text-black mb-2 block"
                                            >
                                                Aktifkan/Nonaktifkan
                                            </label>
                                            <select
                                                id={`is_available${index}`}
                                                value={extra.is_available} // <- kontrol dengan value
                                                onChange={(e) =>
                                                    updateExtra(
                                                        index,
                                                        "is_available",
                                                        e.target.value
                                                    )
                                                }
                                                className="border rounded-md py-2.5 px-2 text-xs font-normal text-black bg-white w-full"
                                            >
                                                <option value="0">
                                                    Tersedia
                                                </option>
                                                <option value="1">
                                                    Kosong
                                                </option>
                                            </select>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeExtra(index)}
                                            className="text-black flex-1 justify-end flex md:flex-initial"
                                        >
                                            <BiTrash />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="w-full">
                            <button className="text-sm font-bold text-white bg-redbrown px-5 py-2.5 rounded-xl block w-full">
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

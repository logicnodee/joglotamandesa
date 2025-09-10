import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { useToastStore } from "@/Store/ToastStore";
import { Head, useForm } from "@inertiajs/react";
import clsx from "clsx";
import { useState } from "react";
import { BiTrash } from "react-icons/bi";

const Index = ({ auth, categories }) => {
    const [preview, setPreview] = useState(null);

    const { data, setData, post, processing, reset } = useForm({
        name: "",
        description: "",
        type: "beverage",
        image: null,
        price: "",
        discount: "",
        stock: "20",
        min_stock: "5",
        is_stock_available: "0", // default: tersedia
        is_serving_temperature_on: "1", // default: tidak tidak aktif
        category_id: "",
        extras: [],
    });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData("image", file);

            // Hapus URL lama jika ada
            if (preview) {
                URL.revokeObjectURL(preview);
            }

            // Set preview baru
            setPreview(URL.createObjectURL(file));
        }
    };

    function addExtra() {
        setData("extras", [...data.extras, { name: "", is_available: 0 }]);
    }

    function updateExtra(index, field, value) {
        const newExtras = [...data.extras];
        newExtras[index][field] = value;
        setData("extras", newExtras);
    }

    function removeExtra(index) {
        const newExtras = data.extras.filter((_, i) => i !== index);
        setData("extras", newExtras);
    }

    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(number);
    };

    const { success, error } = useToastStore();

    const handleSubmit = (e) => {
        e.preventDefault();

        post(route("dashboard.products.store"), {
            forceFormData: true, // penting untuk upload file!
            onSuccess: () => {
                success.fire({
                    title: "Berhasil!",
                    text: "Produk berhasil ditambahkan.",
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
            <Head title="Create new product" />

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20 mt-5 rounded-3xl shadow-xl">
                <div className="p-4">
                    <div className="mb-5">
                        <BackButton link={"dashboard.products"} />

                        <h1 className="text-xl font-bold text-black mt-2">
                            Tambah Produk
                        </h1>
                        <p className="text-xs font-normal text-black">
                            Masukkan informasi produk pada formulir berikut
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-2"
                        encType="multipart/form-data"
                    >
                        <div className="md:flex items-start gap-5">
                            <div>
                                <div className="mb-3">
                                    {preview && (
                                        <img
                                            src={preview}
                                            alt="Preview"
                                            className="w-32 h-32 object-cover rounded-md border"
                                        />
                                    )}
                                </div>
                                <label
                                    htmlFor="image"
                                    className="text-sm font-medium text-white bg-redbrown cursor-pointer w-max px-5 py-2 rounded-xl block"
                                >
                                    Pilih Gambar
                                </label>
                                <input
                                    type="file"
                                    className="w-full hidden border-none rounded-md py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
                                    id="image"
                                    name="image"
                                    required
                                    onChange={handleImageChange}
                                />
                            </div>
                            <div className="grid md:grid-cols-2 grid-cols-1 md:mt-0 gap-5 w-full">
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
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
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
                                        value={data.description}
                                        onChange={(e) =>
                                            setData("description", e.target.value)
                                        }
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
                                        value={data.type}
                                        onChange={(e) =>
                                            setData("type", e.target.value)
                                        }
                                    >
                                        <option value="beverage">
                                            Minuman
                                        </option>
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
                                        value={data.price}
                                        onChange={(e) => {
                                            const numeric =
                                                e.target.value.replace(
                                                    /\D/g,
                                                    ""
                                                );
                                            setData("price", numeric);
                                        }}
                                        placeholder="Contoh: 25000"
                                    />
                                    {data.price && (
                                        <p className="text-sm font-medium mt-1.5 text-black">
                                            {formatRupiah(data.price)}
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
                                        value={data.discount}
                                        onChange={(e) =>
                                            setData("discount", e.target.value)
                                        }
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
                                        value={data.stock}
                                        onChange={(e) =>
                                            setData("stock", e.target.value)
                                        }
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="min_stock"
                                        className="text-sm font-medium text-black block"
                                    >
                                        Stok Minimum
                                    </label>
                                    <input
                                        type="number"
                                        step="1"
                                        className="w-full border rounded-xl py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
                                        id="min_stock"
                                        name="min_stock"
                                        autoComplete="off"
                                        value={data.min_stock}
                                        onChange={(e) =>
                                            setData("min_stock", e.target.value)
                                        }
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
                                        value={data.is_stock_available}
                                        onChange={(e) =>
                                            setData(
                                                "is_stock_available",
                                                e.target.value
                                            )
                                        }
                                    >
                                        <option value="0">Tersedia</option>
                                        <option value="1">
                                            Tidak Tersedia
                                        </option>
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
                                        value={data.is_serving_temperature_on}
                                        onChange={(e) =>
                                            setData(
                                                "is_serving_temperature_on",
                                                e.target.value
                                            )
                                        }
                                    >
                                        <option value="0">Aktifkan</option>
                                        <option value="1">
                                            Jangan Aktifkan
                                        </option>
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
                                        value={data.category_id}
                                        onChange={(e) =>
                                            setData(
                                                "category_id",
                                                e.target.value
                                            )
                                        }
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
                                {data.extras.map((extra, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-wrap items-center gap-2"
                                    >
                                        <div className="md:flex-1 w-full md:w-auto">
                                            <label
                                                htmlFor={`name${index}`}
                                                className="text-xs font-medium text-black mb-2 block"
                                            >
                                                Item
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full border rounded-xl py-2.5 px-2 text-xs font-normal text-black bg-white"
                                                id={`name${index}`}
                                                name={`name${index}`}
                                                placeholder=""
                                                required
                                                autoComplete="off"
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
                                        <button
                                            type="button"
                                            onClick={() => removeExtra(index)}
                                            className="text-black flex-1 justify-end flex md:flex-initial"
                                        >
                                            <BiTrash className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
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

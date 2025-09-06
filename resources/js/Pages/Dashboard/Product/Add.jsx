import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { Head, useForm } from "@inertiajs/react";
import clsx from "clsx";
import { BiTrash } from "react-icons/bi";
import Swal from "sweetalert2";

const Index = ({ auth, categories }) => {
    const { data, setData, post, processing, reset } = useForm({
        name: "",
        image: null,
        price: "",
        discount: "",
        stock: "",
        min_stock: "",
        is_stock_available: "0", // default: tersedia
        is_serving_temperature_on: "1", // default: tidak tidak aktif
        category_id: "",
        extras: []
    });

    function addExtra() {
        setData("extras", [
            ...data.extras,
            { name: "", is_available: 0 },
        ]);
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

    const handleSubmit = (e) => {
        e.preventDefault();

        post(route("dashboard.products.store"), {
            forceFormData: true, // penting untuk upload file!
            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Produk berhasil ditambahkan.",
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
                        <div className="grid md:grid-cols-2 grid-cols-1 md:gap-4">
                            <div>
                                <label
                                    htmlFor="image"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Pilih Gambar Produk
                                </label>
                                <input
                                    type="file"
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    id="image"
                                    name="image"
                                    required
                                    onChange={(e) =>
                                        setData("image", e.target.files[0])
                                    }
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
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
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
                                    value={data.price}
                                    onChange={(e) => {
                                        const numeric = e.target.value.replace(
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
                                    value={data.discount}
                                    onChange={(e) =>
                                        setData("discount", e.target.value)
                                    }
                                    placeholder="(Opsional)"
                                />
                                <p className="text-sm font-normal mt-1.5 black">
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
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Stok Minimum
                                </label>
                                <input
                                    type="number"
                                    step="1"
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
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
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Ketersediaan Stok
                                </label>
                                <select
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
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
                                    <option value="1">Tidak Tersedia</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="is_serving_temperature_on"
                                    className="text-sm font-medium text-black mb-2 block"
                                >
                                    Aktifkan Varian
                                    <span className="block text-xs font-normal">
                                        Ketika diaktifkan maka produk dapat
                                        dipilih untuk dihidangkan panas atau
                                        dingin
                                    </span>
                                </label>
                                <select
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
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
                                    value={data.category_id}
                                    onChange={(e) =>
                                        setData("category_id", e.target.value)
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

                        <div className="grid md:grid-cols-3 items-start">
                        <h3 className="text-sm font-bold md:mb-0 mb-5">
                            Tambahkan item tambahan untuk produk ini{" "}
                            <span className="text-red-500">*</span>
                        </h3>

                        <div className=" md:col-span-2 bg-neutral-100 p-5 space-y-5">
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
                                            className="w-full border rounded-md py-2.5 px-2 text-xs font-normal text-black bg-white"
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
                                        <BiTrash />
                                    </button>
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={addExtra}
                                className="px-3 py-2 block w-full rounded-md text-blue-700 bg-white border border-blue-700 text-xs hover:bg-blue-700 hover:text-white transition"
                            >
                                + Tambah Item
                            </button>
                        </div>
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

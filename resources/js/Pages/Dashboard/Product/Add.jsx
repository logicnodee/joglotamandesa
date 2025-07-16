import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import clsx from "clsx";
import Swal from "sweetalert2";

const Index = ({ auth, categories, products }) => {
    const { data, setData, post, processing, reset } = useForm({
        name: "",
        image: null,
        price: "",
        discount: "",
        // stock: 0,
        is_stock_available: "0", // default: tersedia
        is_serving_temperature_on: "1", // default: tidak tidak aktif
        category_id: "",
    });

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

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20">
                <div className="p-4 shadow rounded-md">
                    <div className="mb-5">
                        <h1 className="text-xl font-bold text-black">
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
                                    Aktifkan Fitur Hot / Iced
                                    <span className="block text-xs font-normal">Ketika diaktifkan maka produk dapat dipilih untuk dihidangkan panas atau dingin</span>
                                </label>
                                <select
                                    className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                    id="is_serving_temperature_on"
                                    name="is_serving_temperature_on"
                                    value={data.is_serving_temperature_on}
                                    onChange={(e) =>
                                        setData("is_serving_temperature_on", e.target.value)
                                    }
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

                        <div className="">
                            <button
                                disabled={processing}
                                className="primary-button-sm"
                            >
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
                <div className="p-4 shadow rounded-md mt-5">
                    <div className="mb-5">
                        <h1 className="text-xl font-bold text-black">
                            Daftar Produk
                        </h1>
                        <p className="text-xs font-normal text-black">
                            Daftar produk yang sudah ditambahkan
                        </p>
                    </div>

                    <div className="w-full overflow-x-auto">
                        {/* table */}
                        <table className="w-full">
                            <tr className="">
                                <th className="border border-neutral-100 py-3 text-start px-3 text-sm font-medium text-black">
                                    #
                                </th>
                                <th className="border border-neutral-100 py-3 text-start px-3 text-sm font-medium text-black">
                                    Nama Produk
                                </th>
                                
                            </tr>
                            {products?.map((product, i) => (
                                <tr key={i} className="">
                                    
                                    <td className=" capitalize py-3 text-start px-3 text-sm font-normal text-black">
                                        {i + 1}
                                    </td>
                                    <td className=" capitalize py-3 text-start px-3 text-sm font-normal text-black">
                                        {product.name}
                                    </td>
                                    
                                </tr>
                            ))}
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Index;

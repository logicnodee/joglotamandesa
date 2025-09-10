// Edit.jsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import Swal from "sweetalert2";

const Edit = ({ auth, config }) => {

    const { data, setData, patch, processing } = useForm({
        biaya_layanan: config.biaya_layanan || "",
        pajak_transaksi: config.pajak_transaksi || "",
        // no_telepon: config.no_telepon || "",
        // open_time: config.open_time || "",
        // close_time: config.close_time || "",
        // whatsapp_reservasi: config.whatsapp_reservasi || "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        patch(route("dashboard.setting.update", config.id), {
            preserveScroll: true,
            onSuccess: () => {
                Swal.fire({
                    title: "Berhasil!",
                    text: "Data berhasil diperbarui.",
                    confirmButtonText: "Ok",
                    customClass: {
                        popup: "rounded-lg shadow-lg pt-5 w-max px-10",
                        title: "text-sm font-bold  text-blue-700",
                        htmlContainer:
                            "text-foreground text-xs  text-foreground",
                        confirmButton:
                            "bg-blue-700 text-xs  text-white px-4 py-2 rounded-md hover:bg-blue-50 hover:text-blue-700",
                    },
                });
            },
            onError: (errors) => {
                const firstError =
                    
                    "Periksa kembali data yang Anda masukkan";
                Swal.fire({
                    title: "Gagal!",
                    text: firstError,
                    confirmButtonText: "Ok",
                    customClass: {
                        popup: "rounded-lg shadow-lg pt-5 w-max px-10",
                        title: "text-sm font-bold  text-red-700",
                        htmlContainer:
                            "text-foreground text-xs  text-foreground",
                        confirmButton:
                            "bg-red-600 text-xs  text-white px-4 py-2 rounded-md hover:bg-red-50 hover:text-red-600",
                    },
                });
            },
        });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Pengaturan" />

            <div className="w-full h-auto md:px-2 pt-5 pb-36 bg-white md:bg-transparent shadow rounded-3xl px-5 md:shadow-none md:rounded-none">
                <div className="mb-5">
                    <h1 className="text-xl font-bold  text-black">
                        Pengaturan
                    </h1>
                    <p className="text-xs font-normal text-black">
                        Atur aplikasi dengan mengubah informasi pada formulir
                        berikut
                    </p>
                </div>


                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="biaya_layanan"
                            className="text-sm font-medium text-black block"
                        >
                            Biaya Layanan (Rp)
                        </label>
                        <input
                            type="number"
                            className="w-full border rounded-md py-2.5 px-2 text-xs font-normal text-black  bg-white"
                            required
                            id="biaya_layanan"
                            name="biaya_layanan"
                            autoComplete="off"
                            value={data.biaya_layanan}
                            onChange={(e) =>
                                setData("biaya_layanan", e.target.value)
                            }
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="pajak_transaksi"
                            className="text-sm font-medium text-black block"
                        >
                            Pajak Transaksi (%)
                        </label>
                        <input
                            type="text"
                            className="w-full border rounded-md py-2.5 px-2 text-xs font-normal text-black  bg-white"
                            required
                            id="pajak_transaksi"
                            name="pajak_transaksi"
                            autoComplete="off"
                            value={data.pajak_transaksi}
                            onChange={(e) =>
                                setData("pajak_transaksi", e.target.value)
                            }
                        />
                    </div>
                    {/* <div>
                        <label
                            htmlFor="open_time"
                            className="text-sm font-medium text-black block"
                        >
                            Jam Buka
                        </label>
                        <input
                            type="time"
                            className="w-full border rounded-md py-2.5 px-2 text-xs font-normal text-black  bg-white"
                            required
                            id="open_time"
                            name="open_time"
                            autoComplete="off"
                            value={data.open_time}
                            onChange={(e) =>
                                setData("open_time", e.target.value)
                            }
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="close_time"
                            className="text-sm font-medium text-black block"
                        >
                            Jam Tutup
                        </label>
                        <input
                            type="time"
                            className="w-full border rounded-md py-2.5 px-2 text-xs font-normal text-black bg-white"
                            required
                            id="close_time"
                            name="close_time"
                            autoComplete="off"
                            value={data.close_time}
                            onChange={(e) =>
                                setData("close_time", e.target.value)
                            }
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="no_telepon"
                            className="text-sm font-medium text-black block"
                        >
                            Nomor Telepon
                        </label>
                        <input
                            type="number"
                            className="w-full border rounded-md py-2.5 px-2 text-xs font-normal text-black bg-white"
                            required
                            id="no_telepon"
                            name="no_telepon"
                            placeholder="628xxxxxxx"
                            autoComplete="off"
                            value={data.no_telepon}
                            onChange={(e) =>
                                setData("no_telepon", e.target.value)
                            }
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="whatsapp_reservasi"
                            className="text-sm font-medium text-black block"
                        >
                            WhatsApp Reservasi
                        </label>
                        <input
                            type="number"
                            className="w-full border rounded-md py-2.5 px-2 text-xs font-normal text-black bg-white"
                            required
                            id="whatsapp_reservasi"
                            name="whatsapp_reservasi"
                            placeholder="628xxxxxxx"
                            autoComplete="off"
                            value={data.whatsapp_reservasi}
                            onChange={(e) => setData("whatsapp_reservasi", e.target.value)}
                        />
                    </div> */}

                    <div className="pt-4">
                        <button
                            disabled={processing}
                            className="px-5 font-bold py-2.5 rounded bg-blue-700 border border-blue-700 hover:text-blue-700 hover:bg-white text-white text-xs w-full transition"
                        >
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
};

export default Edit;

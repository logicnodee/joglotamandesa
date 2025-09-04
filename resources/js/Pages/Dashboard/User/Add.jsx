import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { Head, useForm } from "@inertiajs/react";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { PiEye, PiEyeClosed } from "react-icons/pi";
import Swal from "sweetalert2";
const Index = ({ auth }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [passwordError, setPasswordError] = useState("");

    const { data, setData, post, processing, reset } = useForm({
        name: "",
        username: "",
        password: "",
        department: "",
        role: "staff",
    });
    useEffect(() => {
        const { password } = data;
        if (password.length > 0 && password.length < 8) {
            setPasswordError("Minimal 8 karakter");
        } else if (/\s/.test(password)) {
            setPasswordError("Tidak boleh mengandung spasi");
        } else {
            setPasswordError("");
        }
    }, [data.password]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("dashboard.users.store"), {
            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "User berhasil ditambahkan.",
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
            <Head title="Create new user" />

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20 mt-5 rounded-3xl shadow-xl">
                <div className="p-4">
                    <div className="mb-5">
                        <BackButton link={"dashboard.users"} />

                        <h1 className="text-xl font-bold text-black mt-2">
                            Tambah User
                        </h1>
                        <p className="text-xs font-normal text-black">
                            Masukkan informasi pada formulir berikut
                        </p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-2">
                        <div>
                            <label
                                htmlFor="name"
                                className="text-sm font-medium text-black mb-2 block"
                            >
                                Nama
                            </label>
                            <input
                                type="text"
                                className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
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
                                htmlFor="username"
                                className="text-sm font-medium text-black mb-2 block"
                            >
                                Username
                            </label>
                            <input
                                type="text"
                                className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                required
                                id="username"
                                name="username"
                                autoComplete="off"
                                value={data.username}
                                onChange={(e) =>
                                    setData("username", e.target.value)
                                }
                            />
                        </div>
                        <div className="relative">
                            <label
                                htmlFor="password"
                                className="text-sm font-medium text-black mb-2 block"
                            >
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className={clsx(
                                        "w-full border rounded-md py-2.5 px-2 pr-10 text-sm font-normal text-black",
                                        passwordError
                                            ? "border-red-500"
                                            : "border-gray-300"
                                    )}
                                    required
                                    id="password"
                                    name="password"
                                    autoComplete="off"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                    tabIndex={-1}
                                >
                                    {showPassword ? (
                                        <PiEyeClosed size={18} />
                                    ) : (
                                        <PiEye size={18} />
                                    )}
                                </button>
                            </div>
                            {passwordError && (
                                <p className="text-xs text-red-500 mt-1 animate-fade-in">
                                    {passwordError}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="department"
                                className="text-sm font-medium text-black mb-2 block"
                            >
                                Divisi
                            </label>
                            <input
                                type="text"
                                className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                required
                                id="department"
                                name="department"
                                autoComplete="off"
                                placeholder="ex. Kasir, Owner, Barista"
                                value={data.department}
                                onChange={(e) =>
                                    setData("department", e.target.value)
                                }
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="role"
                                className="text-sm font-medium text-black mb-2 block"
                            >
                                Role
                            </label>
                            <select
                                type="text"
                                className="w-full border rounded-md py-2.5 px-2 text-sm font-normal text-black"
                                required
                                id="role"
                                name="role"
                                autoComplete="off"
                                placeholder="ex. Kasir, Owner, Barista"
                                value={data.role}
                                onChange={(e) =>
                                    setData("role", e.target.value)
                                }
                            >
                                <option value="admin">Admin</option>
                                <option value="staff" selected>
                                    Staff
                                </option>
                            </select>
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

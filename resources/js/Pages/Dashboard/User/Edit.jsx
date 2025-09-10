import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackButton from "@/Layouts/Components/BackButton";
import { useToastStore } from "@/Store/ToastStore";
import { Head, useForm } from "@inertiajs/react";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { BiKey, BiLock, BiTag, BiUser } from "react-icons/bi";
import { PiBaseballHelmet, PiEye, PiEyeClosed } from "react-icons/pi";
import Swal from "sweetalert2";

const Edit = ({ auth, userAccount }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [passwordError, setPasswordError] = useState("");

    const { data, setData, patch, processing } = useForm({
        name: userAccount.name || "",
        username: userAccount.username || "",
        password: "",
        department: userAccount.department || "",
        role: userAccount.role || "staff",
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

    const {success, error} = useToastStore()

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(route("dashboard.users.update", userAccount.id), {
            preserveScroll: true,
            onSuccess: () => {
                success.fire({ 
                    title: "Berhasil!",
                    text: "Data berhasil diperbarui.",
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
            <Head title="Edit User" />

            <div className="w-full h-auto bg-white px-2 pt-5 pb-20 mt-5 rounded-3xl shadow-xl">
                <div className="p-4">
                    <div className="mb-5">
                        <BackButton link={"dashboard.users"} />

                        <h1 className="text-xl font-bold text-black mt-2">
                            Edit User
                        </h1>
                        <p className="text-xs font-normal text-black">
                            Perbarui informasi user pada formulir berikut
                        </p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-2">
                        <div className="flex items-center gap-3 border px-3 py-1.5 rounded-xl">
                            <label
                                htmlFor="name"
                                className="text-sm font-medium text-black block"
                            >
                                <BiUser />
                            </label>
                            <input
                                type="text"
                                className="w-full border-none rounded-md py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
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

                        <div className="flex items-center gap-3 border px-3 py-1.5 rounded-xl">
                            <label
                                htmlFor="username"
                                className="text-sm font-medium text-black block"
                            >
                                <BiTag />
                            </label>
                            <input
                                type="text"
                                className="w-full border-none rounded-md py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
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

                        <div className={clsx("relative flex items-center gap-3 border px-3 py-1.5 rounded-xl", passwordError
                                            ? "border-red-500"
                                            : "border-gray-300" )}>
                            <label
                                htmlFor="password"
                                className="text-sm font-medium text-black block"
                            >
                                <BiKey />
                            </label>
                            <div className="relative w-full">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className={clsx(
                                        "w-full outline-none rounded-md py-2.5 px-2 pr-10 text-sm font-normal text-black",
                                        
                                    )}
                                    id="password"
                                    name="password"
                                    autoComplete="off"
                                    placeholder="Opsional.."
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
                        </div>
                        {passwordError && (
                            <p className="text-xs text-redbrown mt-1 animate-fade-in">
                                {passwordError}
                            </p>
                        )}
                        <div className="flex items-center gap-3 border px-3 py-1.5 rounded-xl">
                            <label
                                htmlFor="department"
                                className="text-sm font-medium text-black block"
                            >
                                <PiBaseballHelmet />
                            </label>
                            <input
                                type="text"
                                className="w-full border-none rounded-md py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
                                required
                                id="department"
                                name="department"
                                autoComplete="off"
                                value={data.department}
                                onChange={(e) =>
                                    setData("department", e.target.value)
                                }
                            />
                        </div>

                        <div className="flex items-center gap-3 border px-3 py-1.5 rounded-xl">
                            <label
                                htmlFor="role"
                                className="text-sm font-medium text-black block"
                            >
                                <BiLock />
                            </label>
                            <select
                                className="w-full border-none rounded-md py-2.5 px-2 text-sm font-normal text-black placeholder:text-black outline-none"
                                required
                                id="role"
                                name="role"
                                value={data.role}
                                onChange={(e) =>
                                    setData("role", e.target.value)
                                }
                            >
                                <option value="admin">Admin</option>
                                <option value="staff">Staff</option>
                            </select>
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

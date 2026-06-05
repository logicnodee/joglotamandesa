import { Head, useForm } from "@inertiajs/react";
import { KeyIcon, User2Icon } from "lucide-react";
import { BiChevronRight } from "react-icons/bi";

export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: "",
        password: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <>
            <Head title="Log in" />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <div className="w-full h-screen overflow-hidden bg-white flex gap-4 p-4 relative">
                <div className="md:h-[95vh] md:w-1/3 inset-0 overflow-hidden md:rounded-xl absolute z-20 md:relative">
                    <img
                        src="/assets/landing/7.webp"
                        className="w-full h-full object-cover"
                        alt=""
                    />
                    <div className="absolute inset-0 md:bg-black/20 bg-black/50 p-8 flex flex-col justify-between">
                        <div className="flex items-center gap-3">
                            <img
                                src={import.meta.env.VITE_APP_LOGO || "/assets/cinamon-logo.png"}
                                width={50}
                                className="border rounded-full border-redbrown"
                                alt=""
                            />
                            <div>
                                <h1 className="text-xl font-bold text-white">
                                    Joglo Taman Desa{" "}
                                    <span className="block text-xs font-regular text-white">
                                        
                                    </span>
                                </h1>
                            </div>
                        </div>
                        <div className="text-sm font-bold text-white self-center md:self-start">
                            Copyright @2025, Joglo Taman Desa
                        </div>
                    </div>
                </div>
                <div className="py-20 px-8 md:px-32 md:h-[95vh] w-full rounded-xl md:bg-gray-100 md:w-2/3 relative z-30">
                    <div className="lg:mt-10 mt-10 md:mt-0 flex flex-col items-center">
                        <h1 className="text-4xl font-bold md:text-black text-white text-center">
                            Welcome!
                            <span className="block text-base font-regular ">
                                Harap masuk untuk melanjutkan
                            </span>
                        </h1>

                        <form onSubmit={submit} className="mt-10 space-y-5 w-full">
                            <div className="flex items-center gap-2 w-full">
                                <label
                                    htmlFor="username"
                                    value="Username"
                                    className="text-sm font-bold text-white md:text-black"
                                >
                                    <User2Icon />
                                </label>
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    value={data.username}
                                    autoComplete="off"
                                    placeholder="Nama pengguna"
                                    autoFocus
                                    isFocused={true}
                                    onChange={(e) =>
                                        setData("username", e.target.value)
                                    }
                                    required
                                    className="w-full p-3 bg-white rounded-xl shadow-sm text-sm font-normal text-black "
                                />
                            </div>
                            <div className="flex items-center gap-2 w-full">
                                <label
                                    htmlFor="password"
                                    value="Password"
                                    className="text-sm font-normal text-white md:text-black"
                                >
                                    <KeyIcon />
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="kata sandi"
                                    value={data.password}
                                    autoComplete="current-password"
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    required
                                    className="w-full p-3 rounded-xl shadow-sm bg-white text-sm font-normal text-black "
                                />
                            </div>

                            {errors.username && (
                                <p className="text-white md:text-black mt-4 text-sm font-normal">
                                    {errors.username}
                                </p>
                            )}
                            {errors.password && (
                                <p className="text-white md:text-black mt-4 text-sm font-normal">
                                    {errors.password}
                                </p>
                            )}

                            <div className="w-full">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-black shadow-sm text-white rounded-xl text-center px-5 py-3 text-sm font-bold w-full mb-3 hover:text-black hover:bg-white transition"
                                >
                                    {processing ? "loading.." : "Masuk"}{" "}
                                </button>
                            </div>
                        </form>
                        
                    </div>
                </div>
            </div>
        </>
    );
}

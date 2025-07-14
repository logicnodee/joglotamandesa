import { Head, useForm } from "@inertiajs/react";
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

            <div className="w-full h-screen overflow-hidden bg-white grid lg:grid-cols-2">
                <div className="bg-white py-20 px-8 lg:px-28 rounded-lg shadow-lg">
                    <div className="mt-10">
                        <h1 className="text-3xl font-bold text-black">
                            Login{" "}
                            <span className="block lg:text-xs text-sm font-normal ">
                                Please login to continue
                            </span>
                        </h1>

                        <form onSubmit={submit} className="mt-10 space-y-5">
                            <div className="">
                                <label
                                    htmlFor="username"
                                    value="Username"
                                    className="text-sm font-normal  text-black"
                                >
                                    Please enter your username
                                </label>
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    value={data.username}
                                    autoComplete="off"
                                    isFocused={true}
                                    onChange={(e) =>
                                        setData("username", e.target.value)
                                    }
                                    required
                                    className="w-full mt-2 p-3 border border-base-200 bg-white text-sm font-normal text-black "
                                />
                            </div>
                            <div className="">
                                <label
                                    htmlFor="password"
                                    value="Password"
                                    className="text-sm font-normal  text-black"
                                >
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={data.password}
                                    autoComplete="current-password"
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    required
                                    className="w-full mt-2 p-3 border border-base-200 bg-white text-sm font-normal text-black "
                                />
                            </div>
                            
                            {errors.username && (
                                <p className="text-red-500 mt-4 text-sm font-normal">
                                    {errors.username}
                                </p>
                            )}
                            {errors.password && (
                                <p className="text-red-500 mt-4 text-sm font-normal">
                                    {errors.password}
                                </p>
                            )}

                            <div className="flex flex-col items-end text-end">
                                <button
                                    type="submit"
                                     disabled={processing}
                                    className="bg-black text-white px-5 py-3 lg:text-xs text-sm font-bold  flex items-center gap-2 w-max mb-3 hover:text-black hover:bg-white transition"
                                >
                                    {processing ? "loading.." : "Login"}{" "}
                                    <BiChevronRight />
                                </button>
                            </div>
                        </form>
                        <div className="mt-20 text-center">
                            <p className="lg:text-xs text-sm  font-normal  text-black/50">
                                Copyright @ 2025 Nexiro. All Right Reserved.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="h-full overflow-hidden lg:inline hidden">
                    <img
                        src="https://images.unsplash.com/photo-1556742031-c6961e8560b0?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        className="w-full h-full object-cover"
                        alt=""
                    />
                </div>
            </div>

        </>
    );
}

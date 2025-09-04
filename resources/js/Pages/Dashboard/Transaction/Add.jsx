import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import useSidebarStore from "@/Store/SidebarStore";
import { Head, useForm } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import Products from "./Components/Products";
import MobileFooter from "./Components/MobileFooter";
import clsx from "clsx";
import { BiChevronDown, BiSolidChevronDown } from "react-icons/bi";
import { PiMinusBold, PiPlusBold, PiTrashDuotone } from "react-icons/pi";

const Index = ({ auth, categories }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [cartItems, setCartItems] = useState([]);

    const isSidebarClosed = useSidebarStore((state) => state.isSidebarClosed);

    const [isOpenForm, setIsOpenForm] = useState(false);

    const toggleForm = () => {
        setIsOpenForm(!isOpenForm);
    };

    const { data, setData, post, processing } = useForm({
        nama_pelanggan: "",
        // nomor_meja: "",

        metode_pembayaran: "tunai",
        jenis_pesanan: "dinein",
        items: [],
    });

    useEffect(() => {
        setData("items", cartItems);
    }, [cartItems]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("dashboard.transactions.store"), {
            onSuccess: () => {
                setData("nama_pelanggan", "");
                // setData("nomor_meja", "");
                setData("metode_pembayaran", "");
                setData("jenis_pesanan", "dinein");
                setData("items", []);
            },
        });
    };

    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(number);
    };

    const allProducts = useMemo(() => {
        return categories.flatMap((category) =>
            category.products.map((product) => ({
                ...product,
                category: category.category_name,
            }))
        );
    }, [categories]);

    const filteredProducts = useMemo(() => {
        return allProducts.filter((product) => {
            const matchName = product.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase());
            const matchCategory =
                !selectedCategory || product.category === selectedCategory;
            return matchName && matchCategory;
        });
    }, [searchTerm, selectedCategory, allProducts]);

    const handleAddToCart = (product, temperature = "") => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(
                (item) =>
                    item.id === product.id &&
                    item.note ===
                        (product.is_serving_temperature_on == 0
                            ? temperature
                            : "")
            );

            let updatedCart;

            if (existingItem) {
                updatedCart = prevItems.map((item) =>
                    item.id === product.id &&
                    item.note ===
                        (product.is_serving_temperature_on == 0
                            ? temperature
                            : "")
                        ? {
                              ...item,
                              quantity: item.quantity + 1,
                              total: (item.quantity + 1) * item.total_price,
                          }
                        : item
                );
            } else {
                updatedCart = [
                    ...prevItems,
                    {
                        id: product.id,
                        name: product.name,
                        image: product.image,
                        kategori: product.category?.category_name || "",
                        price: parseFloat(product.price),
                        discount: product.discount || 0,
                        total_price: parseFloat(
                            product.total_price || product.price
                        ),
                        quantity: 1,
                        total: parseFloat(product.total_price || product.price),
                        note:
                            product.is_serving_temperature_on == 0
                                ? temperature
                                : "",
                    },
                ];
            }

            setData("items", updatedCart);
            Swal.fire({
                icon: "success",
                title: "Success",
                text: "Item Ditambahkan",
                toast: true,
                position: "top",
                timer: 3000,
                showConfirmButton: false,
            });

            return updatedCart;
        });
    };

    const increaseQuantity = (productId, note = "") => {
        setCartItems((prevItems) => {
            const updated = prevItems.map((item) =>
                item.id === productId && item.note === note
                    ? {
                          ...item,
                          quantity: item.quantity + 1,
                          total: (item.quantity + 1) * item.total_price,
                      }
                    : item
            );
            setData("items", updated);
            return updated;
        });
    };

    const decreaseQuantity = (productId, note = "") => {
        setCartItems((prevItems) => {
            const updated = prevItems
                .map((item) =>
                    item.id === productId &&
                    item.note === note &&
                    item.quantity > 0
                        ? {
                              ...item,
                              quantity: item.quantity - 1,
                              total: (item.quantity - 1) * item.total_price,
                          }
                        : item
                )
                .filter(
                    (item) =>
                        !(
                            item.id === productId &&
                            item.note === note &&
                            item.quantity <= 1
                        )
                );

            setData("items", updated);
            return updated;
        });
    };
    const removeItem = (productId, note = "") => {
        const updatedCart = cartItems.filter(
            (item) => !(item.id === productId && item.note === note)
        );
        setCartItems(updatedCart);
        setData("items", updatedCart);
    };

    const updateNote = (productId, currentNote, newNote) => {
        setCartItems((prevItems) => {
            const items = [...prevItems];

            const targetItem = items.find(
                (item) => item.id === productId && item.note === currentNote
            );
            if (!targetItem) return prevItems;

            const existingSameNote = items.find(
                (item) =>
                    item.id === productId &&
                    item.note === newNote &&
                    !(item.id === productId && item.note === currentNote)
            );

            let updatedItems = items.filter(
                (item) => !(item.id === productId && item.note === currentNote)
            );

            if (existingSameNote) {
                updatedItems = updatedItems.map((item) =>
                    item.id === productId && item.note === newNote
                        ? {
                              ...item,
                              quantity: item.quantity + targetItem.quantity,
                              total:
                                  (item.quantity + targetItem.quantity) *
                                  item.total_price,
                          }
                        : item
                );
            } else {
                updatedItems.push({
                    ...targetItem,
                    note: newNote,
                });
            }

            setData("items", updatedItems);
            return updatedItems;
        });
    };

    // console.log(cartItems);

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Create new transaction" />

            <form
                onSubmit={handleSubmit}
                className="w-full px-5 pt-5 pb-32 overflow-x-hidden"
            >
                <Products
                    isSidebarClosed={isSidebarClosed}
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    categories={categories}
                    filteredProducts={filteredProducts}
                    handleAddToCart={handleAddToCart}
                    formatRupiah={formatRupiah}
                />

                <MobileFooter
                    toggleForm={toggleForm}
                    cartItems={cartItems}
                    formatRupiah={formatRupiah}
                />

                {/* forms */}
                <div
                    className={clsx(
                        "space-y-2 bg-white transition-all duration-700 md:rounded-none border-l py-4 px-4 bottom-0 left-0 overflow-y-auto md:left-auto right-0 fixed z-[999]",
                        isSidebarClosed
                            ? "md:w-[32vw] lg:w-[27vw]"
                            : "md:w-[30vw] lg:w-[23vw]",
                        isOpenForm
                            ? "md:translate-y-0 top-0 md:top-0"
                            : "top-[100%] md:top-0"
                        // isOpenCustomerDetails && "!hidden"
                    )}
                >
                    <div
                        onClick={toggleForm}
                        className="flex items-center md:hidden fixed right-5 py-2 px-3 justify-center text-blue-700 border border-blue-700 bg-white text-xs font-normal rounded-md "
                    >
                        <BiSolidChevronDown className="w-5 h-5" /> Sembunyikan
                    </div>
                    <div className="">
                        <div>
                            <h2 className="text-xl font-semibold mb-4">
                                Detail Transaksi
                            </h2>

                            <hr />

                            <div className="mt-5">
                                <label
                                    htmlFor="nama_pelanggan"
                                    className="text-sm font-medium mb-1 text-black block"
                                >
                                    Nama
                                </label>
                                <input
                                    autoComplete="off"
                                    type="text"
                                    className="w-full border rounded-md py-2 px-2 text-xs font-normal text-black"
                                    id="nama_pelanggan"
                                    name="nama_pelanggan"
                                    value={data.nama_pelanggan}
                                    onChange={(e) =>
                                        setData(
                                            "nama_pelanggan",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>

                            <div className="mt-2">
                                <div className="text-sm font-medium mb-1 text-black block">
                                    Metode Pembayaran
                                </div>
                                <div className="grid grid-cols-2 text-center gap-2">
                                    {["tunai", "transfer"].map((item) => (
                                        <label
                                            key={item}
                                            className={clsx(
                                                "cursor-pointer px-4 py-2 rounded-md text-xs font-medium border",
                                                data.metode_pembayaran === item
                                                    ? "bg-blue-500 text-white"
                                                    : "bg-white text-black"
                                            )}
                                        >
                                            <input
                                                type="radio"
                                                name="metode_pembayaran"
                                                value={item}
                                                checked={
                                                    data.metode_pembayaran ===
                                                    item
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        "metode_pembayaran",
                                                        e.target.value
                                                    )
                                                }
                                                className="hidden"
                                            />
                                            {item === "tunai"
                                                ? "Tunai"
                                                : "Transfer"}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-2">
                                <div className="text-sm font-medium mb-1 text-black block">
                                    Jenis Pesanan
                                </div>
                                <div className="grid grid-cols-2 text-center gap-2">
                                    {["dinein", "takeaway"].map((item) => (
                                        <label
                                            key={item}
                                            className={clsx(
                                                "cursor-pointer px-4 py-2 rounded-md text-xs font-medium border",
                                                data.jenis_pesanan === item
                                                    ? "bg-blue-500 text-white"
                                                    : "bg-white text-black"
                                            )}
                                        >
                                            <input
                                                type="radio"
                                                name="jenis_pesanan"
                                                value={item}
                                                checked={
                                                    data.jenis_pesanan === item
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        "jenis_pesanan",
                                                        e.target.value
                                                    )
                                                }
                                                className="hidden"
                                            />
                                            {item === "dinein"
                                                ? "Dine in"
                                                : "Take away"}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="mt-5">
                            <div className="mb-5 pb-3 mt-5">
                                <h1 className="text-sm font-bold text-black">
                                    Item Pembelian
                                </h1>
                            </div>

                            {cartItems.map((item, i) => (
                                <div
                                    key={i}
                                    className="flex items-start justify-between mb-3 border-b pb-3 relative"
                                >
                                    <div className="flex items-start gap-2">
                                        <img
                                            src={`/storage/${item.image}`}
                                            className="w-10 h-10 rounded-md"
                                            alt=""
                                        />
                                        <div>
                                            <span className="block text-xs lg:text-sm font-medium lg:font-bold">
                                                {item.name}
                                            </span>
                                            {item.note != "" && (
                                                <div className="flex gap-1.5 mt-1.5">
                                                    {["hot", "iced"].map(
                                                        (noteOption) => (
                                                            <label
                                                                key={noteOption}
                                                                className={clsx(
                                                                    "cursor-pointer px-4 py-1 rounded-md text-xs font-medium border",
                                                                    item.note ===
                                                                        noteOption
                                                                        ? "border-blue-700 text-blue-700"
                                                                        : "border-neutral-200 text-black"
                                                                )}
                                                            >
                                                                <input
                                                                    type="radio"
                                                                    name={`note-${item.id}-${i}`}
                                                                    value={
                                                                        noteOption
                                                                    }
                                                                    checked={
                                                                        item.note ===
                                                                        noteOption
                                                                    }
                                                                    onChange={() =>
                                                                        updateNote(
                                                                            item.id,
                                                                            item.note,
                                                                            noteOption
                                                                        )
                                                                    }
                                                                    className="hidden"
                                                                />
                                                                {noteOption ===
                                                                "hot"
                                                                    ? "Hot"
                                                                    : "Iced"}
                                                            </label>
                                                        )
                                                    )}
                                                </div>
                                            )}
                                            <div className="flex gap-2 items-center">
                                                <div className="flex items-center mt-1.5 border bg-white rounded-md w-max py-1">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            decreaseQuantity(
                                                                item.id,
                                                                (item.note =
                                                                    item.note
                                                                        ? item.note
                                                                        : "")
                                                            )
                                                        }
                                                        className="lg:px-3 px-2 text-black text-sm font-medium"
                                                    >
                                                        <PiMinusBold />
                                                    </button>
                                                    <span className="px-3 lg:text-sm text-xs font-normal">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            increaseQuantity(
                                                                item.id,
                                                                (item.note =
                                                                    item.note
                                                                        ? item.note
                                                                        : "")
                                                            )
                                                        }
                                                        className="lg:px-3 px-2 text-black text-sm font-medium"
                                                    >
                                                        <PiPlusBold />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="self-end">
                                        <span className="block lg:text-sm text-xs font-medium">
                                            {formatRupiah(item.total)}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        className="w-7 h-7 flex items-center absolute top-0 right-0 justify-center text-red-700 order-1 lg:order-2"
                                        onClick={() =>
                                            removeItem(item.id, item.note)
                                        }
                                    >
                                        <PiTrashDuotone />
                                    </button>
                                </div>
                            ))}

                            <div className="mt-5 flex items-center justify-between">
                                <span className="text-sm font-bold text-black">
                                    Total
                                </span>
                                <span className="text-sm font-bold text-black">
                                    {formatRupiah(
                                        cartItems.reduce(
                                            (sum, item) => sum + item.total,
                                            0
                                        )
                                    )}
                                </span>
                            </div>
                        </div>

                        <div className="mt-10">
                            <button
                                type="submit"
                                disabled={processing}
                                className="text-xs font-bold text-white bg-black px-5 py-2 rounded-3xl w-full"
                            >
                                Buat Pesanan
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </AuthenticatedLayout>
    );
};

export default Index;

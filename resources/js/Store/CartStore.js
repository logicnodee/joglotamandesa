// stores/CartStore.js
import { create } from "zustand";
import Swal from "sweetalert2";

export const useCartStore = create((set, get) => ({
    cartItems: [],
    isOpenCustomerDetails: false,

    handleAddToCart: (product, temperature = "") => {
        const { cartItems } = get();

        const note = product.is_serving_temperature_on == 0 ? temperature : "";

        const existingItem = cartItems.find(
            (item) => item.id === product.id && item.note === note
        );

        let updatedCart;

        if (existingItem) {
            updatedCart = cartItems.map((item) =>
                item.id === product.id && item.note === note
                    ? {
                          ...item,
                          quantity: item.quantity + 1,
                          total: (item.quantity + 1) * item.total_price,
                      }
                    : item
            );
        } else {
            updatedCart = [
                ...cartItems,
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
                    note: note,
                },
            ];
        }

        set({ cartItems: updatedCart });

        Swal.fire({
            icon: "success",
            title: "Success",
            text: "Item Ditambahkan",
            toast: true,
            position: "top-right",
            timer: 3000,
            showConfirmButton: false,
        });
    },

    increaseQuantity: (productId, note = "") => {
        const { cartItems } = get();
        const updated = cartItems.map((item) =>
            item.id === productId && item.note === note
                ? {
                      ...item,
                      quantity: item.quantity + 1,
                      total: (item.quantity + 1) * item.total_price,
                  }
                : item
        );
        set({ cartItems: updated });
    },

    decreaseQuantity: (productId, note = "") => {
        const { cartItems } = get();

        const updated = cartItems
            .map((item) => {
                if (item.id === productId && item.note === note) {
                    if (item.quantity > 1) {
                        return {
                            ...item,
                            quantity: item.quantity - 1,
                            total: (item.quantity - 1) * item.total_price,
                        };
                    } else {
                        return null;
                    }
                }
                return item;
            })
            .filter(Boolean);

        set({ cartItems: updated });
    },

    removeItem: (productId, note = "") => {
        const { cartItems } = get();
        const updated = cartItems.filter(
            (item) => !(item.id === productId && item.note === note)
        );
        set({ cartItems: updated });
    },

    updateNote: (productId, currentNote, newNote) => {
        const { cartItems } = get();
        const items = [...cartItems];

        const targetItem = items.find(
            (item) => item.id === productId && item.note === currentNote
        );
        if (!targetItem) return;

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

        set({ cartItems: updatedItems });
    },

    toggleCustomerDetails: () => {
        set((state) => {
            const isOpen = !state.isOpenCustomerDetails;

            if (isOpen) {
                document.body.classList.add("overflow-hidden");
            } else {
                document.body.classList.remove("overflow-hidden");
            }

            return {
                isOpenCustomerDetails: isOpen,
            };
        });
    },

    closeModal: () => {
        document.body.classList.remove("overflow-hidden");
        set({ isOpenCustomerDetails: false });
    },
}));

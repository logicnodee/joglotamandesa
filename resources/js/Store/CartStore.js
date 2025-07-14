// stores/CartStore.js
import { create } from "zustand";
import Swal from "sweetalert2";

export const useCartStore = create((set, get) => ({
    cartItems: [],
    isOpenCustomerDetails: false,

    // Tambah ke keranjang
    handleAddToCart: (product) => {
        const { cartItems } = get();
        const existingItem = cartItems.find((item) => item.id === product.id);

        let updatedCart;

        if (existingItem) {
            updatedCart = cartItems.map((item) =>
                item.id === product.id
                    ? {
                          ...item,
                          quantity: item.quantity + 1,
                          total:
                              (item.quantity + 1) *
                              (product.total_price || product.price),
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

    increaseQuantity: (productId) => {
        const { cartItems } = get();
        const updated = cartItems.map((item) =>
            item.id === productId
                ? {
                      ...item,
                      quantity: item.quantity + 1,
                      total: (item.quantity + 1) * item.total_price,
                  }
                : item
        );
        set({ cartItems: updated });
    },

    decreaseQuantity: (productId) => {
        const { cartItems } = get();
        const updated = cartItems
            .map((item) =>
                item.id === productId && item.quantity > 1
                    ? {
                          ...item,
                          quantity: item.quantity - 1,
                          total: (item.quantity - 1) * item.total_price,
                      }
                    : item
            )
            .filter((item) => item.quantity > 0);
        set({ cartItems: updated });
    },

    removeItem: (id) => {
        const { cartItems } = get();
        const updated = cartItems.filter((item) => item.id !== id);
        set({ cartItems: updated });
    },

    toggleCustomerDetails: () =>
        set((state) => ({
            isOpenCustomerDetails: !state.isOpenCustomerDetails,
        })),
    closeModal: () => set({ isOpenCustomerDetails: false }),
}));

// stores/CartStore.js
import { create } from "zustand";
import Swal from "sweetalert2";

const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  iconColor: "blue",
  showConfirmButton: false,
  showCloseButton: true,
  timer: 3000,
  timerProgressBar: true,
  customClass: {
    popup: "rounded-lg shadow-md bg-white px-3 py-3 flex items-center",
    title: "text-sm font-medium text-blue-700 ml-2",
    htmlContainer: "!text-xs font-normal text-gray-700",
    closeButton: "text-gray-400 hover:text-gray-600",
  },
  didOpen: (toast) => {
    toast.addEventListener("mouseenter", Swal.stopTimer);
    toast.addEventListener("mouseleave", Swal.resumeTimer);
  },
});

const arraysEqual = (a = [], b = []) => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
};

export const useCartStore = create((set, get) => ({
  cartItems: [],
  selectedProduct: null,
  isProductModalOpen: false,
  isOpenCustomerDetails: false,

  openProductModal: (product) => set({ selectedProduct: product, isProductModalOpen: true }),
  closeProductModal: () => set({ selectedProduct: null, isProductModalOpen: false }),

  // product : full product object from backend
  // options: { note: "", extraId: null }
  handleAddToCart: (product, options = {}) => {
    const { note = "", extraId = null } = options;
    const cartItems = get().cartItems.slice();

    // build extras array for the cart line (only one extra allowed per your requirement)
    const extras = [];
    if (Array.isArray(product.extras) && extraId) {
      const ex = product.extras.find((e) => e.id === extraId);
      if (ex) extras.push({ ...ex, selected: true });
    }

    const extrasIds = extras.map((e) => e.id).sort();

    // find existing line with same product, same note, same extras
    const existing = cartItems.find(
      (it) =>
        it.id === product.id &&
        it.note === note &&
        arraysEqual((it.extras || []).map((x) => x.id).sort(), extrasIds)
    );

    if (existing) {
      const updated = cartItems.map((it) =>
        it.uid === existing.uid
          ? {
              ...it,
              quantity: it.quantity + 1,
              total: (it.quantity + 1) * it.total_price,
            }
          : it
      );
      set({ cartItems: updated });
    } else {
      // make uid so we can target this line later
      const uid = `${product.id}-${note || "n"}-${extrasIds.join("-")}-${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;

      const newItem = {
        uid,
        id: product.id, // product id (keperluan compatibility)
        name: product.name,
        image: product.image,
        kategori: product.category?.category_name || "",
        price: parseFloat(product.price),
        discount: product.discount || 0,
        total_price: parseFloat(product.total_price ?? product.price),
        quantity: 1,
        total: parseFloat(product.total_price ?? product.price),
        note,
        is_serving_temperature_on: product.is_serving_temperature_on,
        is_extra_active: product.is_extra_active,
        extras,
      };

      set({ cartItems: [...cartItems, newItem] });
    }

    Toast.fire({
      icon: "success",
      title: "Berhasil",
      text: "Item berhasil ditambahkan",
    });
  },

  // update a cart line by uid; merges if needed when changing combos
  updateCartItem: (uid, updates = {}) => {
    const { cartItems } = get();
    const items = cartItems.slice();
    const idx = items.findIndex((it) => it.uid === uid);
    if (idx === -1) return;

    const original = items[idx];
    const updatedItem = { ...original, ...updates };

    // normalize extras -> ensure it's an array of extras objects (if caller sends extras)
    if (updates.extras) {
      updatedItem.extras = updates.extras.map((e) => ({ ...e }));
    }

    // try to find other line to merge with:
    const targetIndex = items.findIndex(
      (it) =>
        it.uid !== uid &&
        it.id === updatedItem.id &&
        it.note === updatedItem.note &&
        arraysEqual((it.extras || []).map((x) => x.id).sort(), (updatedItem.extras || []).map((x) => x.id).sort())
    );

    if (targetIndex !== -1) {
      // merge quantities into target
      const target = items[targetIndex];
      const merged = {
        ...target,
        quantity: target.quantity + updatedItem.quantity,
        total: (target.quantity + updatedItem.quantity) * target.total_price,
      };
      // remove original, replace target
      const filtered = items.filter((it) => it.uid !== uid && it.uid !== target.uid);
      filtered.splice(targetIndex, 0, merged);
      set({ cartItems: filtered });
    } else {
      // replace item
      items[idx] = {
        ...updatedItem,
        total: (updatedItem.quantity ?? 1) * updatedItem.total_price,
      };
      set({ cartItems: items });
    }
  },

  increaseQuantity: (uid) => {
    const { cartItems } = get();
    const updated = cartItems.map((it) =>
      it.uid === uid
        ? { ...it, quantity: it.quantity + 1, total: (it.quantity + 1) * it.total_price }
        : it
    );
    set({ cartItems: updated });
  },

  decreaseQuantity: (uid) => {
    const { cartItems } = get();
    const updated = cartItems
      .map((it) =>
        it.uid === uid
          ? { ...it, quantity: Math.max(0, it.quantity - 1), total: Math.max(0, it.quantity - 1) * it.total_price }
          : it
      )
      .filter((it) => it.quantity > 0);
    set({ cartItems: updated });
  },

  removeItem: (uid) => {
    const { cartItems } = get();
    set({ cartItems: cartItems.filter((it) => it.uid !== uid) });
  },

  // select a single extra for a specific cart line (uid)
  selectExtra: (uid, extraId) => {
    const { cartItems } = get();
    const updated = cartItems.map((it) => {
      if (it.uid !== uid) return it;
      // only one selected
      const extras = (it.extras || []).map((ex) => ({ ...ex, selected: ex.id === extraId }));
      // update total if extras affect price — currently extras don't affect price in your model
      return { ...it, extras };
    });
    set({ cartItems: updated });
  },

  // helpers modal/checkout UI
  toggleCustomerDetails: () =>
    set((state) => {
      const isOpen = !state.isOpenCustomerDetails;
      if (isOpen) document.body.classList.add("overflow-hidden");
      else document.body.classList.remove("overflow-hidden");
      return { isOpenCustomerDetails: isOpen };
    }),

  closeModal: () => {
    document.body.classList.remove("overflow-hidden");
    set({ isOpenCustomerDetails: false });
  },
}));

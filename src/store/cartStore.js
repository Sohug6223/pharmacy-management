import { defineStore } from "pinia";

const saved = JSON.parse(localStorage.getItem("cartProducts") || "{}");

export const useCartStore = defineStore("cart", {
  state: () => ({
    products: saved
  }),
  getters: {
    cartItems(state) {
      return Object.values(state.products);
    },
    totalPrice(state) {
      return Object.values(state.products).reduce((total, item) => {
        return total + item.price * item.quantity;
      }, 0);
    }
  },
  actions: {
    add(payload) {
      const id = payload._id;
      if (this.products[id]) {
        this.products[id].quantity += payload.quantity || 1;
      } else {
        this.products[id] = { ...payload, quantity: payload.quantity || 1 };
      }
      this.save();
    },
    remove(id) {
      delete this.products[id];
      this.save();
    },
    updateQuantity(id, qty) {
      if (this.products[id]) {
        this.products[id].quantity = qty;
        if (qty <= 0) this.remove(id);
        else this.save();
      }
    },
    clearCart() {
      this.products = {};
      localStorage.removeItem("cartProducts");
    },
    save() {
      localStorage.setItem("cartProducts", JSON.stringify(this.products));
    }
  }
});
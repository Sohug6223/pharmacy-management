<template>
  <div class="the-cart">
    <div class="the-cart__heading">Cart Items ({{ cartItems.length }})</div>

    <div v-if="cartItems.length === 0" class="text-center py-10 text-gray-500">
      <p>Your cart is empty</p>
    </div>

    <table v-else>
      <thead>
        <tr>
          <th>Item</th>
          <th>Weight</th>
          <th>Price</th>
          <th>Qty</th>
          <th>Total</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in cartItems" :key="item._id">
          <td>{{ item.name }}</td>
          <td>{{ item.weight }}</td>
          <td>{{ item.price }}tk</td>
          <td>
            <input 
              class="qty-input" 
              type="number" 
              :value="item.quantity" 
              @input="updateQuantity(item._id, $event.target.valueAsNumber)"
              min="1"
            />
          </td>
          <td class="text-right">{{ item.price * item.quantity }}tk</td>
          <td>
            <img 
              src="/img/trash.png" 
              class="action-icon action-icon--delete-small" 
              @click="removeFromCart(item._id)" 
            />
          </td>
        </tr>

        <tr>
          <td colspan="6" class="text-right">
            <hr />
            <strong class="text-xl">Grand Total: {{ totalPrice }}tk</strong>
          </td>
        </tr>
      </tbody>
    </table>

    <TheButton
      class="w-100 mt-4"
      v-if="cartItems.length > 0 && !enteringCustomerInfo"
      @click="enteringCustomerInfo = true"
    >
      Checkout
    </TheButton>

    <div v-if="enteringCustomerInfo" class="mt-4">
      <label class="block">Customer Name</label>
      <input type="text" placeholder="Enter customer name" v-model="customer" class="w-100" />
      <label class="block mt-4">Customer Phone</label>
      <input type="text" placeholder="Enter customer phone" v-model="phone" class="w-100" />
      <TheButton class="w-100 mt-4" @click="confirmNow" :loading="confirming">
        Confirm Order
      </TheButton>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from "pinia";
import { useCartStore } from "../store/cartStore";
import TheButton from "./TheButton.vue";
import privateService from "../service/privateService";
import { showErrorMessage, showSuccessMessage } from "../utils/functions";

export default {
  data: () => ({
    phone: "",
    customer: "",
    enteringCustomerInfo: false,
    confirming: false
  }),
  computed: {
    ...mapState(useCartStore, {
      cartItems: "cartItems", 
      totalPrice: "totalPrice"
    })
  },
  methods: {
    ...mapActions(useCartStore, {
      removeFromCart: "remove",
      clearCart: "clearCart",
      updateQuantity: "updateQuantity"
    }),
    confirmNow() {
      if (!this.customer.trim() || !this.phone.trim()) {
        showErrorMessage("Customer name and phone required!");
        return;
      }

      this.confirming = true;

      privateService.sellDrug({
        customer: this.customer,
        phone: this.phone,
        cartItems: this.cartItems 
      })
      .then(res => {
        showSuccessMessage(res);
        this.clearCart();
        this.enteringCustomerInfo = false;
        this.customer = "";
        this.phone = "";
        this.$router.push("/dashboard/selling-history");
      })
      .catch(showErrorMessage)
      .finally(() => this.confirming = false);
    }
  },
  components: { TheButton }
};
</script>

<style scoped>
.the-cart {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 11px 22px;
}

.the-cart__heading {
  font-size: 25px;
  font-weight: bold;
  border-bottom: 1px solid #ddd;
  padding-bottom: 10px;
}

.qty-input {
  width: 60px;
  padding: 6px;
  text-align: center;
}

.text-xl {
  font-size: 20px;
}
</style>
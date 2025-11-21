<template>
  <div>
    <div class="d-flex jc-between ai-center mb-4">
      <h2>All Drugs</h2>
      <TheButton @click="addModal = true">Add New Drug</TheButton>
    </div>

    <div class="text-center py-10" v-if="gettingDrugs">
      <img src="/img/spinner.gif" alt="Loading" style="width: 60px;" />
      <p class="mt-3">Loading drugs...</p>
    </div>

    <table class="drugs-table" v-else>
      <thead>
        <tr>
          <th>Name</th>
          <th>Weight</th>
          <th>Type</th>
          <th>Vendor</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Add to Cart</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="drug in drugs" :key="drug._id">
          <td><strong>{{ drug.name }}</strong></td>
          <td>{{ drug.weight }}</td>
          <td>{{ drug.type }}</td>
          <td>{{ drug.vendor }}</td>
          <td>{{ drug.price }}tk</td>
          <td :class="{ 'text-red': drug.quantity < 20 }">
            {{ drug.quantity }} <small v-if="drug.quantity < 20">(Low)</small>
          </td>
          <td>
            <TheButton 
              size="sm" 
              @click="addToCart(drug)" 
              :disabled="drug.quantity === 0"
            >
              <span v-if="drug.quantity > 0">Add</span>
              <span v-else>Out</span>
            </TheButton>
          </td>
          <td>
            <img src="/img/edit.png" class="action-icon" @click="openEditModal(drug)" />
            <img src="/img/trash.png" class="action-icon action-icon--delete ml-2" @click="openDeleteModal(drug)" />
          </td>
        </tr>
      </tbody>
    </table>

   <TheModal v-model="addModal" heading="Add new vendor">
    <form @submit.prevent="addNew">
      <label class="block">Select Drug Type</label>
      <div class="mt-2">
        <label>
          <input
            type="radio"
            name="drugtype"
            value="Tab"
            v-model="newDrug.type"
          />
          Tab
        </label>

        <label class="ml-2">
          <input
            type="radio"
            name="drugtype"
            value="Capsule"
            v-model="newDrug.type"
          />
          Capsule
        </label>

        <label class="ml-2">
          <input
            type="radio"
            name="drugtype"
            value="Syrup"
            v-model="newDrug.type"
          />
          Syrup
        </label>

        <label class="ml-2">
          <input
            type="radio"
            name="drugtype"
            value="Suppository"
            v-model="newDrug.type"
          />
          Suppository
        </label>
      </div>

      <label class="block mt-3">Drug Name</label>
      <input
        type="text"
        placeholder="Drug Name"
        class="mt-1 w-100"
        v-model="newDrug.name"
      />

      <label class="block mt-3">Weight</label>
      <input
        type="text"
        placeholder="weight in mg"
        class="mt-1 w-100"
        v-model="newDrug.weight"
      />

      <label class="block mt-3">Vendor</label>
      <select v-model="newDrug.vendor">
        <option value="">Select One</option>
        <option
          v-for="vendor in vendors"
          :key="vendor.name"
          :value="vendor.name"
        >
          {{ vendor.name }}
        </option>
      </select>

      <label class="block mt-3">Price</label>
      <input
        type="text"
        placeholder="Pack Price"
        class="mt-1 w-100"
        v-model="newDrug.price"
      />

      <label class="block mt-3">Quantity</label>
      <input
        type="number"
        placeholder="Enter Quantity"
        class="mt-1 w-100"
        v-model="newDrug.quantity"
      />

      <the-button :loading="adding" class="w-100 mt-4"> Add </the-button>
    </form>
  </TheModal>

  <TheModal v-model="editModal" heading="Edit vendor">
    <form @submit.prevent="editDrug">
      <label class="block">Select Drug Type</label>
      <div class="mt-2">
        <label>
          <input
            type="radio"
            name="drugtype"
            value="Tab"
            v-model="selectedDrug.type"
          />
          Tab
        </label>

        <label class="ml-2">
          <input
            type="radio"
            name="drugtype"
            value="Capsule"
            v-model="selectedDrug.type"
          />
          Capsule
        </label>

        <label class="ml-2">
          <input
            type="radio"
            name="drugtype"
            value="Syrup"
            v-model="selectedDrug.type"
          />
          Syrup
        </label>

        <label class="ml-2">
          <input
            type="radio"
            name="drugtype"
            value="Suppository"
            v-model="selectedDrug.type"
          />
          Suppository
        </label>
      </div>

      <label class="block mt-3">Drug Name</label>
      <input
        type="text"
        placeholder="Drug Name"
        class="mt-1 w-100"
        v-model="selectedDrug.name"
      />

      <label class="block mt-3">Weight</label>
      <input
        type="text"
        placeholder="weight in mg"
        class="mt-1 w-100"
        v-model="selectedDrug.weight"
      />

      <label class="block mt-3">Vendor</label>
      <select v-model="selectedDrug.vendor">
        <option value="">Select One</option>
        <option
          v-for="vendor in vendors"
          :key="vendor.name"
          :value="vendor.name"
        >
          {{ vendor.name }}
        </option>
      </select>

      <label class="block mt-3">Price</label>
      <input
        type="text"
        placeholder="Pack Price"
        class="mt-1 w-100"
        v-model="selectedDrug.price"
      />

      <label class="block mt-3">Quantity</label>
      <input
        type="number"
        placeholder="Enter Quantity"
        class="mt-1 w-100"
        v-model="selectedDrug.quantity"
      />

      <the-button :loading="editing" class="w-100 mt-4">
        Save Changes
      </the-button>
    </form>
  </TheModal>

  <TheModal v-model="deleteModal" heading="Are you sure?">
    <p>
      Do you really want to delete
      <strong>{{ selectedDrug.name }}</strong>
    </p>

    <TheButton class="mt-4" @click="deleteDrug" :loading="deleting">
      Yes
    </TheButton>
    <TheButton class="ml-4" color="gray" @click="deleteModal = false">
      No
    </TheButton>
  </TheModal>
  </div>
</template>

<script>
import TheButton from "../../components/TheButton.vue";
import TheModal from "../../components/TheModal.vue";
import { showErrorMessage, showSuccessMessage } from "../../utils/functions";
import privateService from "../../service/privateService";
import { useCartStore } from "../../store/cartStore";
import { mapActions } from "pinia";

export default {
  data: () => ({
    addModal: false,
    editModal: false,
    deleteModal: false,
    gettingDrugs: true,
    drugs: [],
    vendors: [],
    newDrug: { name: "", weight: "", type: "Tab", vendor: "", price: "", quantity: "" },
    selectedDrug: {}
  }),
  components: { TheButton, TheModal },
  setup() {
    const cartStore = useCartStore();
    return { cartStore };
  },
  methods: {
    ...mapActions(useCartStore, ["add"]),

    getAllDrugs() {
      this.gettingDrugs = true;
      privateService.getDrugs()
        .then(res => this.drugs = res.data)
        .finally(() => this.gettingDrugs = false);
    },
    getAllVendors() {
      privateService.getVendors().then(res => this.vendors = res.data);
    },

    addToCart(drug) {
      if (drug.quantity <= 0) {
        showErrorMessage("This drug is out of stock!");
        return;
      }
      this.add({ ...drug, quantity: 1 });
      showSuccessMessage({ data: { message: `${drug.name} added to cart!` } });
    },

    openEditModal(drug) {
      this.selectedDrug = { ...drug };
      this.editModal = true;
    },
    openDeleteModal(drug) {
      this.selectedDrug = drug;
      this.deleteModal = true;
    },
    addNew() {
      // console.log(localStorage.getItem("accessToken"));
      this.adding = true;
      privateService
        .addDrug(this.newDrug)
        .then((res) => {
          showSuccessMessage(res);
          this.addModal = false;
          this.resetForm();
          this.getAllDrugs();
        })
        .catch((err) => {
          showErrorMessage(err);
        })
        .finally(() => {
          this.adding = false;
        });
    },
    deleteDrug() {
      this.deleting = true;
      privateService
        .deleteDrug(this.selectedDrug._id)
        .then((res) => {
          showSuccessMessage(res);
          this.deleteModal = false;
          this.getAllDrugs();
        })
        .catch((err) => {
          showErrorMessage(res);
        })
        .finally(() => {
          this.deleting = false;
        });
    },
    editDrug() {
      this.editing = true;
      privateService
        .editDrug(this.selectedDrug)
        .then((res) => {
          showSuccessMessage(res);
          this.editModal = false;
        })
        .catch((err) => {
          showErrorMessage(err);
        })
        .finally(() => {
          this.editing = false;
        });
    }

    
  },

  mounted() {
    this.getAllDrugs();
    this.getAllVendors();
  }
};
</script>

<style scoped>
.drugs-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

.drugs-table th {
  background: var(--brand-color, #751481);
  color: white;
  padding: 16px 12px;
  text-align: left;
  font-weight: bold;
}

.drugs-table td {
  padding: 16px 12px;
  border-bottom: 1px solid #eee;
}

.drugs-table tr:hover {
  background-color: #f8f5ff;
}

.text-red {
  color: #e74c3c;
  font-weight: bold;
}

.action-icon {
  width: 20px;
  cursor: pointer;
  opacity: 0.7;
  transition: 0.2s;
}

.action-icon:hover {
  opacity: 1;
  transform: scale(1.2);
}

.ml-2 { margin-left: 8px; }
</style>

 



 











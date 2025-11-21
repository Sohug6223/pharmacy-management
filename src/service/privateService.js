let mockVendors = [
  { _id: "1", name: "Square Pharma", description: "Leading pharmaceutical company" },
  { _id: "2", name: "Beximco Pharma", description: "Largest exporter" },
  { _id: "3", name: "Incepta Pharma", description: "Innovative medicines" }
];

let mockDrugs = [
  { _id: "1", name: "Napa", weight: "500mg", type: "Tab", vendor: "Beximco Pharma", price: 5, quantity: 100 },
  { _id: "2", name: "Ace", weight: "60ml", type: "Syrup", vendor: "Square Pharma", price: 35, quantity: 70 },
  { _id: "3", name: "Seclo", weight: "20mg", type: "Capsule", vendor: "Square Pharma", price: 8, quantity: 150 },
  { _id: "4", name: "Ace", weight: "125mg", type: "Suppository", vendor: "Square Pharma", price: 6, quantity: 80 }
];

let mockHistory = [
  {
    _id: "1001",
    customer: "Sohug",
    phone: "01887374177",
    cartItems: [
      { name: "Napa", weight: "500mg", price: 5, quantity: 10 },
      { name: "Ace", weight: "500mg", price: 3, quantity: 20 }
    ]
  },
  {
    _id: "1002",
    customer: "Karim",
    phone: "01912345678",
    cartItems: [
      { name: "Seclo", weight: "20mg", price: 8, quantity: 5 }
    ]
  }
];

export default {
  // Vendors
  getVendors() {
    return Promise.resolve({ data: mockVendors });
  },
  addVendor(payload) {
    const newVendor = { ...payload, _id: Date.now().toString() };
    mockVendors.push(newVendor);
    return Promise.resolve({ data: { message: "Vendor added successfully!" } });
  },
  editVendor(payload) {
    const index = mockVendors.findIndex(v => v._id === payload._id);
    if (index !== -1) mockVendors[index] = payload;
    return Promise.resolve({ data: { message: "Vendor updated!" } });
  },
  deleteVendor(id) {
    mockVendors = mockVendors.filter(v => v._id !== id);
    return Promise.resolve({ data: { message: "Vendor deleted!" } });
  },

  // Drugs
  getDrugs() {
    return Promise.resolve({ data: mockDrugs });
  },
  addDrug(payload) {
    const newDrug = { ...payload, _id: Date.now().toString() };
    mockDrugs.push(newDrug);
    return Promise.resolve({ data: { message: "Drug added successfully!" } });
  },
  editDrug(payload) {
    const index = mockDrugs.findIndex(d => d._id === payload._id);
    if (index !== -1) mockDrugs[index] = payload;
    return Promise.resolve({ data: { message: "Drug updated!" } });
  },
  deleteDrug(id) {
    mockDrugs = mockDrugs.filter(d => d._id !== id);
    return Promise.resolve({ data: { message: "Drug deleted!" } });
  },
  searchDrug() {
    return Promise.resolve({ data: mockDrugs });
  },

  // Sell / Checkout
  sellDrug(payload) {
    const newOrder = {
      _id: Date.now().toString(),
      customer: payload.customer || "Walk-in Customer",
      phone: payload.phone || "N/A",
      cartItems: payload.cartItems.map(item => ({
        _id: item._id,
        name: item.name,
        weight: item.weight,
        price: item.price,
        quantity: item.quantity
      })),
      createdAt: new Date().toLocaleString()
    };

    
    mockHistory.unshift(newOrder);

    return Promise.resolve({ 
      data: { 
        message: "Order confirmed & added to history!" 
      } 
    });
  },

  getHistory() {
    return Promise.resolve({ data: mockHistory });
  },

  deleteHistory(id) {
    mockHistory = mockHistory.filter(order => order._id !== id);
    return Promise.resolve({ data: { message: "Order deleted from history!" } });
  },

  // Overview
  getOverview() {
    return Promise.resolve({
      data: {
        totalVendors: mockVendors.length,
        totalDrugs: mockDrugs.length,
        totalSells: mockHistory.length,
        thisWeekStat: [
          { name: "Mon", sells: 1200 },
          { name: "Tue", sells: 1900 },
          { name: "Wed", sells: 1500 },
          { name: "Thu", sells: 2800 },
          { name: "Fri", sells: 3200 },
          { name: "Sat", sells: 2700 },
          { name: "Sun", sells: 2200 }
        ]
      }
    });
  },

  // Settings
  getAccountSettings() {
    return Promise.resolve({ data: { fullName: "Sohug Mia", email: "sohugmia1234@gmail.com", phone: "01887374177" } });
  },
  updateAccountSettings() {
    return Promise.resolve({ data: { message: "Account settings saved!" } });
  },
  getWebsiteSettings() {
    return Promise.resolve({ data: { shopName: "Rahman Pharmacy", address: "Dhaka, Bangladesh" } });
  },
  updateWebsiteSettings() {
    return Promise.resolve({ data: { message: "Website settings saved!" } });
  }
};
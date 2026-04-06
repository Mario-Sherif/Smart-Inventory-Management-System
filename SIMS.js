const products = [
  {
    id: 1,
    name: "Laptop Pro 15",
    category: "Electronics",
    price: 32000,
    quantity: 8,
  },
  {
    id: 2,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 750,
    quantity: 30,
  },
  {
    id: 3,
    name: "Office Chair",
    category: "Furniture",
    price: 4200,
    quantity: 12,
  },
  {
    id: 4,
    name: "Standing Desk",
    category: "Furniture",
    price: 9800,
    quantity: 6,
  },
  {
    id: 5,
    name: "USB-C Cable",
    category: "Electronics",
    price: 250,
    quantity: 60,
  },
];

// 1) Data Retrieval (Find)
const getProductById = (id) => {
  return products.find((product) => product.id === id);
};

// 2) Category Filtering (Filter)
const getProductsByCategory = (categoryName) => {
  return products.filter((product) => product.category === categoryName);
};

// 3) Dynamic Discount System (Map & If)
const applyDiscount = () => {
  return products.map((product) => {
    if (product.price > 1000) {
      return {
        ...product,
        price: Number((product.price * 0.9).toFixed(2)),
      };
    }

    return { ...product };
  });
};

// 4) Stock Verification (Logic & Comparison)
function isStockAvailable(id, requiredQuantity) {
  const selectedProduct = getProductById(id);
  if (!selectedProduct) return false;
  return selectedProduct.quantity >= requiredQuantity;
}

// 5) Inventory Valuation (Loops & Math)
function calculateTotalValue() {
  let totalWarehouseValue = 0;

  products.forEach((product) => {
    totalWarehouseValue += product.price * product.quantity;
  });

  return totalWarehouseValue;
}

// ===== Testing =====
const myProduct = getProductById(3);
console.log(`Product Found:`, myProduct);

const furnitureProducts = getProductsByCategory("Furniture");
console.log(`Furniture Products:`, furnitureProducts);

const discountList = applyDiscount();
console.log(`Discounted Prices:`, discountList);

const stockCheck = isStockAvailable(2, 10);
console.log(`Is Stock Available for Product 2 (10 units): ${stockCheck}`);

const totalValue = calculateTotalValue();
console.log(`Total Inventory Value: ${totalValue} EGP`);

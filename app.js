
const products = [
    { id: 1, name: "Laptop", price: 150000, stock: 20 },
    { id: 2, name: "Mouse", price: 2500, stock: 40 },
    { id: 3, name: "Keyboard", price: 5000, stock: 5 }
];

function getProducts() {
    return products;
}

console.log("StockFlow initialized");
console.log(getProducts());

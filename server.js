const express = require("express");
const app = express();

app.use(express.json());

let products = [
  { id: 1, product: "Laptop", price: 1200 },
  { id: 2, product: "Phone", price: 800 }
];

// Get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Get single product
app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json(product);
});

// Create product
app.post("/api/products", (req, res) => {
  const { product, price } = req.body;

  if (!product || !price) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const newProduct = {
    id: products.length + 1,
    product,
    price
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Update product
app.put("/api/products/:id", (req, res) => {
  const productItem = products.find(p => p.id == req.params.id);
  if (!productItem) return res.status(404).json({ message: "Not found" });

  const { product, price } = req.body;

  if (product) productItem.product = product;
  if (price) productItem.price = price;

  res.json(productItem);
});

// Delete product
app.delete("/api/products/:id", (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Not found" });

  products.splice(index, 1);
  res.json({ message: "Deleted successfully" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
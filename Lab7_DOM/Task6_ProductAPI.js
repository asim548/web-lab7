const express = require("express");

const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Laptop", price: 900 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keyboard", price: 50 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).send("Product not found");
  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Task6 server running on http://localhost:${PORT}`);
  console.log("Routes:");
  console.log("  GET /products");
  console.log("  GET /products/:id");
});


const express = require('express');const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/MyStore')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB error:', err));
const Product = require('./product');

const app = express();
const port = 30045;

app.use(express.json());


// GET all products
app.get('/api/products', async (req, res) => {
  const allProducts = await Product.find();
  res.json(allProducts);
});

// GET one product by id
app.get('/api/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// CREATE new product
app.post('/api/products', async (req, res) => {
  const { name, price, description, size, color, quantity } = req.body;
  if (!name || !price) {
    return res.status(400).json({ message: "Name and price are required" });
  }
  const newProduct = await Product.create({
    name,
    price,
    description,
    size,
    color,
    quantity
  });
  res.status(201).json(newProduct);
});
// UPDATE product
app.put('/api/products/:id', async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// DELETE product
app.delete('/api/products/:id', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Product deleted" });
});
// PASTE YOUR NEW ENDPOINT HERE 👇

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello, I am Dominion.Dev!' });
});


app.listen(port, () => {
  console.log(`API running at http://localhost:${port}`);
});
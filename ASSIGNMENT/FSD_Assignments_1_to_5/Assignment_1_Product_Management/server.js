const express = require('express');
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 55000, quantity: 8 },
  { id: 2, name: 'Notebook', category: 'Stationery', price: 80, quantity: 50 },
  { id: 3, name: 'Headphones', category: 'Electronics', price: 1500, quantity: 20 }
];
let nextId = 4;

// GET: Display all products
app.get('/products', (req, res) => res.json(products));

// GET: Display one product by ID
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product ID not found' });
  res.json(product);
});

// POST: Add a product
app.post('/products', (req, res) => {
  const { name, category, price, quantity } = req.body;
  if (!name || !category || price == null || quantity == null) {
    return res.status(400).json({ message: 'name, category, price and quantity are required' });
  }
  const product = { id: nextId++, name, category, price: Number(price), quantity: Number(quantity) };
  products.push(product);
  res.status(201).json({ message: 'Product added successfully', product });
});

// PUT: Update a product
app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product ID not found' });
  const { name, category, price, quantity } = req.body;
  if (name !== undefined) product.name = name;
  if (category !== undefined) product.category = category;
  if (price !== undefined) product.price = Number(price);
  if (quantity !== undefined) product.quantity = Number(quantity);
  res.json({ message: 'Product updated successfully', product });
});

// DELETE: Remove a product
app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Product ID not found' });
  const deleted = products.splice(index, 1)[0];
  res.json({ message: 'Product deleted successfully', product: deleted });
});

// GET: Filter by category
app.get('/products/category/:category', (req, res) => {
  const result = products.filter(p =>
    p.category.toLowerCase() === req.params.category.toLowerCase()
  );
  if (result.length === 0) {
    return res.status(404).json({ message: `No products found in category: ${req.params.category}` });
  }
  res.json(result);
});

app.listen(3001, () => console.log('Assignment 1 API: http://localhost:3001'));

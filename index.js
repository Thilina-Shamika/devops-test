// index.js
const express = require("express");

const app = express();
app.use(express.json()); // lets you read req.body

// In-memory "database"
let customers = [
  { id: 1, name: "Alice", email: "alice@example.com", phone: "0771234567" },
  { id: 2, name: "Bob", email: "bob@example.com", phone: "0777654321" },
];

let nextId = 3;

// Health check
app.get("/", (req, res) => {
  res.json({ ok: true, message: "Express API running" });
});

// GET all customers
app.get("/customers", (req, res) => {
  res.json({ count: customers.length, data: customers });
});

// GET one customer by id
app.get("/customers/:id", (req, res) => {
  const id = Number(req.params.id);
  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return res.status(404).json({ message: "Customer not found" });
  }

  res.json(customer);
});

// POST create customer
app.post("/customers", (req, res) => {
  const { name, email, phone } = req.body;

  if (!name) {
    return res.status(400).json({ message: "name is required" });
  }

  const newCustomer = {
    id: nextId++,
    name,
    email: email ?? "",
    phone: phone ?? "",
  };

  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

// PUT update customer (replace fields you send)
app.put("/customers/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = customers.findIndex((c) => c.id === id);

  if (idx === -1) {
    return res.status(404).json({ message: "Customer not found" });
  }

  const { name, email, phone } = req.body;

  if (name !== undefined && name === "") {
    return res.status(400).json({ message: "name cannot be empty" });
  }

  customers[idx] = {
    ...customers[idx],
    ...(name !== undefined ? { name } : {}),
    ...(email !== undefined ? { email } : {}),
    ...(phone !== undefined ? { phone } : {}),
  };

  res.json(customers[idx]);
});

// DELETE customer
app.delete("/customers/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = customers.some((c) => c.id === id);

  if (!exists) {
    return res.status(404).json({ message: "Customer not found" });
  }

  customers = customers.filter((c) => c.id !== id);
  res.status(204).send();
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});

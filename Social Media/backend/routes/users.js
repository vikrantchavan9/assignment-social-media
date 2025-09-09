import express from "express";
const router = express.Router();

// Mock users (replace with DB later)
let users = [
  { id: 1, name: "Alice", email: "alice@mail.com" },
  { id: 2, name: "Bob", email: "bob@mail.com" },
];

// Get all users
router.get("/", (req, res) => res.json(users));

// Get user by ID
router.get("/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  user ? res.json(user) : res.status(404).json({ msg: "User not found" });
});

// Create user
router.post("/", (req, res) => {
  const newUser = { id: users.length + 1, ...req.body };
  users.push(newUser);
  res.json(newUser);
});

// Update user
router.put("/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ msg: "User not found" });
  Object.assign(user, req.body);
  res.json(user);
});

// Delete user
router.delete("/:id", (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.json({ msg: "User deleted" });
});

export default router;

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Dummy database
let users = [
  { id: 1, name: "Manish", age: 25, role: "Developer" }
];


// ✅ GET (View Profile)
app.get('/api/user/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});


// ✅ POST (Create User)
app.post('/api/user', (req, res) => {
  const newUser = { id: Date.now(), ...req.body };
  users.push(newUser);
  res.status(201).json(newUser);
});


// ✅ PUT (Update Full Profile)
app.put('/api/user/:id', (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);

  if (index === -1) return res.status(404).json({ message: "User not found" });

  users[index] = { id: users[index].id, ...req.body };
  res.json(users[index]);
});


// ✅ PATCH (Update One Field)
app.patch('/api/user/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).json({ message: "User not found" });

  Object.assign(user, req.body);
  res.json(user);
});


// ✅ DELETE (Delete User)
app.delete('/api/user/:id', (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Already deleted" });
  }

  users.splice(index, 1);
  res.json({ message: "User deleted" });
});


app.listen(5000, () => console.log("Server running on port 5000"));
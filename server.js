const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Dummy data
let users = [
  { id: 1, name: "Alice", department: "IT" },
  { id: 2, name: "Bob", department: "HR" },
  { id: 3, name: "Charlie", department: "Finance" }
];

// GET all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// Serve frontend (optional)
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

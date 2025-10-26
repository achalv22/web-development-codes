const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Dummy API endpoint
app.get('/api', (req, res) => {
  res.send("API is working");
});

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

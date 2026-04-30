const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('frontend'));

// Get all requests
app.get('/requests', (req, res) => {
  try {
    const data = fs.readFileSync('backend/requests.json');
    res.json(JSON.parse(data));
  } catch {
    res.json([]);
  }
});

// Add request
app.post('/add', (req, res) => {
  let data = [];

  try {
    data = JSON.parse(fs.readFileSync('backend/requests.json'));
  } catch {}

  data.push(req.body);

  fs.writeFileSync('backend/requests.json', JSON.stringify(data, null, 2));
  res.send("Added");
});

app.listen(3000, () => console.log("Server running on port 3000"));
// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());           // اگر فقط موبایل استفاده میکنه، ممکنه لازم نباشه؛ اما مشکلی ایجاد نمیکنه
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API is working!' });
});

app.post('/data', (req, res) => {
  res.json({ received: req.body });
});

app.listen(port, () => console.log(`Server running on port ${port}`));

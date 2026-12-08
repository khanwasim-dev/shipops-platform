const express = require('express');
const app = express();
app.use(express.json());

const orders = [];

// Job 1: Check if the clerk is awake
app.get('/health', (req, res) => {
  res.json({ status: 'UP', message: 'Order Service is awake!' });
});

// Job 2: Book a new parcel
app.post('/api/orders', (req, res) => {
  const newOrder = {
    tracking_id: 'SHP-' + Math.floor(100000 + Math.random() * 900000),
    sender: req.body.sender,
    destination: req.body.destination,
    status: 'CREATED'
  };
  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// Job 3: Show all booked parcels
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.listen(3001, () => {
  console.log('Order Service is running on port 3001!');
});

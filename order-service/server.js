import express from 'express';
const app = express();
const PORT = 3002;

app.get('/orders', (req, res) => {
  res.json({"service":"order-service", "status":"ok", "message":"Order service OK"});
});

app.get('/', (req, res) => res.send('order-service running on :3002'));
app.listen(PORT, () => console.log('order-service listening on ' + PORT));

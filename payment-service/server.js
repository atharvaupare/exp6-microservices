import express from 'express';
const app = express();
const PORT = 3003;

app.get('/payments', (req, res) => {
  res.json({"service":"payment-service", "status":"ok", "message":"Payment service OK"});
});

app.get('/', (req, res) => res.send('payment-service running on :3003'));
app.listen(PORT, () => console.log('payment-service listening on ' + PORT));

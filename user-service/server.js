import express from 'express';
const app = express();
const PORT = 3001;

app.get('/users', (req, res) => {
  res.json({"service":"user-service", "status":"ok", "message":"User service OK"});
});

app.get('/', (req, res) => res.send('user-service running on :3001'));
app.listen(PORT, () => console.log('user-service listening on ' + PORT));

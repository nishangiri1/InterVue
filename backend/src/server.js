import express from 'express';
import { ENV } from './lib/env';

const app = express();

app.get('/', (req, res) => {
  res.send('Hello from the backend server!');
});

app.listen(ENV.PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
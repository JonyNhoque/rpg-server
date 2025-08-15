import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { playerRouter } from './controllers/player.controller';
import { mapRouter } from './controllers/map.controller';
import { positionRouter } from './controllers/position.controller';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.text({ type: ['text/plain', 'application/json'] }));
app.use(express.json({ strict: false }));

//Debbuging
/* app.use((req, res, next) => {
  console.log('Incoming Content-Type:', req.headers['content-type']);
  console.log('Raw body:', req.body);
  next();
}); */

// Routes
app.use('/player', playerRouter);
app.use('/map', mapRouter);
app.use('/position', positionRouter);

// Health check
app.get('/', (req, res) => {
  res.send('RPG Maker Server is running!');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
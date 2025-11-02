import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import postRoutes from './routes/postRoutes.js';
import { initDatabase } from './utils/jsonDb.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/posts', postRoutes);

// Initialize JSON Database
initDatabase().then(() => {
  console.log('JSON Database initialized successfully');
});

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'MERN Stack API is running!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


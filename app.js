import express from 'express';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import  loginUser  from './controller/authController.js';
import  postUser  from './controller/authController.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Cek apakah server berjalan
app.get('/', (req, res) => {
  res.json({ message: 'API Akun Login berjalan!!!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/login', loginUser);
app.use('/api/post', postUser);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
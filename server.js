const express = require('express');
const userRoutes = require('./routes/users');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Маршруты
app.use('/api/users', userRoutes);

// Тестовый маршрут
app.get('/', (req, res) => {
    res.json({ message: 'User API is running' });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
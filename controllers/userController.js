const User = require('../models/User');

// GET /api/users — получение всех пользователей
const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET /api/users/:id — получение одного пользователя
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(parseInt(req.params.id));
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// POST /api/users — создание пользователя
const createUser = async (req, res) => {
    const { first_name, last_name, age } = req.body;
    
    // Валидация
    if (!first_name || !last_name || !age) {
        return res.status(400).json({ 
            error: 'first_name, last_name and age are required' 
        });
    }
    if (age < 0 || age > 150) {
        return res.status(400).json({ 
            error: 'age must be between 0 and 150' 
        });
    }

    try {
        const user = await User.create(first_name, last_name, age);
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// PATCH /api/users/:id — обновление пользователя
const updateUser = async (req, res) => {
    const { first_name, last_name, age } = req.body;
    
    if (age && (age < 0 || age > 150)) {
        return res.status(400).json({ 
            error: 'age must be between 0 and 150' 
        });
    }

    try {
        const user = await User.update(parseInt(req.params.id), {
            first_name,
            last_name,
            age
        });
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE /api/users/:id — удаление пользователя
const deleteUser = async (req, res) => {
    try {
        const user = await User.delete(parseInt(req.params.id));
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ message: 'User deleted successfully', user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
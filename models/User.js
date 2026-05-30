const pool = require('../db');

class User {
    // Создание пользователя
    static async create(first_name, last_name, age) {
        const result = await pool.query(
            `INSERT INTO users (first_name, last_name, age) 
             VALUES ($1, $2, $3) 
             RETURNING *`,
            [first_name, last_name, age]
        );
        return result.rows[0];
    }

    // Получение всех пользователей
    static async findAll() {
        const result = await pool.query(
            'SELECT * FROM users ORDER BY id'
        );
        return result.rows;
    }

    // Получение пользователя по ID
    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM users WHERE id = $1',
            [id]
        );
        return result.rows[0];
    }

    // Обновление пользователя
    static async update(id, data) {
        const { first_name, last_name, age } = data;
        const result = await pool.query(
            `UPDATE users 
             SET first_name = COALESCE($1, first_name),
                 last_name = COALESCE($2, last_name),
                 age = COALESCE($3, age)
             WHERE id = $4
             RETURNING *`,
            [first_name, last_name, age, id]
        );
        return result.rows[0];
    }

    // Удаление пользователя
    static async delete(id) {
        const result = await pool.query(
            'DELETE FROM users WHERE id = $1 RETURNING *',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = User;
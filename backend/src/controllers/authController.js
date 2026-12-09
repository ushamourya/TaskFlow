
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// REGISTER USER
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must contain at least 8 characters'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name.trim(), email.trim().toLowerCase(), hashedPassword],
            (err, result) => {
                if (err) {
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(409).json({
                            success: false,
                            message: 'Email already registered'
                        });
                    }

                    return res.status(500).json({
                        success: false,
                        message: 'Registration failed'
                    });
                }

                res.status(201).json({
                    success: true,
                    message: 'Registration successful',
                    userId: result.insertId
                });
            }
        );

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};


// LOGIN USER
exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Email and password are required'
        });
    }

    db.query(
        'SELECT * FROM users WHERE email = ?',
        [email.trim().toLowerCase()],
        async (err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid email or password'
                });
            }

            const user = results[0];

            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid email or password'
                });
            }

            const token = jwt.sign(
                { id: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            res.json({
                success: true,
                message: 'Login successful',
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }
            });
        }
    );
};

const authMiddlewareNote = 'The middleware is applied in authRoutes.js';

// GET USER PROFILE
exports.getProfile = (req, res) => {
    db.query(
        'SELECT id, name, email FROM users WHERE id = ?',
        [req.user.id],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            res.json({
                success: true,
                user: results[0]
            });
        }
    );
};


// UPDATE PROFILE
exports.updateProfile = (req, res) => {
    const { name } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Name is required'
        });
    }

    db.query(
        'UPDATE users SET name = ? WHERE id = ?',
        [name.trim(), req.user.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Unable to update profile'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            db.query(
                'SELECT id, name, email FROM users WHERE id = ?',
                [req.user.id],
                (selectErr, results) => {
                    if (selectErr || results.length === 0) {
                        return res.status(500).json({
                            success: false,
                            message: 'Profile updated but could not reload it'
                        });
                    }

                    res.json({
                        success: true,
                        message: 'Profile updated successfully',
                        user: results[0]
                    });
                }
            );
        }
    );
};


// CHANGE PASSWORD
exports.changePassword = (req, res) => {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
        return res.status(400).json({
            success: false,
            message: 'All password fields are required'
        });
    }

    if (newPassword.length < 8) {
        return res.status(400).json({
            success: false,
            message: 'New password must contain at least 8 characters'
        });
    }

    db.query(
        'SELECT password FROM users WHERE id = ?',
        [req.user.id],
        async (err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            try {
                const isMatch = await bcrypt.compare(
                    currentPassword,
                    results[0].password
                );

                if (!isMatch) {
                    return res.status(400).json({
                        success: false,
                        message: 'Current password is incorrect'
                    });
                }

                const hashedPassword = await bcrypt.hash(
                    newPassword,
                    12
                );

                db.query(
                    'UPDATE users SET password = ? WHERE id = ?',
                    [hashedPassword, req.user.id],
                    (updateErr) => {
                        if (updateErr) {
                            return res.status(500).json({
                                success: false,
                                message: 'Unable to change password'
                            });
                        }

                        res.json({
                            success: true,
                            message: 'Password changed successfully. Please sign in again.'
                        });
                    }
                );

            } catch (error) {
                res.status(500).json({
                    success: false,
                    message: 'Password change failed'
                });
            }
        }
    );
};

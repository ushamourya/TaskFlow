require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

app.use(helmet());
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

const authRoutes = require('./routes/authRoutes');

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to TaskFlow API!'
    });
});

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`TaskFlow server running on port ${PORT}`);
});
const projectRoutes = require('./routes/projectRoutes');

app.use('/api/projects', projectRoutes);
const taskRoutes = require('./routes/taskRoutes');

app.use('/api/tasks', taskRoutes);
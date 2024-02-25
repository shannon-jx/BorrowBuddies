require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./src/api/routes/routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(routes);

app.get('/', (req, res) => {
    res.json({ status: 'API is running' });
});

app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

app.use((err, req, res, next) => {
    console.error('Unhandled error:', err.stack);
    const status = err.status || 500;
    const message = err.message || 'Something went wrong';
    res.status(status).json({ status: 'error', message });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
